import { redirect } from "next/navigation";
import { stratejeet } from "@/content/site";

/** StrateJEET is the one recorded course, so the old listing page opens it directly. */
export default function CoursesPage() {
  redirect(stratejeet.href);
}
