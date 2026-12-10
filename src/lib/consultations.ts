import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { after } from "next/server";
import { alertTeam, confirmToStudent } from "./notify";
import { supabaseAdmin } from "./supabase/server";

const prettyDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

/** One paid academic consultancy, as stored by the server. */
export type Consultation = {
  name: string;
  phone: string;
  email?: string;
  studentClass?: string;
  goal?: string;
  amountPaise: number;
  razorpayOrderId: string;
};

export const newAccessToken = () => randomBytes(24).toString("base64url");

export async function createConsultation(c: Consultation, accessToken: string) {
  const { error } = await supabaseAdmin().from("consultations").insert({
    name: c.name,
    phone: c.phone,
    email: c.email,
    student_class: c.studentClass,
    goal: c.goal,
    amount_paise: c.amountPaise,
    razorpay_order_id: c.razorpayOrderId,
    access_token: accessToken,
  });
  if (error) throw new Error(`Could not save the consultation: ${error.message}`);
}

export async function findConsultation(razorpayOrderId: string) {
  const { data, error } = await supabaseAdmin()
    .from("consultations")
    .select("id, name, phone, email, student_class, goal, amount_paise, status, access_token, razorpay_payment_id, slot_submitted_at")
    .eq("razorpay_order_id", razorpayOrderId)
    .maybeSingle();
  if (error) throw new Error(`Could not load the consultation: ${error.message}`);
  return data as {
    id: string;
    name: string;
    phone: string;
    email: string | null;
    student_class: string | null;
    goal: string | null;
    amount_paise: number;
    status: "created" | "paid" | "refunded";
    access_token: string;
    razorpay_payment_id: string | null;
    slot_submitted_at: string | null;
  } | null;
}

/** Marks the consultation paid. Safe to call twice (browser and webhook can both arrive). */
export async function markConsultationPaid(razorpayOrderId: string, paymentId: string) {
  const { error } = await supabaseAdmin()
    .from("consultations")
    .update({ status: "paid", razorpay_payment_id: paymentId, paid_at: new Date().toISOString() })
    .eq("razorpay_order_id", razorpayOrderId)
    .eq("status", "created");
  if (error) throw new Error(`Could not mark the consultation paid: ${error.message}`);
}

export function tokenMatches(expected: string, received: unknown) {
  if (typeof received !== "string") return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(received);
  return a.length === b.length && timingSafeEqual(a, b);
}

export type Slot = { date: string; time: string; mode: string; notes: string };

/** Saves the slot the student asked for and files it as a lead for the team. */
export async function saveSlot(razorpayOrderId: string, slot: Slot) {
  const admin = supabaseAdmin();
  const { data, error } = await admin
    .from("consultations")
    .update({
      preferred_date: slot.date,
      preferred_time: slot.time,
      preferred_mode: slot.mode,
      notes: slot.notes || null,
      slot_submitted_at: new Date().toISOString(),
    })
    .eq("razorpay_order_id", razorpayOrderId)
    .eq("status", "paid")
    .select("name, phone, email, student_class, goal, razorpay_payment_id")
    .maybeSingle();
  if (error) throw new Error(`Could not save the slot: ${error.message}`);
  if (!data) return false;

  const details: Record<string, string> = {
    request: "Academic consultancy (paid ₹1,499)",
    preferred_date: slot.date,
    preferred_time: slot.time,
    mode: slot.mode,
    payment_id: data.razorpay_payment_id ?? "",
    order_id: razorpayOrderId,
  };
  if (data.goal) details.goal = data.goal;
  if (slot.notes) details.notes = slot.notes;
  const { error: leadError } = await admin.from("leads").insert({
    source: "consultation",
    name: data.name,
    phone: data.phone,
    email: data.email,
    student_class: data.student_class,
    details,
  });
  // The booking itself is saved; a failed copy into leads must not fail the student.
  if (leadError) console.error("Could not file consultation as a lead", leadError);

  alertTeam(
    `New paid consultancy (₹1,499): ${data.name}, ${data.phone}${data.student_class ? `, ${data.student_class}` : ""}${data.goal ? `, ${data.goal}` : ""}. Prefers ${prettyDate(slot.date)}, ${slot.time}, ${slot.mode}.${slot.notes ? ` Note: ${slot.notes}` : ""} Please confirm within 12 hours.`,
  );
  confirmToStudent(data.phone, data.name, prettyDate(slot.date), slot.time);

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (webhook) {
    after(async () => {
      const form = new FormData();
      form.append("fullName", data.name);
      form.append("phone", data.phone);
      form.append("studentClass", data.student_class ?? "");
      form.append("request", `Paid consultancy: ${slot.date} ${slot.time} (${slot.mode})`);
      await fetch(webhook, { method: "POST", body: form, signal: AbortSignal.timeout(8000) }).catch((e) =>
        console.error("Lead webhook failed", e),
      );
    });
  }
  return true;
}
