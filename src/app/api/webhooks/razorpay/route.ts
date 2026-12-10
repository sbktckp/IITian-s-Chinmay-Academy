import { findOrder, fulfillOrder } from "@/lib/courses";
import { findConsultation, markConsultationPaid } from "@/lib/consultations";
import { razorpayEnv, supabaseConfigured } from "@/lib/env";
import { jsonError } from "@/lib/http";
import { verifyWebhookSignature } from "@/lib/razorpay";

/**
 * Backstop for payments where the buyer closed the tab before the browser could
 * confirm. In the Razorpay dashboard subscribe this URL to `payment.captured`.
 */
export async function POST(request: Request) {
  if (!razorpayEnv.webhookSecret) return jsonError("Webhook not configured.", 503);

  const raw = await request.text();
  if (!verifyWebhookSignature(raw, request.headers.get("x-razorpay-signature") ?? "")) {
    return jsonError("Invalid signature.", 401);
  }

  let event: {
    event?: string;
    payload?: { payment?: { entity?: { id: string; order_id?: string; amount: number; status: string } } };
  };
  try {
    event = JSON.parse(raw);
  } catch {
    return jsonError("Invalid payload.", 400);
  }
  const payment = event.payload?.payment?.entity;
  if (event.event !== "payment.captured" || !payment?.order_id) return Response.json({ ignored: true });

  try {
    const order = await findOrder(payment.order_id);
    if (!order) {
      // Not a course order: perhaps a paid consultancy booking.
      const consultation = supabaseConfigured ? await findConsultation(payment.order_id) : null;
      if (!consultation || consultation.amount_paise !== payment.amount) return Response.json({ ignored: true });
      await markConsultationPaid(payment.order_id, payment.id);
      return Response.json({ ok: true });
    }
    // Orders created outside this site (payment links etc.) are acknowledged and skipped.
    if (order.amountPaise !== payment.amount) return Response.json({ ignored: true });
    await fulfillOrder(payment.order_id, payment.id);
  } catch (error) {
    console.error("Webhook fulfilment failed", error);
    return jsonError("Temporary failure.", 500); // Razorpay retries non-2xx responses.
  }
  return Response.json({ ok: true });
}
