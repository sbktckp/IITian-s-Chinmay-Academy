import "server-only";
import { requireAdmin } from "./admin";
import { supabaseAdmin } from "./supabase/server";
import type { WorkItem, WorkUpdate } from "./work";

// Every reader checks the admin first, so none of them can be called without it.

export type ConsultationRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  student_class: string | null;
  goal: string | null;
  amount_paise: number;
  status: "created" | "paid" | "refunded";
  team_status: string;
  team_note: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  preferred_mode: string | null;
  notes: string | null;
  razorpay_payment_id: string | null;
  created_at: string;
  paid_at: string | null;
  slot_submitted_at: string | null;
};

export type LeadRow = {
  id: string;
  source: string;
  name: string;
  phone: string;
  email: string | null;
  student_class: string | null;
  details: Record<string, string>;
  status: string;
  team_note: string | null;
  created_at: string;
};

export type SaleRow = {
  id: string;
  amount_paise: number;
  status: string;
  created_at: string;
  paid_at: string | null;
  razorpay_payment_id: string | null;
  course: { title: string } | null;
  buyer: string;
};

export type StudentRow = { id: string; email: string; name: string; joined: string; lastSignIn: string | null; courses: string[]; role: string };

/** Paid consultancies first; unpaid checkouts (abandoned at Razorpay) are listed separately. */
export async function getConsultations() {
  await requireAdmin();
  const { data, error } = await supabaseAdmin()
    .from("consultations")
    .select(
      "id, name, phone, email, student_class, goal, amount_paise, status, team_status, team_note, preferred_date, preferred_time, preferred_mode, notes, razorpay_payment_id, created_at, paid_at, slot_submitted_at",
    )
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(`Could not load consultations: ${error.message}`);
  return data as ConsultationRow[];
}

export async function getLeads() {
  await requireAdmin();
  const { data, error } = await supabaseAdmin()
    .from("leads")
    .select("id, source, name, phone, email, student_class, details, status, team_note, created_at")
    .neq("source", "consultation")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(`Could not load enquiries: ${error.message}`);
  return data as LeadRow[];
}

async function emailsById() {
  const users = new Map<string, { email: string; name: string; created: string; lastSignIn: string | null }>();
  const admin = supabaseAdmin();
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`Could not load accounts: ${error.message}`);
    for (const u of data.users) {
      users.set(u.id, {
        email: u.email ?? "",
        name: (u.user_metadata?.full_name as string) || "",
        created: u.created_at,
        lastSignIn: u.last_sign_in_at ?? null,
      });
    }
    if (data.users.length < 1000) break;
  }
  return users;
}

export async function getSales() {
  await requireAdmin();
  const [{ data, error }, users] = await Promise.all([
    supabaseAdmin()
      .from("orders")
      .select("id, user_id, amount_paise, status, created_at, paid_at, razorpay_payment_id, course:courses(title)")
      .order("created_at", { ascending: false })
      .limit(1000),
    emailsById(),
  ]);
  if (error) throw new Error(`Could not load orders: ${error.message}`);
  return (data as unknown as (Omit<SaleRow, "buyer"> & { user_id: string })[]).map(({ user_id, ...o }) => ({
    ...o,
    buyer: users.get(user_id)?.email || "Deleted account",
  })) as SaleRow[];
}

export async function getStudents() {
  await requireAdmin();
  const admin = supabaseAdmin();
  const [users, profiles, enrollments] = await Promise.all([
    emailsById(),
    admin.from("profiles").select("id, full_name, role"),
    admin.from("enrollments").select("user_id, course:courses(title)"),
  ]);
  if (profiles.error) throw new Error(`Could not load profiles: ${profiles.error.message}`);
  if (enrollments.error) throw new Error(`Could not load enrolments: ${enrollments.error.message}`);
  const owned = new Map<string, string[]>();
  for (const e of enrollments.data as unknown as { user_id: string; course: { title: string } | null }[]) {
    owned.set(e.user_id, [...(owned.get(e.user_id) ?? []), e.course?.title ?? "Course"]);
  }
  const roles = new Map(profiles.data.map((p) => [p.id as string, { role: p.role as string, name: p.full_name as string }]));
  return [...users.entries()]
    .map(([id, u]) => ({
      id,
      email: u.email,
      name: roles.get(id)?.name || u.name,
      joined: u.created,
      lastSignIn: u.lastSignIn,
      courses: owned.get(id) ?? [],
      role: roles.get(id)?.role ?? "student",
    }))
    .sort((a, b) => b.joined.localeCompare(a.joined)) as StudentRow[];
}

const WORK_FIELDS = "id, track, title, details, tags, priority, status, needed_by, due_date, created_by_name, created_at, updated_at, completed_at";

/** Every work item with its latest update, newest activity first. */
export async function getWorkItems() {
  await requireAdmin();
  const db = supabaseAdmin();
  const { data, error } = await db.from("work_items").select(WORK_FIELDS).order("updated_at", { ascending: false }).limit(1000);
  if (error) throw new Error(`Could not load the work board: ${error.message}`);
  const items = data as WorkItem[];
  const latest = new Map<string, WorkUpdate>();
  if (items.length) {
    const { data: updates, error: updatesError } = await db
      .from("work_updates")
      .select("id, item_id, author_name, kind, value, body, created_at")
      .in("item_id", items.map((i) => i.id))
      .neq("kind", "created")
      .order("created_at", { ascending: false })
      .limit(3000);
    if (updatesError) throw new Error(`Could not load updates: ${updatesError.message}`);
    for (const u of updates as WorkUpdate[]) if (!latest.has(u.item_id)) latest.set(u.item_id, u);
  }
  return items.map((item) => ({ ...item, latest: latest.get(item.id) ?? null }));
}

export async function getWorkItem(id: string) {
  await requireAdmin();
  const db = supabaseAdmin();
  const [item, updates] = await Promise.all([
    db.from("work_items").select(WORK_FIELDS).eq("id", id).maybeSingle(),
    db.from("work_updates").select("id, item_id, author_name, kind, value, body, created_at").eq("item_id", id).order("created_at", { ascending: false }),
  ]);
  if (item.error) throw new Error(`Could not load the item: ${item.error.message}`);
  if (updates.error) throw new Error(`Could not load updates: ${updates.error.message}`);
  return item.data ? { item: item.data as WorkItem, updates: updates.data as WorkUpdate[] } : null;
}
