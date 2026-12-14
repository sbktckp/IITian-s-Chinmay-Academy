// Chapters and the end-of-course download for a lesson, keyed by "course-slug/lesson-slug".
// Chapter times are seconds into the uploaded video: re-check them if it is replaced.
// The download lives in the private "course-videos" bucket, never in this repository.

export type Chapter = { title: string; start: number };

export type LessonExtras = {
  chapters: Chapter[];
  download?: { title: string; path: string };
};

const lessonExtras: Record<string, LessonExtras> = {
  "stratejeet/stratejeet": {
    chapters: [
      { title: "Why strategy and mock exams", start: 0 },
      { title: "The EMH method", start: 850 },
      { title: "Guess like it's chess", start: 1529 },
      { title: "Root cause analysis and wrap-up", start: 2110 },
    ],
    download: { title: "Root Cause Analysis sheet", path: "stratejeet-rca-sheet.pdf" },
  },
};

export const getLessonExtras = (courseSlug: string, lessonSlug: string): LessonExtras | undefined =>
  lessonExtras[`${courseSlug}/${lessonSlug}`];
