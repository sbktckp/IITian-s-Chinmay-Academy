import { AlertTriangle, CalendarClock, Check, Flag, MessageSquare } from "lucide-react";
import Link from "next/link";
import { createWorkItem } from "@/app/admin/work-actions";
import {
  PRIORITIES,
  PRIORITY_LABEL,
  STAGES,
  STATUS_LABEL,
  TAG_PRESETS,
  TRACKS,
  TRACK_HINT,
  TRACK_LABEL,
  isOverdue,
  type Priority,
  type Status,
  type Track,
  type WorkItem,
  type WorkUpdate,
} from "@/lib/work";
import { day, when } from "./ui";

const statusTone: Record<Status, string> = {
  requested: "bg-flame-500 text-white",
  planned: "bg-brand-50 text-brand-800",
  in_progress: "bg-sun-100 text-ink",
  needs_input: "bg-red-600 text-white",
  in_review: "bg-brand-100 text-brand-800",
  testing: "bg-brand-100 text-brand-800",
  done: "bg-[#e4f7ec] text-[#0b5e32]",
  wont_do: "bg-paper text-muted",
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ${statusTone[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function PriorityFlag({ priority }: { priority: Priority }) {
  if (priority === "normal") return null;
  const tone = priority === "urgent" ? "text-red-700" : priority === "high" ? "text-flame-600" : "text-muted";
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold ${tone}`}>
      <Flag className="size-3.5" aria-hidden />
      {PRIORITY_LABEL[priority]}
    </span>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
      {tags.map((t) => (
        <li key={t} className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs font-medium text-ink">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function DueDate({ item }: { item: Pick<WorkItem, "status" | "due_date" | "needed_by"> }) {
  const late = isOverdue(item);
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      <span className={`inline-flex items-center gap-1 ${late ? "font-bold text-red-700" : item.due_date ? "font-semibold text-ink" : "text-muted"}`}>
        {late ? <AlertTriangle className="size-3.5" aria-hidden /> : <CalendarClock className="size-3.5" aria-hidden />}
        {item.due_date ? `${late ? "Overdue · was due" : "Target"} ${day(item.due_date)}` : "No target date yet"}
      </span>
      {item.needed_by && <span className="text-muted">Needed by {day(item.needed_by)}</span>}
    </span>
  );
}

/** Where the item is on the usual path, so the academy can see progress at a glance. */
export function Progress({ status }: { status: Status }) {
  if (status === "wont_do") return null;
  // "Needs input" pauses the work; show it at the step it paused on.
  const at = STAGES.indexOf(status === "needs_input" ? "in_progress" : status);
  return (
    <ol className="grid grid-cols-6 gap-1.5" aria-label="Progress">
      {STAGES.map((s, i) => (
        <li key={s} aria-current={i === at ? "step" : undefined}>
          <span className={`block h-1.5 rounded-full ${i < at || status === "done" ? "bg-brand-600" : i === at ? (status === "needs_input" ? "bg-red-600" : "bg-flame-500") : "bg-line"}`} />
          <span className={`mt-1.5 hidden text-[11px] sm:block ${i === at ? "font-bold text-ink" : "text-muted"}`}>{STATUS_LABEL[s]}</span>
        </li>
      ))}
    </ol>
  );
}

export function LatestUpdate({ update }: { update: WorkUpdate | null }) {
  if (!update) return null;
  const what =
    update.kind === "status"
      ? `moved it to ${STATUS_LABEL[update.value as Status] ?? update.value}`
      : update.kind === "due"
        ? update.value
          ? `set the target to ${day(update.value)}`
          : "cleared the target date"
        : update.kind === "edit"
          ? update.body.toLowerCase()
          : "commented";
  return (
    <p className="flex gap-2 text-sm text-muted">
      <MessageSquare className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      <span className="min-w-0">
        <span className="font-semibold text-ink">{update.author_name.split(" ")[0] || "Someone"}</span> {what}
        {update.kind !== "edit" && update.body && <span className="text-ink">: “{update.body.length > 140 ? `${update.body.slice(0, 140)}…` : update.body}”</span>}
        <span className="whitespace-nowrap"> · {when(update.created_at)}</span>
      </span>
    </p>
  );
}

export function WorkCard({ item, highlight = false }: { item: WorkItem & { latest: WorkUpdate | null }; highlight?: boolean }) {
  const attention = item.status === "needs_input" || item.status === "in_review";
  return (
    <li>
      <Link
        href={`/admin/work/${item.id}`}
        className={`block rounded-2xl border bg-white p-5 transition hover:border-ink hover:shadow-card ${highlight ? "border-flame-500 ring-2 ring-flame-500/30" : attention ? "border-red-300" : "border-line"}`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug">{item.title}</h3>
          <StatusPill status={item.status} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <PriorityFlag priority={item.priority} />
          <Tags tags={item.tags} />
        </div>
        <div className="mt-4">
          <Progress status={item.status} />
        </div>
        <div className="mt-4 space-y-2">
          <DueDate item={item} />
          <LatestUpdate update={item.latest} />
          <p className="text-xs text-muted">
            Raised by {item.created_by_name || "someone"} · {when(item.created_at)}
          </p>
        </div>
      </Link>
    </li>
  );
}

const field = "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm focus:border-ink";
const label = "mb-1.5 block text-sm font-semibold";

/**
 * A plain form, so it works before any JavaScript loads. Tag suggestions switch
 * with the chosen track using CSS only.
 */
export function NewRequestForm({ track }: { track: Track }) {
  return (
    <form action={createWorkItem} className="group/form space-y-5">
      <fieldset>
        <legend className={label}>What kind of work is it?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRACKS.map((t) => (
            <label
              key={t}
              className="flex cursor-pointer gap-3 rounded-xl border border-line bg-white p-4 has-checked:border-ink has-checked:ring-1 has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-flame-500"
            >
              <input type="radio" name="track" value={t} id={`track-${t.replace("_", "")}`} defaultChecked={t === track} className="mt-1 accent-ink" required />
              <span>
                <span className="block font-semibold">{TRACK_LABEL[t]}</span>
                <span className="text-sm text-muted">{TRACK_HINT[t]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="title" className={label}>
          What needs doing?
        </label>
        <input id="title" name="title" required maxLength={200} placeholder="e.g. Add the new batch timings to the home page" className={field} />
      </div>

      <div>
        <label htmlFor="details" className={label}>
          Details <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          maxLength={5000}
          placeholder="Anything that helps: where on the site, what it should say, links to files or examples."
          className={field}
        />
      </div>

      <fieldset>
        <legend className={label}>Tags</legend>
        {TRACKS.map((t) => (
          <div
            key={t}
            className={`flex-wrap gap-2 ${t === "tech" ? "flex group-has-[#track-nontech:checked]/form:hidden" : "hidden group-has-[#track-nontech:checked]/form:flex"}`}
          >
            {TAG_PRESETS[t].map((tag) => (
              <label
                key={tag}
                className="group/tag inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-sm select-none has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-flame-500"
              >
                <input type="checkbox" name={`tag_${t}`} value={tag} className="sr-only" />
                <Check className="hidden size-3.5 group-has-checked/tag:block" aria-hidden />
                {tag}
              </label>
            ))}
          </div>
        ))}
        <input name="tags" maxLength={300} placeholder="Other tags, separated by commas" aria-label="Other tags, separated by commas" className={`${field} mt-3`} />
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="priority" className={label}>
            Priority
          </label>
          <select id="priority" name="priority" defaultValue="normal" className={field}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABEL[p]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="needed_by" className={label}>
            Needed by <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="needed_by" name="needed_by" type="date" className={field} />
        </div>
      </div>

      <button type="submit" className="cursor-pointer rounded-xl bg-flame-500 px-5 py-3 font-semibold text-white hover:bg-flame-600">
        Add request
      </button>
    </form>
  );
}
