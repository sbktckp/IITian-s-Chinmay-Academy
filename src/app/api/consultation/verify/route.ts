import { findConsultation, markConsultationPaid, tokenMatches } from "@/lib/consultations";
import { alertTeam } from "@/lib/notify";
import { razorpayConfigured } from "@/lib/env";
import { jsonError, readJson, sameOrigin } from "@/lib/http";
import { fetchPayment, verifyCheckoutSignature } from "@/lib/razorpay";

/** Step 2: confirm the Razorpay payment for a consultancy booking. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (!razorpayConfigured) return jsonError("Payments are not configured.", 503);

  const body = await readJson(request);
  const orderId = body?.razorpay_order_id;
  const paymentId = body?.razorpay_payment_id;
  const signature = body?.razorpay_signature;
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return jsonError("Invalid request.", 400);
  }
  if (!verifyCheckoutSignature(orderId, paymentId, signature)) return jsonError("Payment could not be verified.", 400);

  try {
    const booking = await findConsultation(orderId);
    if (!booking || !tokenMatches(booking.access_token, body?.token)) return jsonError("Booking not found.", 404);

    const payment = await fetchPayment(paymentId);
    if (payment.order_id !== orderId || payment.amount !== booking.amount_paise) {
      return jsonError("Payment does not match this booking.", 400);
    }
    // "authorized" is captured automatically by Razorpay moments later; the signature already proves it.
    if (payment.status !== "captured" && payment.status !== "authorized") {
      return jsonError("The payment did not go through. No money was taken.", 400);
    }
    await markConsultationPaid(orderId, paymentId);
    if (booking.status === "created") {
      alertTeam(`Consultancy paid (₹1,499) by ${booking.name}, ${booking.phone}. Waiting for them to choose a time on the website.`);
    }
    return Response.json({ status: "paid" });
  } catch (error) {
    console.error("Consultation verification failed", error);
    return jsonError("We received your payment but could not confirm it yet. Please WhatsApp us your payment id.", 502);
  }
}
