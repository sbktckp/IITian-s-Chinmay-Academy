// Run the Supabase migration and seed in an in-memory Postgres and check the access rules.
// The auth and storage schemas that Supabase provides are stubbed minimally.
import { PGlite } from "@electric-sql/pglite";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const db = new PGlite();
await db.exec(`
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  create schema auth; create schema storage;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
  create function auth.uid() returns uuid language sql stable
    as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  create table storage.buckets (id text primary key, name text, public boolean);
  -- Supabase grants table access to its API roles by default; row level security restricts it.
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
`);
for (const file of fs.readdirSync(path.join(root, "supabase/migrations")).sort()) {
  await db.exec(fs.readFileSync(path.join(root, "supabase/migrations", file), "utf8"));
}
await db.exec(fs.readFileSync(path.join(root, "supabase/seed.sql"), "utf8"));
await db.exec(fs.readFileSync(path.join(root, "supabase/seed.sql"), "utf8")); // must be repeatable

let failed = 0;
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? "  " + extra : ""}`);
  if (!ok) failed++;
};
const as = async (role, sub, sql, params = []) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub', '${sub ?? ""}', false); set role ${role};`);
  try {
    return { rows: (await db.query(sql, params)).rows };
  } catch (e) {
    return { error: e.message };
  } finally {
    await db.exec("reset role");
  }
};

const A = "aaaaaaaa-0000-4000-8000-000000000001";
const B = "bbbbbbbb-0000-4000-8000-000000000002";
await db.query("insert into auth.users (id, raw_user_meta_data) values ($1, $2), ($3, '{}')", [A, { full_name: "Student A" }, B]);
check("sign-up creates a profile", (await db.query("select full_name from public.profiles where id = $1", [A])).rows[0]?.full_name === "Student A");

const course = "11111111-1111-4111-8111-111111111111";
check("visitor sees published courses", (await as("anon", null, "select id from public.courses")).rows?.length === 3);
check("visitor sees lesson titles", (await as("anon", null, "select id from public.lessons")).rows?.length === 10);
await db.query("update public.courses set published = false where id = $1", [course]);
check("unpublished course is hidden", (await as("anon", null, "select id from public.courses")).rows?.length === 2);
check("its lessons are hidden too", (await as("anon", null, "select id from public.lessons")).rows?.length === 6);
await db.query("update public.courses set published = true where id = $1", [course]);

for (const role of ["anon", "authenticated"]) {
  const sub = role === "anon" ? null : A;
  check(`${role} cannot read consultations`, (await as(role, sub, "select * from public.consultations")).rows?.length === 0);
  check(
    `${role} cannot book a consultation directly`,
    !!(await as(role, sub, "insert into public.consultations (name, phone, amount_paise, razorpay_order_id, access_token) values ('x','9',100,'o','t')")).error,
  );
  check(`${role} cannot read the work board`, (await as(role, sub, "select * from public.work_items")).rows?.length === 0);
  check(`${role} cannot read work updates`, (await as(role, sub, "select * from public.work_updates")).rows?.length === 0);
  check(`${role} cannot add work directly`, !!(await as(role, sub, "insert into public.work_items (track, title) values ('tech','x')")).error);
  check(`${role} cannot read video ids`, (await as(role, sub, "select * from public.lesson_videos")).rows?.length === 0);
  check(`${role} cannot insert leads directly`, !!(await as(role, sub, "insert into public.leads (source, name, phone) values ('contact','x','9')")).error);
  check(`${role} cannot grant themselves a course`, !!(await as(role, sub, "insert into public.enrollments (user_id, course_id) values ($1, $2)", [A, course])).error);
  check(`${role} cannot call fulfill_order`, !!(await as(role, sub, "select public.fulfill_order('x','y')")).error);
}
check("visitor cannot change a price", (await as("anon", null, "update public.courses set price_paise = 100 returning id")).rows?.length === 0);

await as("service_role", null, "insert into public.orders (user_id, course_id, amount_paise, razorpay_order_id) values ($1, $2, 99900, 'order_1')", [A, course]);
check("student sees own order", (await as("authenticated", A, "select id from public.orders")).rows?.length === 1);
check("another student does not", (await as("authenticated", B, "select id from public.orders")).rows?.length === 0);
check("student cannot mark order paid", (await as("authenticated", A, "update public.orders set status = 'paid' returning id")).rows?.length === 0);

const first = await as("service_role", null, "select public.fulfill_order('order_1','pay_1')");
const second = await as("service_role", null, "select public.fulfill_order('order_1','pay_2')");
check("server can fulfil an order", !first.error, first.error);
check("fulfilling twice is harmless", !second.error, second.error);
const order = (await db.query("select status, razorpay_payment_id from public.orders")).rows[0];
check("order is paid once, first payment kept", order.status === "paid" && order.razorpay_payment_id === "pay_1");
check("student is enrolled", (await as("authenticated", A, "select course_id from public.enrollments")).rows?.length === 1);
check("other student is not", (await as("authenticated", B, "select course_id from public.enrollments")).rows?.length === 0);
check("unknown order is rejected", !!(await as("service_role", null, "select public.fulfill_order('nope','p')")).error);

await db.query("update public.courses set access_days = 30 where id = $1", [course]);
await db.query("insert into public.orders (user_id, course_id, amount_paise, razorpay_order_id) values ($1, $2, 99900, 'order_2')", [B, course]);
await as("service_role", null, "select public.fulfill_order('order_2','pay_3')");
const days = (await db.query("select round(extract(epoch from expires_at - now()) / 86400) as d from public.enrollments where user_id = $1", [B])).rows[0]?.d;
check("timed access sets an expiry", Number(days) === 30, `${days} days`);

check("student can edit own name", (await as("authenticated", A, "update public.profiles set full_name = 'New' returning id")).rows?.length === 1);
check("student cannot make themselves admin", !!(await as("authenticated", A, "update public.profiles set role = 'admin'")).error);
check("removed lead source is rejected", !!(await as("service_role", null, "insert into public.leads (source, name, phone) values ('enroll','x','9')")).error);

const work = await as("service_role", null, "insert into public.work_items (track, title, tags) values ('tech', 'Fix the footer', '{Bug}') returning id, status");
check("server can raise a work item", work.rows?.[0]?.status === "requested", work.error);
check("unknown work status is rejected", !!(await as("service_role", null, "update public.work_items set status = 'shipped'")).error);
check("unknown track is rejected", !!(await as("service_role", null, "insert into public.work_items (track, title) values ('ops','x')")).error);
check("empty title is rejected", !!(await as("service_role", null, "insert into public.work_items (track, title) values ('tech','')")).error);
await as("service_role", null, "insert into public.work_updates (item_id, kind, body) values ($1, 'comment', 'On it')", [work.rows[0].id]);
await as("service_role", null, "delete from public.work_items where id = $1", [work.rows[0].id]);
check("deleting an item removes its timeline", (await db.query("select count(*)::int as n from public.work_updates")).rows[0].n === 0);

console.log(failed ? `\n${failed} check(s) failed` : "\nall checks passed");
process.exit(failed ? 1 : 0);
