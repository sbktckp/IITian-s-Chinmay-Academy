import { booking as config } from "@/content/site";
import { findConsultation, saveSlot, tokenMatches } from "@/lib/consultations";
import { demoMode, supabaseConfigured } from "@/lib/env";
import { jsonError, rateLimited, readJson, sameOrigin } from "@/lib/http";

const TIME_WINDOWS = config.consultancy.timeWindows;
const MODES = config.consultancy.modes;

const istToday = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

/** Step 3: the student, having paid, sends the date and time that suits them. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (rateLimited(request, "consultation-slot", 10, 10 * 60_000)) return jsonError("Please wait a moment and try again.", 429);

  const body = await readJson(request);
  const orderId = body?.orderId;
  const date = typeof body?.date === "string" ? body.date : "";
  const time = TIME_WINDOWS.find((t) => t === body?.time);
  const mode = MODES.find((m) => m === body?.mode);
  const notes = typeof body?.notes === "string" ? body.notes.trim().slice(0, 500) : "";

  if (typeof orderId !== "string") return jsonError("Invalid request.", 400);
  const today = istToday();
  const latest = new Date(Date.now() + 5.5 * 3600_000 + 60 * 86400_000).toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > latest) {
    return jsonError("Pick a date between today and the next 60 days.", 400);
  }
  if (!time) return jsonError("Pick a preferred time.", 400);
  if (!mode) return jsonError("Pick online or at the centre.", 400);

  if (demoMode && !supabaseConfigured) return Response.json({ ok: true });
  if (!supabaseConfigured) return jsonError("Booking is not available right now. Please WhatsApp us.", 503);

  try {
    const booking = await findConsultation(orderId);
    if (!booking || !tokenMatches(booking.access_token, body?.token)) return jsonError("Booking not found.", 404);
    if (booking.status !== "paid") return jsonError("We have not received the payment for this booking yet.", 409);
    if (!(await saveSlot(orderId, { date, time, mode, notes }))) return jsonError("Booking not found.", 404);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Could not save consultation slot", error);
    return jsonError("Something went wrong. Please WhatsApp us your preferred time.", 500);
  }
}
