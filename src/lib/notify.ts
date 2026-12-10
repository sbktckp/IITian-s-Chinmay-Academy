import "server-only";
import { after } from "next/server";

/**
 * WhatsApp alerts. Everything here is off until its environment variables are set,
 * and a failed message never fails the booking: it is only logged.
 *
 * Two ways to send, use either or both:
 *
 * 1. WhatsApp Cloud API (official, by Meta). Messages come from the academy's own
 *    WhatsApp Business number and can go to the team AND to the student.
 *      WHATSAPP_TOKEN            permanent access token
 *      WHATSAPP_PHONE_NUMBER_ID  the business number's id
 *      WHATSAPP_API_VERSION      optional, e.g. v23.0
 *      WHATSAPP_TEAM_NUMBERS     comma-separated, e.g. 918849189845,917227802444
 *      WHATSAPP_TEAM_TEMPLATE    approved template with one body variable {{1}} (the alert text)
 *      WHATSAPP_STUDENT_TEMPLATE approved template with body variables {{1}} name, {{2}} date, {{3}} time
 *      WHATSAPP_TEMPLATE_LANG    optional, default "en"
 *
 * 2. CallMeBot (free, for the team's own phone only). Quick to set up, unofficial.
 *      CALLMEBOT_PHONE   the team phone that registered with CallMeBot, e.g. +918849189845
 *      CALLMEBOT_APIKEY  the key CallMeBot sent to that phone
 */

const env = (key: string) => process.env[key]?.trim() ?? "";

const cloud = () => {
  const token = env("WHATSAPP_TOKEN");
  const phoneId = env("WHATSAPP_PHONE_NUMBER_ID");
  return token && phoneId ? { token, phoneId, version: env("WHATSAPP_API_VERSION") || "v23.0" } : null;
};

/** Indian 10-digit mobile or a full international number, as digits only. */
const toWaNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

/** Template variables may not contain newlines, tabs or more than four spaces in a row. */
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim().slice(0, 1000);

async function sendTemplate(to: string, template: string, params: string[]) {
  const api = cloud();
  if (!api) return;
  const response = await fetch(`https://graph.facebook.com/${api.version}/${api.phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${api.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: toWaNumber(to),
      type: "template",
      template: {
        name: template,
        language: { code: env("WHATSAPP_TEMPLATE_LANG") || "en" },
        components: [{ type: "body", parameters: params.map((text) => ({ type: "text", text: oneLine(text) })) }],
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`WhatsApp API ${response.status}: ${(await response.text()).slice(0, 300)}`);
}

async function sendCallMeBot(text: string) {
  const phone = env("CALLMEBOT_PHONE");
  const apikey = env("CALLMEBOT_APIKEY");
  if (!phone || !apikey) return;
  const url = new URL("https://api.callmebot.com/whatsapp.php");
  url.searchParams.set("phone", phone);
  url.searchParams.set("text", text);
  url.searchParams.set("apikey", apikey);
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`CallMeBot ${response.status}`);
}

const run = (label: string, task: () => Promise<unknown>) =>
  after(() => task().catch((error) => console.error(`WhatsApp ${label} failed`, error)));

/** Tells the academy's team about a new booking or enquiry. Sent after the response. */
export function alertTeam(text: string) {
  const template = env("WHATSAPP_TEAM_TEMPLATE");
  const numbers = env("WHATSAPP_TEAM_NUMBERS").split(",").map((n) => n.trim()).filter(Boolean);
  if (cloud() && template) {
    for (const n of numbers) run("team alert", () => sendTemplate(n, template, [text]));
  }
  run("team alert (CallMeBot)", () => sendCallMeBot(text));
}

/** Confirms a paid consultancy to the student. Needs the official Cloud API. */
export function confirmToStudent(phone: string, name: string, date: string, time: string) {
  const template = env("WHATSAPP_STUDENT_TEMPLATE");
  if (!cloud() || !template) return;
  run("student confirmation", () => sendTemplate(phone, template, [name.split(" ")[0] || name, date, time]));
}
