import { getLessonExtras } from "@/content/course-extras";
import { getUser } from "@/lib/auth";
import { getCourse, getEnrolledCourseIds } from "@/lib/courses";
import { supabaseConfigured } from "@/lib/env";
import { jsonError } from "@/lib/http";
import { supabaseAdmin } from "@/lib/supabase/server";

/** Long enough to start the download, no longer. */
const LINK_TTL_SECONDS = 60;

/** The course handout, for enrolled students only. */
export async function GET(_request: Request, { params }: { params: Promise<{ course: string; lesson: string }> }) {
  const { course: courseSlug, lesson } = await params;
  const download = getLessonExtras(courseSlug, lesson)?.download;
  const course = await getCourse(courseSlug);
  if (!download || !course) return jsonError("Not found.", 404);

  const user = await getUser();
  if (!user) return jsonError("Please sign in first.", 401);
  if (!(await getEnrolledCourseIds(user.id)).has(course.id)) return jsonError("Buy the course to download this.", 403);
  if (!supabaseConfigured) return jsonError("This download is not available here.", 503);

  const { data, error } = await supabaseAdmin()
    .storage.from("course-videos")
    .createSignedUrl(download.path, LINK_TTL_SECONDS, { download: true });
  if (error) {
    console.error("Download link failed", error);
    return jsonError("The file is not available yet. Please contact the academy.", 502);
  }
  return new Response(null, { status: 302, headers: { Location: data.signedUrl, "Cache-Control": "private, no-store" } });
}
