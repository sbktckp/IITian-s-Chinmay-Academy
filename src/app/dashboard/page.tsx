import { CircleCheck, LogOut } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { CourseCard } from "@/components/store/course-card";
import { getUser } from "@/lib/auth";
import { getCourses, getEnrolledCourseIds } from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "My Courses", robots: { index: false } };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ purchased?: string; password?: string }> }) {
  const user = await getUser();
  if (!user) redirect("/login?next=/dashboard");
  const [courses, owned, query] = await Promise.all([getCourses(), getEnrolledCourseIds(user.id), searchParams]);
  const mine = courses.filter((c) => owned.has(c.id));

  return (
    <section className="min-h-[85vh] bg-paper pt-32 pb-20 sm:pt-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Student dashboard</p>
            <h1 className="mt-4 text-5xl font-semibold sm:text-7xl">My Courses</h1>
            <p className="mt-1 break-all text-muted">Signed in as {user.email}</p>
          </div>
          <form action={signOut}>
            <button type="submit" className="btn-outline">
              <LogOut className="size-4" aria-hidden />
              Sign out
            </button>
          </form>
        </div>

        {query.password === "updated" && (
          <p role="status" className="mt-6 flex items-center gap-3 rounded-2xl bg-[#e4f7ec] px-5 py-4 font-semibold text-[#0b5e32]">
            <CircleCheck className="size-5" aria-hidden />
            Your new password is saved.
          </p>
        )}

        {query.purchased && mine.length > 0 && (
          <p role="status" className="mt-6 flex items-center gap-3 rounded-2xl bg-[#e4f7ec] px-5 py-4 font-semibold text-[#0b5e32]">
            <CircleCheck className="size-5" aria-hidden />
            Your course is unlocked. Happy learning!
          </p>
        )}

        {mine.length === 0 ? (
          <div className="card mt-8 p-10 text-center">
            <h2 className="text-2xl font-semibold text-navy-900">No courses yet</h2>
            <p className="mt-2 text-muted">Courses you buy will appear here.</p>
            <Link href="/courses/stratejeet" className="btn-primary mt-6">
              Get StrateJEET
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((c) => (
              <li key={c.id}>
                <CourseCard course={c} owned />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
