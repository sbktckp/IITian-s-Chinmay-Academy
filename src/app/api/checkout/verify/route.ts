import { getUser } from "@/lib/auth";
import { findOrder, fulfillOrder } from "@/lib/courses";
import { razorpayConfigured } from "@/lib/env";
import { jsonError, readJson, sameOrigin } from "@/lib/http";
import { fetchPayment, verifyCheckoutSignature } from "@/lib/razorpay";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (!razorpayConfigured) return jsonError("Payments are not configured.", 503);

  const user = await getUser();
  if (!user) return jsonError("Please sign in first.", 401);

  const body = await readJson(request);
  const orderId = body?.razorpay_order_id;
  const paymentId = body?.razorpay_payment_id;
  const signature = body?.razorpay_signature;
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return jsonError("Invalid request.", 400);
  }
  if (!verifyCheckoutSignature(orderId, paymentId, signature)) {
    return jsonError("Payment could not be verified.", 400);
  }

  try {
    const order = await findOrder(orderId);
    if (!order || order.userId !== user.id) return jsonError("Order not found.", 404);

    const payment = await fetchPayment(paymentId);
    const matches = payment.order_id === orderId && payment.amount === order.amountPaise;
    if (!matches) return jsonError("Payment does not match this order.", 400);
    // Not captured yet: the webhook grants access once Razorpay captures it.
    if (payment.status !== "captured") return Response.json({ status: "pending" });

    await fulfillOrder(orderId, paymentId);
    return Response.json({ status: "paid" });
  } catch (error) {
    console.error("Payment verification failed", error);
    return jsonError("We received your payment but could not confirm it yet. Please contact us.", 502);
  }
}
