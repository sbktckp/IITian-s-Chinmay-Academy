import { ArrowLeft, CalendarClock, CircleDot, MessageSquare, Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { day, when } from "@/components/admin/ui";
import { DueDate, PriorityFlag, Progress, StatusPill, Tags } from "@/components/admin/work";
import { requireAdmin } from "@/lib/admin";
import { getWorkItem } from "@/lib/admin-data";
import { CLOSED, PRIORITIES, PRIORITY_LABEL, STATUSES, STATUS_HINT, STATUS_LABEL, TRACKS, TRACK_LABEL, type Status, type WorkUpdate } from "@/lib/work";
import { editWorkItem, postWorkUpdate } from "../../../work-actions";

type Props = { params: Promise<{ id: string }> };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const metadata: Metadata = { title: "Work item" };

const field = "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm focus:border-ink";
const label = "mb-1.5 block text-sm font-semibold";

export default async function WorkItemPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const found = UUID.test(id) ? await getWorkItem(id) : null;
  if (!found) notFound();
  const { item, updates } = found;
  const closed = CLOSED.includes(item.status);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Link href={closed ? "/admin/work?view=history" : "/admin/work"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
        <ArrowLeft className="size-4" aria-hidden />
        {closed ? "History" : "Work board"}
      </Link>

      <header className="space-y-3">
        <p className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <StatusPill status={item.status} />
          <span className="font-semibold text-ink">{TRACK_LABEL[item.track]}</span>
          <PriorityFlag priority={item.priority} />
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{item.title}</h1>
        <Tags tags={item.tags} />
        <p className="text-sm text-muted">
          Raised by {item.created_by_name || "someone"} · {when(item.created_at)}
          {item.completed_at && ` · ${item.status === "done" ? "finished" : "closed"} ${when(item.completed_at)}`}
        </p>
      </header>

      {item.status === "needs_input" && (
        <p className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          <strong>Waiting on the academy.</strong> Read the latest note below and reply with a comment so the work can continue.
        </p>
      )}
      {item.status === "in_review" && (
        <p className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
          <strong>Ready for you to check.</strong> Look it over, then reply with a comment or move it to Testing or Done.
        </p>
      )}

      <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <Progress status={item.status} />
        <div className="mt-5">
          <DueDate item={item} />
        </div>
        {item.details && <p className="mt-5 border-t border-line pt-5 whitespace-pre-wrap">{item.details}</p>}
      </section>

      <section aria-labelledby="update" className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 id="update" className="text-xl font-semibold">
          Post an update
        </h2>
        <p className="mt-1 text-sm text-muted">Change the status or target date, add a note, or do all three at once.</p>
        <form action={postWorkUpdate} className="mt-5 space-y-4">
          <input type="hidden" name="id" value={item.id} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="status" className={label}>
                Status
              </label>
              <select id="status" name="status" defaultValue={item.status} className={field}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABEL[s]}: {STATUS_HINT[s].toLowerCase()}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="due_date" className={label}>
                Target date
              </label>
              <input id="due_date" name="due_date" type="date" defaultValue={item.due_date ?? ""} className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="note" className={label}>
              Note <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea id="note" name="note" rows={3} maxLength={2000} placeholder="What changed, what is next, or a question" className={field} />
          </div>
          <button type="submit" className="cursor-pointer rounded-xl bg-ink px-5 py-2.5 font-semibold text-white hover:bg-brand-700">
            Post update
          </button>
        </form>
      </section>

      <section aria-labelledby="timeline">
        <h2 id="timeline" className="text-xl font-semibold">
          Timeline
        </h2>
        <ol className="mt-4 space-y-0">
          {updates.map((u, i) => (
            <TimelineEntry key={u.id} update={u} last={i === updates.length - 1} />
          ))}
        </ol>
      </section>

      <details className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <summary className="cursor-pointer font-semibold">Edit the request</summary>
        <form action={editWorkItem} className="mt-5 space-y-4">
          <input type="hidden" name="id" value={item.id} />
          <div>
            <label htmlFor="edit-title" className={label}>
              Title
            </label>
            <input id="edit-title" name="title" required maxLength={200} defaultValue={item.title} className={field} />
          </div>
          <div>
            <label htmlFor="edit-details" className={label}>
              Details
            </label>
            <textarea id="edit-details" name="details" rows={5} maxLength={5000} defaultValue={item.details} className={field} />
          </div>
          <div>
            <label htmlFor="edit-tags" className={label}>
              Tags <span className="font-normal text-muted">(separated by commas)</span>
            </label>
            <input id="edit-tags" name="tags" maxLength={300} defaultValue={item.tags.join(", ")} className={field} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="edit-track" className={label}>
                Track
              </label>
              <select id="edit-track" name="track" defaultValue={item.track} className={field}>
                {TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {TRACK_LABEL[t]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-priority" className={label}>
                Priority
              </label>
              <select id="edit-priority" name="priority" defaultValue={item.priority} className={field}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABEL[p]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-needed" className={label}>
                Needed by
              </label>
              <input id="edit-needed" name="needed_by" type="date" defaultValue={item.needed_by ?? ""} className={field} />
            </div>
          </div>
          <button type="submit" className="cursor-pointer rounded-xl bg-ink px-5 py-2.5 font-semibold text-white hover:bg-brand-700">
            Save changes
          </button>
        </form>
      </details>
    </div>
  );
}

function TimelineEntry({ update: u, last }: { update: WorkUpdate; last: boolean }) {
  const who = u.author_name || "Someone";
  const [Icon, text] =
    u.kind === "created"
      ? [Plus, "raised this request"]
      : u.kind === "status"
        ? [CircleDot, "changed the status to"]
        : u.kind === "due"
          ? [CalendarClock, u.value ? `set the target date to ${day(u.value)}` : "cleared the target date"]
          : u.kind === "edit"
            ? [Pencil, u.body.toLowerCase()]
            : [MessageSquare, "commented"];
  return (
    <li className="relative flex gap-4 pb-6">
      {!last && <span className="absolute top-9 bottom-0 left-[17px] w-px bg-line" aria-hidden />}
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white">
        <Icon className="size-4 text-muted" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 pt-1.5">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="font-semibold">{who}</span>
          <span className="text-muted">{text}</span>
          {u.kind === "status" && <StatusPill status={u.value as Status} />}
          <span className="text-muted">· {when(u.created_at)}</span>
        </p>
        {u.kind !== "edit" && u.body && <p className="mt-2 rounded-xl border border-line bg-white p-3 text-sm whitespace-pre-wrap">{u.body}</p>}
      </div>
    </li>
  );
}
