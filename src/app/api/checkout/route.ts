import { randomUUID } from "node:crypto";
import { getUser } from "@/lib/auth";
import { fulfillOrder, getCourseForSale, getEnrolledCourseIds, saveOrder } from "@/lib/courses";
import { demoMode, razorpayConfigured, razorpayEnv } from "@/lib/env";
import { jsonError, rateLimited, readJson, sameOrigin } from "@/lib/http";
import { createRazorpayOrder } from "@/lib/razorpay";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Request not allowed.", 403);
  if (rateLimited(request, "checkout", 10, 60_000)) return jsonError("Please wait a moment and try again.", 429);

  const user = await getUser();
  if (!user) return jsonError("Please sign in first.", 401);

  const body = await readJson(request);
  try {
    // The price always comes from our database, never from the browser or a cache.
    const course = await getCourseForSale(body?.courseId);
    if (!course) return jsonError("Course not found.", 404);
    if ((await getEnrolledCourseIds(user.id)).has(course.id)) return jsonError("You already own this course.", 409);

    if (razorpayConfigured) {
      const order = await createRazorpayOrder(course.pricePaise, `rcpt_${randomUUID().slice(0, 30)}`, {
        course: course.slug,
        user_id: user.id,
      });
      await saveOrder({
        userId: user.id,
        courseId: course.id,
        amountPaise: course.pricePaise,
        razorpayOrderId: order.id,
        status: "created",
        createdAt: new Date().toISOString(),
      });
      return Response.json({
        mode: "razorpay",
        keyId: razorpayEnv.keyId,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        name: course.title,
        prefill: { name: user.name, email: user.email },
      });
    }

    if (demoMode) {
      // No money moves: this stands in for Razorpay until test keys are added.
      const orderId = `demo_order_${randomUUID()}`;
      await saveOrder({
        userId: user.id,
        courseId: course.id,
        amountPaise: course.pricePaise,
        razorpayOrderId: orderId,
        status: "created",
        createdAt: new Date().toISOString(),
      });
      await fulfillOrder(orderId, "demo_payment");
      return Response.json({ mode: "demo" });
    }
  } catch (error) {
    console.error("Checkout failed", error);
    return jsonError("We could not start the payment. Please try again.", 502);
  }

  return jsonError("Online payments are not available yet. Please contact us to enrol.", 503);
}
