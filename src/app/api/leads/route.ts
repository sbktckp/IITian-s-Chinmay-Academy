import { after } from "next/server";
import { demoMode, supabaseConfigured } from "@/lib/env";
import { jsonError, rateLimited, readJson, sameOrigin } from "@/lib/http";
import { alertTeam } from "@/lib/notify";
import { updateDb } from "@/lib/local-store";
import { supabaseAdmin } from "@/lib/supabase/server";
import type { Lead } from "@/lib/types";

const SOURCES = ["contact", "demo"] as const;
const clean = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (rateLimited(request, "leads", 5, 10 * 60_000)) {
    return jsonError("Too many submissions. Please call us instead.", 429);
  }

  const body = await readJson(request);
  if (!body) return jsonError("Invalid request.", 400);
  if (clean(body.website)) return Response.json({ ok: true }); // honeypot: bots fill hidden fields

  const source = SOURCES.find((s) => s === body.source);
  const name = clean(body.name, 120);
  const phone = clean(body.phone, 20).replace(/[\s-]/g, "").replace(/^\+?91(?=\d{10}$)/, "");
  if (!source || name.length < 2) return jsonError("Please enter your name.", 400);
  if (!/^[6-9]\d{9}$/.test(phone)) return jsonError("Please enter a valid 10-digit mobile number.", 400);

  const details: Record<string, string> = {};
  if (body.details && typeof body.details === "object") {
    for (const [key, value] of Object.entries(body.details).slice(0, 15)) {
      if (clean(value, 300)) details[key.slice(0, 40)] = clean(value, 300);
    }
  }
  const lead: Lead = {
    source,
    name,
    phone,
    email: clean(body.email) || undefined,
    studentClass: clean(body.studentClass, 40) || undefined,
    details,
  };

  try {
    if (supabaseConfigured) {
      const { error } = await supabaseAdmin().from("leads").insert({
        source: lead.source,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        student_class: lead.studentClass,
        details: lead.details,
      });
      if (error) throw new Error(error.message);
    } else if (demoMode) {
      await updateDb((db) => void db.leads.push({ ...lead, createdAt: new Date().toISOString() }));
    } else if (!process.env.LEADS_WEBHOOK_URL) {
      return jsonError("Online enquiries are not set up yet. Please call or WhatsApp us.", 503);
    }

    const webhook = process.env.LEADS_WEBHOOK_URL;
    if (webhook) {
      const form = new FormData();
      form.append("fullName", lead.name);
      form.append("phone", lead.phone);
      form.append("studentClass", lead.studentClass ?? "");
      const forward = async () => {
        const response = await fetch(webhook, { method: "POST", body: form, signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error(`Lead webhook returned ${response.status}`);
      };
      // Once the database has the lead, forwarding happens after the reply is sent.
      if (supabaseConfigured) after(() => forward().catch((e) => console.error("Lead webhook failed", e)));
      else await forward();
    }
    const extra = Object.values(details).filter(Boolean).join(", ");
    alertTeam(`New website enquiry: ${lead.name}, ${lead.phone}${lead.studentClass ? `, ${lead.studentClass}` : ""}${extra ? `. ${extra}` : ""}`);
  } catch (error) {
    console.error("Could not save lead", error);
    return jsonError("Something went wrong. Please call or WhatsApp us.", 500);
  }

  return Response.json({ ok: true });
}
