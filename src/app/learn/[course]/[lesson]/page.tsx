import { ArrowLeft, ArrowRight, Lock, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChapteredPlayer } from "@/components/course-page/chaptered-player";
import { getLessonExtras } from "@/content/course-extras";
import { getUser } from "@/lib/auth";
import { getCourse, getEnrolledCourseIds, getLessonVideo } from "@/lib/courses";
import { getPlayback } from "@/lib/video";

export const metadata: Metadata = { title: "Lesson", robots: { index: false, follow: false } };

export default async function LessonPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [course, user] = await Promise.all([getCourse(courseSlug), getUser()]);
  const index = course?.lessons.findIndex((l) => l.slug === lessonSlug) ?? -1;
  if (!course || index < 0) notFound();
  const lesson = course.lessons[index];

  const owned = user ? (await getEnrolledCourseIds(user.id)).has(course.id) : false;
  // Access is decided here on the server, before any video address is created.
  if (!owned && !lesson.isPreview) {
    if (!user) redirect(`/login?next=/learn/${course.slug}/${lesson.slug}`);
    redirect(`/courses/${course.slug}`);
  }
  const playback = await getPlayback(await getLessonVideo(lesson.id));
  const previous = course.lessons[index - 1];
  const following = course.lessons[index + 1];
  const extras = getLessonExtras(course.slug, lesson.slug);
  // Parts need the Bunny player; other sources play without them.
  const chaptered = playback.kind === "iframe" && playback.src.startsWith("https://player.mediadelivery.net/") ? extras : undefined;
  // Discourages screen recording. It is hidden in the player's own full-screen mode.
  const watermark = user && !lesson.isPreview && (
    <span className="pointer-events-none absolute top-1/4 right-4 rounded bg-black/30 px-2 py-1 text-[11px] text-white/50 select-none">
      {user.email}
    </span>
  );
  // A lone lesson needs no lesson list: its parts are listed under the player.
  const showList = course.lessons.length > 1;

  return (
    <div className="bg-ivory pt-[76px]">
    <div className="bg-navy-950 text-white">
      <div className={`mx-auto grid ${showList ? "max-w-[1400px] lg:grid-cols-[minmax(0,1fr)_360px]" : "max-w-[1100px]"}`}>
        <div className="p-4 sm:p-6">
          <Link href={`/courses/${course.slug}`} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden />
            {course.title}
          </Link>
          {chaptered && playback.kind === "iframe" ? (
            <ChapteredPlayer
              src={playback.src}
              title={lesson.title}
              chapters={chaptered.chapters}
              download={
                owned && chaptered.download
                  ? { title: chaptered.download.title, href: `/api/download/${course.slug}/${lesson.slug}` }
                  : undefined
              }
              storageKey={`ica-finished:${user?.id}:${lesson.id}`}
              overlay={watermark}
            />
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              {playback.kind === "iframe" && (
                <iframe
                  src={playback.src}
                  title={lesson.title}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              )}
              {playback.kind === "file" && (
                <video src={playback.src} controls controlsList="nodownload" playsInline className="absolute inset-0 size-full" />
              )}
              {playback.kind === "unavailable" && (
                <p className="absolute inset-0 grid place-items-center p-6 text-center text-white/70">
                  This video is not available yet. Please contact the academy.
                </p>
              )}
              {watermark}
            </div>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-sun-400 uppercase">{lesson.module}</p>
              <h1 className="mt-1 text-2xl font-semibold">{lesson.title}</h1>
            </div>
            <div className="flex gap-2">
              {previous && (
                <Link href={`/learn/${course.slug}/${previous.slug}`} className="btn-ghost-light">
                  <ArrowLeft className="size-4" aria-hidden />
                  Previous
                </Link>
              )}
              {following && (
                <Link href={`/learn/${course.slug}/${following.slug}`} className="btn-primary">
                  Next
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </div>
          </div>
          {!owned && (
            <p className="mt-6 rounded-2xl bg-white/5 p-5 text-sm">
              You are watching a free preview.{" "}
              <Link href={`/courses/${course.slug}`} className="font-bold text-sun-400 underline">
                Unlock the full course
              </Link>
              .
            </p>
          )}
        </div>

        {showList && (
        <nav aria-label="Lessons" className="border-t border-white/10 p-4 sm:p-6 lg:border-t-0 lg:border-l">
          <h2 className="mb-3 text-lg font-semibold">Lessons</h2>
          <ol className="space-y-1">
            {course.lessons.map((l, i) => {
              const open = owned || l.isPreview;
              const body = (
                <>
                  {open ? <PlayCircle className="size-5 shrink-0" aria-hidden /> : <Lock className="size-5 shrink-0" aria-hidden />}
                  <span>
                    {i + 1}. {l.title}
                    {!open && <span className="sr-only"> (locked)</span>}
                  </span>
                </>
              );
              return (
                <li key={l.id}>
                  {open ? (
                    <Link
                      href={`/learn/${course.slug}/${l.slug}`}
                      aria-current={l.id === lesson.id ? "page" : undefined}
                      className="flex gap-3 rounded-xl p-3 text-sm text-white/80 hover:bg-white/10 aria-[current=page]:bg-brand-700 aria-[current=page]:text-white"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="flex gap-3 p-3 text-sm text-white/40">{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        )}
      </div>
    </div>
    </div>
  );
}
