"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { CONSULTATION_STATUSES, LEAD_STATUSES } from "@/lib/admin-statuses";
import { supabaseConfigured } from "@/lib/env";
import { supabaseAdmin, supabaseServer } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function signOutAdmin() {
  if (supabaseConfigured) await (await supabaseServer()).auth.signOut();
  redirect("/admin/login");
}

function readUpdate(form: FormData, statuses: readonly string[]) {
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "");
  const note = String(form.get("note") ?? "").trim().slice(0, 1000);
  if (!UUID.test(id) || !statuses.includes(status)) throw new Error("Invalid update.");
  return { id, status, note: note || null };
}

export async function updateConsultation(form: FormData) {
  await requireAdmin();
  const { id, status, note } = readUpdate(form, CONSULTATION_STATUSES);
  const { error } = await supabaseAdmin().from("consultations").update({ team_status: status, team_note: note }).eq("id", id);
  if (error) throw new Error("Could not save the change.");
  revalidatePath("/admin", "layout");
}

export async function updateLead(form: FormData) {
  await requireAdmin();
  const { id, status, note } = readUpdate(form, LEAD_STATUSES);
  const { error } = await supabaseAdmin().from("leads").update({ status, team_note: note }).eq("id", id);
  if (error) throw new Error("Could not save the change.");
  revalidatePath("/admin", "layout");
}
