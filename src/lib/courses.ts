import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { sampleCourses, sampleVideos } from "@/content/store-courses";
import { demoMode, supabaseConfigured } from "./env";
import { readDb, updateDb } from "./local-store";
import { supabaseAdmin, supabasePublic, supabaseServer } from "./supabase/server";
import type { Course, LessonVideo, Order } from "./types";

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price_paise: number;
  thumbnail: string;
  category: string;
  highlights: string[];
  is_sample: boolean;
  lessons: { id: string; slug: string; title: string; module: string; is_preview: boolean; position: number }[];
};

const toCourse = (row: CourseRow): Course => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  subtitle: row.subtitle,
  description: row.description,
  pricePaise: row.price_paise,
  thumbnail: row.thumbnail,
  category: row.category,
  highlights: row.highlights,
  isSample: row.is_sample,
  lessons: row.lessons.map((l) => ({ id: l.id, slug: l.slug, title: l.title, module: l.module, isPreview: l.is_preview })),
});

async function readPublishedCourses(): Promise<Course[]> {
  // No cookies here, so the result can be shared by every visitor.
  const { data, error } = await supabasePublic()
    .from("courses")
    .select(
      "id, slug, title, subtitle, description, price_paise, thumbnail, category, highlights, is_sample, lessons(id, slug, title, module, is_preview, position)",
    )
    .eq("published", true)
    .order("sort")
    .order("position", { referencedTable: "lessons" });
  if (error) throw new Error(`Could not load courses: ${error.message}`);
  return (data as CourseRow[]).map(toCourse);
}

// The catalogue changes rarely: one database read serves all visitors for five minutes.
const cachedPublishedCourses = unstable_cache(readPublishedCourses, ["published-courses"], {
  revalidate: 300,
  tags: ["courses"],
});

/**
 * Published courses, for display. With no backend outside demo mode the store is empty.
 * Never use this to decide what to charge: see `getCourseForSale`.
 */
export const getCourses = cache(async (): Promise<Course[]> => {
  if (supabaseConfigured) return cachedPublishedCourses();
  return demoMode ? sampleCourses : [];
});

export async function getCourse(slug: string) {
  return (await getCourses()).find((c) => c.slug === slug) ?? null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Price and availability read straight from the database, never from a cache. */
export async function getCourseForSale(id: unknown) {
  if (typeof id !== "string" || !UUID.test(id)) return null;
  if (supabaseConfigured) {
    const { data, error } = await supabaseAdmin()
      .from("courses")
      .select("id, slug, title, price_paise")
      .eq("id", id)
      .eq("published", true)
      .maybeSingle();
    if (error) throw new Error(`Could not load the course: ${error.message}`);
    return data
      ? { id: data.id as string, slug: data.slug as string, title: data.title as string, pricePaise: data.price_paise as number }
      : null;
  }
  return demoMode ? (sampleCourses.find((c) => c.id === id) ?? null) : null;
}

/** Courses this student can currently watch. Read once per request. */
export const getEnrolledCourseIds = cache(async (userId: string): Promise<Set<string>> => {
  if (supabaseConfigured) {
    const supabase = await supabaseServer();
    const { data, error } = await supabase
      .from("enrollments")
      .select("course_id")
      .eq("user_id", userId)
      .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`);
    if (error) throw new Error(`Could not load enrolments: ${error.message}`);
    return new Set(data.map((e) => e.course_id as string));
  }
  if (!demoMode) return new Set();
  const db = await readDb();
  return new Set(db.enrollments.filter((e) => e.userId === userId).map((e) => e.courseId));
});

/** Call only after the caller has confirmed the visitor may watch this lesson. */
export async function getLessonVideo(lessonId: string): Promise<LessonVideo | null> {
  if (supabaseConfigured) {
    const { data, error } = await supabaseAdmin()
      .from("lesson_videos")
      .select("provider, asset_id")
      .eq("lesson_id", lessonId)
      .maybeSingle();
    if (error) throw new Error(`Could not load the video: ${error.message}`);
    return data ? { provider: data.provider, assetId: data.asset_id } : null;
  }
  return demoMode ? (sampleVideos[lessonId] ?? null) : null;
}

export async function saveOrder(order: Order) {
  if (supabaseConfigured) {
    const { error } = await supabaseAdmin().from("orders").insert({
      user_id: order.userId,
      course_id: order.courseId,
      amount_paise: order.amountPaise,
      razorpay_order_id: order.razorpayOrderId,
    });
    if (error) throw new Error(`Could not save the order: ${error.message}`);
    return;
  }
  await updateDb((db) => void db.orders.push(order));
}

export async function findOrder(razorpayOrderId: string) {
  if (supabaseConfigured) {
    const { data, error } = await supabaseAdmin()
      .from("orders")
      .select("user_id, course_id, amount_paise")
      .eq("razorpay_order_id", razorpayOrderId)
      .maybeSingle();
    if (error) throw new Error(`Could not load the order: ${error.message}`);
    return data
      ? { userId: data.user_id as string, courseId: data.course_id as string, amountPaise: data.amount_paise as number }
      : null;
  }
  return (await readDb()).orders.find((o) => o.razorpayOrderId === razorpayOrderId) ?? null;
}

/** Marks the order paid and grants access. Safe to call more than once. */
export async function fulfillOrder(razorpayOrderId: string, paymentId: string) {
  if (supabaseConfigured) {
    const { error } = await supabaseAdmin().rpc("fulfill_order", {
      p_razorpay_order_id: razorpayOrderId,
      p_payment_id: paymentId,
    });
    if (error) throw new Error(`Could not fulfil the order: ${error.message}`);
    return;
  }
  await updateDb((db) => {
    const order = db.orders.find((o) => o.razorpayOrderId === razorpayOrderId);
    if (!order) throw new Error("Unknown order");
    order.status = "paid";
    order.razorpayPaymentId = paymentId;
    if (!db.enrollments.some((e) => e.userId === order.userId && e.courseId === order.courseId)) {
      db.enrollments.push({ userId: order.userId, courseId: order.courseId, createdAt: new Date().toISOString() });
    }
  });
}
