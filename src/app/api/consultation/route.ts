import { randomUUID } from "node:crypto";
import { booking } from "@/content/site";
import { createConsultation, newAccessToken } from "@/lib/consultations";
import { demoMode, razorpayConfigured, razorpayEnv, supabaseConfigured } from "@/lib/env";
import { jsonError, rateLimited, readJson, sameOrigin } from "@/lib/http";
import { createRazorpayOrder } from "@/lib/razorpay";

const clean = (value: unknown, max = 120) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Step 1 of the paid consultancy: take the student's details and open a Razorpay order. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (rateLimited(request, "consultation", 8, 10 * 60_000)) return jsonError("Please wait a moment and try again.", 429);

  const body = await readJson(request);
  if (!body) return jsonError("Invalid request.", 400);
  if (clean(body.website)) return jsonError("Request not allowed.", 400); // honeypot

  const name = clean(body.name);
  const phone = clean(body.phone, 20).replace(/[\s-]/g, "").replace(/^\+?91(?=\d{10}$)/, "");
  const email = clean(body.email, 160).toLowerCase();
  if (name.length < 2) return jsonError("Please enter the student's name.", 400);
  if (!/^[6-9]\d{9}$/.test(phone)) return jsonError("Please enter a valid 10-digit mobile number.", 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Please enter a valid email address.", 400);

  const amount = booking.consultancy.pricePaise;
  const token = newAccessToken();

  if (demoMode && !supabaseConfigured) {
    // Local testing only: no money moves and nothing is stored.
    return Response.json({ mode: "demo", orderId: `demo_${randomUUID()}`, token });
  }
  if (!supabaseConfigured || !razorpayConfigured) {
    return jsonError("Online payment is not available right now. Please call or WhatsApp us.", 503);
  }

  try {
    const order = await createRazorpayOrder(amount, `cons_${randomUUID().slice(0, 30)}`, {
      type: "consultation",
      name,
      phone,
    });
    await createConsultation(
      {
        name,
        phone,
        email: email || undefined,
        studentClass: clean(body.studentClass, 40) || undefined,
        goal: clean(body.goal, 60) || undefined,
        amountPaise: amount,
        razorpayOrderId: order.id,
      },
      token,
    );
    return Response.json({
      mode: "razorpay",
      keyId: razorpayEnv.keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      token,
      prefill: { name, contact: `+91${phone}`, email: email || undefined },
    });
  } catch (error) {
    console.error("Consultation checkout failed", error);
    return jsonError("We could not start the payment. Please try again.", 502);
  }
}
