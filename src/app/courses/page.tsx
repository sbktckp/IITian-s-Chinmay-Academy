import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/store/course-card";
import { BookingBand } from "@/components/sections/coaching";
import { PageHero } from "@/components/ui/section";
import { getUser } from "@/lib/auth";
import { getCourses, getEnrolledCourseIds } from "@/lib/courses";
import { demoMode } from "@/lib/env";

// Shows what the signed-in student already owns.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recorded Course",
  description: "Recorded video courses from IITian's Chinmay Academy. Buy once and watch from your student dashboard.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const [courses, user] = await Promise.all([getCourses(), getUser()]);
  const owned = user ? await getEnrolledCourseIds(user.id) : new Set<string>();

  return (
    <>
      <PageHero title="Recorded Course" intro="Self-paced sessions from our founder. Pay once and watch from your dashboard. Want a mentor of your own? Book a free 15-minute discovery call." crumbs={[{ label: "Recorded Course" }]} />
      <section className="section !pt-8">
        <div className="container-x">
          {demoMode && (
            <p className="mb-8 rounded-2xl border border-sun-400 bg-sun-100 px-5 py-4 text-sm">
              <strong>Demo mode:</strong> these are sample courses with placeholder prices. No money is charged.
            </p>
          )}
          {courses.length === 0 ? (
            <div className="card p-10 text-center">
              <h2 className="text-2xl font-semibold text-navy-900">Video courses are coming soon</h2>
              <p className="mt-2 text-muted">Tell us what you would like to learn and we will let you know when it opens.</p>
              <Link href="/contact" className="btn-primary mt-6">
                Contact us
              </Link>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} owned={owned.has(c.id)} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <BookingBand />
    </>
  );
}
