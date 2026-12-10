// SAMPLE catalogue used in demo mode (no Supabase). Titles, prices and lesson
// grouping are placeholders until the academy confirms what it will sell.
// The lessons reuse the academy's public YouTube videos so the player can be tested.
// supabase/seed.sql mirrors this file.
import type { Course, LessonVideo } from "@/lib/types";

export const sampleCourses: Course[] = [
  // Demo copy of the live StrateJEET course (the real one lives in Supabase), so its
  // sales page and checkout can be tried locally.
  {
    id: "44444444-4444-4444-8444-444444444444",
    slug: "stratejeet",
    title: "StrateJEET",
    subtitle: "What to do in the exam and in the last few days of preparation",
    description:
      "StrateJEET is a strategy session from IITian's Chinmay Academy for JEE aspirants. It covers how to approach the exam paper and how to spend the last few days of preparation. Buy once and watch whenever you like, with lifetime access.",
    pricePaise: 14900,
    thumbnail: "/media/courses/stratejeet-card.webp",
    category: "JEE",
    highlights: [],
    isSample: true,
    lessons: [{ id: "a4444444-0000-4000-8000-000000000001", slug: "stratejeet", title: "StrateJEET", module: "Lessons", isPreview: false }],
  },
  {
    id: "11111111-1111-4111-8111-111111111111",
    slug: "jee-physics-friction-and-rolling",
    title: "JEE Physics: Friction & Rolling Motion",
    subtitle: "Build intuition for the questions students most often get wrong.",
    description:
      "A short problem-led module on friction and rolling motion. Each lesson starts from a physical situation, then builds the free-body diagram and the equations.",
    pricePaise: 99900,
    thumbnail: "/media/photos/classroom-board.webp",
    category: "JEE",
    highlights: ["Concept-first explanations", "Watch on any device", "Preview lesson included"],
    isSample: true,
    lessons: [
      { id: "a1111111-0000-4000-8000-000000000001", slug: "walking-friction", title: "Walking Friction", module: "Friction", isPreview: true },
      { id: "a1111111-0000-4000-8000-000000000002", slug: "direction-of-rolling-friction", title: "Direction of Rolling Friction", module: "Rolling motion", isPreview: false },
      { id: "a1111111-0000-4000-8000-000000000003", slug: "cylinder-on-incline", title: "Cylinder Rolling on an Inclined Plane", module: "Rolling motion", isPreview: false },
      { id: "a1111111-0000-4000-8000-000000000004", slug: "double-bounce", title: "Collision: Double Bounce", module: "Collisions", isPreview: false },
    ],
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    slug: "concept-clinic-chemistry-maths",
    title: "Concept Clinic: Chemistry, Maths & Optics",
    subtitle: "Three ideas that unlock a lot of exam questions.",
    description:
      "Focused lessons on simultaneous equilibrium, complex numbers and refraction, taught from first principles.",
    pricePaise: 79900,
    thumbnail: "/media/photos/personal-coaching.webp",
    category: "Foundation",
    highlights: ["Bite-sized lessons", "Revise at your own pace", "Preview lesson included"],
    isSample: true,
    lessons: [
      { id: "a2222222-0000-4000-8000-000000000001", slug: "simultaneous-equilibrium", title: "Simultaneous Equilibrium", module: "Chemistry", isPreview: true },
      { id: "a2222222-0000-4000-8000-000000000002", slug: "i-to-the-power-i", title: "i to the Power i", module: "Mathematics", isPreview: false },
      { id: "a2222222-0000-4000-8000-000000000003", slug: "refraction-basics", title: "Refraction Basics", module: "Physics", isPreview: false },
    ],
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    slug: "exam-strategy-masterclass",
    title: "Exam Strategy Masterclass",
    subtitle: "How to prepare, revise and perform on the day.",
    description: "Guidance on exam strategy, balancing boards with JEE, and improving focus and study quality.",
    pricePaise: 49900,
    thumbnail: "/media/photos/foundation-student.webp",
    category: "Strategy",
    highlights: ["For JEE, NEET and boards", "Practical study habits", "Preview lesson included"],
    isSample: true,
    lessons: [
      { id: "a3333333-0000-4000-8000-000000000001", slug: "importance-of-exam-strategies", title: "Importance of Exam Strategies", module: "Strategy", isPreview: true },
      { id: "a3333333-0000-4000-8000-000000000002", slug: "jee-results-and-boards", title: "JEE Results and Boards", module: "Strategy", isPreview: false },
      { id: "a3333333-0000-4000-8000-000000000003", slug: "focus-and-productivity", title: "5 Ways to Improve Focus and Productivity", module: "Habits", isPreview: false },
    ],
  },
];

/** Server-only lookup: lesson id -> video source. Never send this map to the browser. */
export const sampleVideos: Record<string, LessonVideo> = {
  "a4444444-0000-4000-8000-000000000001": { provider: "youtube", assetId: "kPt-9FJWmjw" },
  "a1111111-0000-4000-8000-000000000001": { provider: "youtube", assetId: "W_fOjtPB_wg" },
  "a1111111-0000-4000-8000-000000000002": { provider: "youtube", assetId: "hG8drFBh1fM" },
  "a1111111-0000-4000-8000-000000000003": { provider: "youtube", assetId: "EPhamLG6-pk" },
  "a1111111-0000-4000-8000-000000000004": { provider: "youtube", assetId: "930CkmLY9KI" },
  "a2222222-0000-4000-8000-000000000001": { provider: "youtube", assetId: "7eKdVqztxk4" },
  "a2222222-0000-4000-8000-000000000002": { provider: "youtube", assetId: "vcza8BV15Kk" },
  "a2222222-0000-4000-8000-000000000003": { provider: "youtube", assetId: "0oYhmbKka8c" },
  "a3333333-0000-4000-8000-000000000001": { provider: "youtube", assetId: "kPt-9FJWmjw" },
  "a3333333-0000-4000-8000-000000000002": { provider: "youtube", assetId: "kUBfJN7MHCU" },
  "a3333333-0000-4000-8000-000000000003": { provider: "youtube", assetId: "2mNBvA3R1uI" },
};
