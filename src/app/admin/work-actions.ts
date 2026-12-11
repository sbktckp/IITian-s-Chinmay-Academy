"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { supabaseAdmin } from "@/lib/supabase/server";
import { CLOSED, PRIORITIES, STATUSES, TAG_PRESETS, TRACKS, type Priority, type Status, type Track, type WorkItem } from "@/lib/work";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const text = (form: FormData, name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);
const date = (form: FormData, name: string) => {
  const v = text(form, name, 10);
  return DATE.test(v) && !Number.isNaN(Date.parse(v)) ? v : null;
};
function pick<T extends string>(form: FormData, name: string, allowed: readonly T[]): T {
  const v = String(form.get(name) ?? "");
  if (!(allowed as readonly string[]).includes(v)) throw new Error(`Invalid ${name}.`);
  return v as T;
}
function id(form: FormData) {
  const v = String(form.get("id") ?? "");
  if (!UUID.test(v)) throw new Error("Invalid item.");
  return v;
}
/** Ticked suggestions for the chosen track plus any typed in, without repeats. */
function tags(form: FormData, track: Track | null) {
  const ticked = track ? form.getAll(`tag_${track}`).map(String).filter((t) => TAG_PRESETS[track].includes(t)) : [];
  const typed = text(form, "tags", 300).split(",").map((t) => t.trim().slice(0, 30)).filter(Boolean);
  const seen = new Set<string>();
  return [...ticked, ...typed].filter((t) => !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase())).slice(0, 12);
}
function done() {
  revalidatePath("/admin", "layout");
}

export async function createWorkItem(form: FormData) {
  const admin = await requireAdmin();
  const track = pick<Track>(form, "track", TRACKS);
  const title = text(form, "title", 200);
  if (!title) throw new Error("Give the request a title.");
  const db = supabaseAdmin();
  const { data, error } = await db
    .from("work_items")
    .insert({
      track,
      title,
      details: text(form, "details", 5000),
      tags: tags(form, track),
      priority: pick<Priority>(form, "priority", PRIORITIES),
      needed_by: date(form, "needed_by"),
      created_by: admin.id,
      created_by_name: admin.name,
    })
    .select("id")
    .single();
  if (error) throw new Error("Could not save the request.");
  await db.from("work_updates").insert({ item_id: data.id, author_id: admin.id, author_name: admin.name, kind: "created" });
  done();
  redirect(`/admin/work?track=${track}&added=${data.id}`);
}

/** One form for progress: a new status, a target date and a note, any of them. */
export async function postWorkUpdate(form: FormData) {
  const admin = await requireAdmin();
  const itemId = id(form);
  const status = pick<Status>(form, "status", STATUSES);
  const due = date(form, "due_date");
  const note = text(form, "note", 2000);

  const db = supabaseAdmin();
  const { data: current, error } = await db.from("work_items").select("status, due_date").eq("id", itemId).maybeSingle();
  if (error || !current) throw new Error("That item no longer exists.");
  const { status: was, due_date: wasDue } = current as Pick<WorkItem, "status" | "due_date">;

  const by = { item_id: itemId, author_id: admin.id, author_name: admin.name };
  const entries: Record<string, unknown>[] = [];
  if (status !== was) entries.push({ ...by, kind: "status", value: status, body: note });
  if (due !== wasDue) entries.push({ ...by, kind: "due", value: due ?? "", body: entries.length ? "" : note });
  if (!entries.length && note) entries.push({ ...by, kind: "comment", body: note });
  if (!entries.length) return;

  const change: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (status !== was) {
    change.status = status;
    change.completed_at = CLOSED.includes(status) ? new Date().toISOString() : null;
  }
  if (due !== wasDue) change.due_date = due;
  const saved = await db.from("work_items").update(change).eq("id", itemId);
  if (saved.error) throw new Error("Could not save the update.");
  const logged = await db.from("work_updates").insert(entries);
  if (logged.error) throw new Error("Saved, but the timeline entry failed.");
  done();
}

export async function editWorkItem(form: FormData) {
  const admin = await requireAdmin();
  const itemId = id(form);
  const track = pick<Track>(form, "track", TRACKS);
  const title = text(form, "title", 200);
  if (!title) throw new Error("Give the request a title.");
  const next = {
    track,
    title,
    details: text(form, "details", 5000),
    tags: tags(form, null),
    priority: pick<Priority>(form, "priority", PRIORITIES),
    needed_by: date(form, "needed_by"),
  };

  const db = supabaseAdmin();
  const { data: current } = await db.from("work_items").select("track, title, details, tags, priority, needed_by").eq("id", itemId).maybeSingle();
  if (!current) throw new Error("That item no longer exists.");
  const names: Record<keyof typeof next, string> = { track: "track", title: "title", details: "details", tags: "tags", priority: "priority", needed_by: "needed-by date" };
  const changed = (Object.keys(next) as (keyof typeof next)[]).filter((k) => JSON.stringify(next[k]) !== JSON.stringify(current[k]));
  if (!changed.length) return;

  const saved = await db.from("work_items").update({ ...next, updated_at: new Date().toISOString() }).eq("id", itemId);
  if (saved.error) throw new Error("Could not save the changes.");
  await db.from("work_updates").insert({ item_id: itemId, author_id: admin.id, author_name: admin.name, kind: "edit", body: `Changed ${changed.map((k) => names[k]).join(", ")}` });
  done();
}
