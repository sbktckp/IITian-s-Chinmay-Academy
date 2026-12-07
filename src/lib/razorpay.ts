import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { razorpayEnv } from "./env";

const API = "https://api.razorpay.com/v1";

async function razorpay<T>(path: string, init?: RequestInit): Promise<T> {
  const auth = Buffer.from(`${razorpayEnv.keyId}:${razorpayEnv.keySecret}`).toString("base64");
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Razorpay ${path} failed with status ${response.status}`);
  return (await response.json()) as T;
}

export const createRazorpayOrder = (amountPaise: number, receipt: string, notes: Record<string, string>) =>
  razorpay<{ id: string; amount: number; currency: string }>("/orders", {
    method: "POST",
    body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt, notes }),
  });

export const fetchPayment = (paymentId: string) =>
  razorpay<{ id: string; order_id: string; amount: number; status: string }>(
    `/payments/${encodeURIComponent(paymentId)}`,
  );

function signatureMatches(payload: string, secret: string, signature: string) {
  const expected = Buffer.from(createHmac("sha256", secret).update(payload).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export const verifyCheckoutSignature = (orderId: string, paymentId: string, signature: string) =>
  signatureMatches(`${orderId}|${paymentId}`, razorpayEnv.keySecret, signature);

export const verifyWebhookSignature = (rawBody: string, signature: string) =>
  signatureMatches(rawBody, razorpayEnv.webhookSecret, signature);
