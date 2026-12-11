// Labels and rules for the admin work board, shared by pages and server actions.

export const TRACKS = ["tech", "non_tech"] as const;
export type Track = (typeof TRACKS)[number];
export const TRACK_LABEL: Record<Track, string> = { tech: "Tech", non_tech: "Non-tech" };
export const TRACK_HINT: Record<Track, string> = {
  tech: "Website, admin panel, payments, bugs, new features",
  non_tech: "Content, design, social media, marketing, course material",
};

export const STATUSES = ["requested", "planned", "in_progress", "needs_input", "in_review", "testing", "done", "wont_do"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = {
  requested: "Requested",
  planned: "Planned",
  in_progress: "On it",
  needs_input: "Needs input",
  in_review: "In review",
  testing: "Testing",
  done: "Done",
  wont_do: "Won't do",
};
export const STATUS_HINT: Record<Status, string> = {
  requested: "Raised, not looked at yet",
  planned: "Accepted and scheduled",
  in_progress: "Being worked on now",
  needs_input: "Waiting for an answer or material from the academy",
  in_review: "Ready for the academy to check",
  testing: "Being checked on the live site",
  done: "Finished, moved to history",
  wont_do: "Closed without doing it",
};
export const CLOSED: readonly Status[] = ["done", "wont_do"];
/** The normal path a request takes, shown as a progress bar. */
export const STAGES: readonly Status[] = ["requested", "planned", "in_progress", "in_review", "testing", "done"];

export const PRIORITIES = ["low", "normal", "high", "urgent"] as const;
export type Priority = (typeof PRIORITIES)[number];
export const PRIORITY_LABEL: Record<Priority, string> = { low: "Low", normal: "Normal", high: "High", urgent: "Urgent" };

export const TAG_PRESETS: Record<Track, string[]> = {
  tech: ["Bug", "New feature", "Website", "Admin panel", "Payments", "Courses", "Speed", "SEO"],
  non_tech: ["Content", "Design", "Social media", "Marketing", "Course material", "Photos & videos", "Text change", "Planning"],
};

export type WorkItem = {
  id: string;
  track: Track;
  title: string;
  details: string;
  tags: string[];
  priority: Priority;
  status: Status;
  needed_by: string | null;
  due_date: string | null;
  created_by_name: string;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
};

export type WorkUpdate = {
  id: string;
  item_id: string;
  author_name: string;
  kind: "created" | "comment" | "status" | "due" | "edit";
  value: string | null;
  body: string;
  created_at: string;
};

/** Today's date in India, as yyyy-mm-dd. */
export const todayIST = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

export const isOverdue = (item: Pick<WorkItem, "status" | "due_date">) =>
  !!item.due_date && !CLOSED.includes(item.status) && item.due_date < todayIST();
