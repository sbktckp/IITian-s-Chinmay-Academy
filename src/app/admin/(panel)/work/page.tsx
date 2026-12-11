import { Plus } from "lucide-react";
import Link from "next/link";
import { Empty, PageTitle, Stat, when } from "@/components/admin/ui";
import { NewRequestForm, StatusPill, Tags, WorkCard } from "@/components/admin/work";
import { requireAdmin } from "@/lib/admin";
import { getWorkItems } from "@/lib/admin-data";
import { CLOSED, PRIORITIES, STATUSES, STATUS_HINT, TRACKS, TRACK_HINT, TRACK_LABEL, isOverdue, todayIST, type Track } from "@/lib/work";

export const metadata = { title: "Work board" };

type Props = { searchParams: Promise<{ view?: string; track?: string; added?: string }> };

// Most urgent work first: waiting on the academy, then in-flight stages, then new.
const statusOrder = ["needs_input", "in_review", "testing", "in_progress", "requested", "planned"];
const rank = (s: string) => statusOrder.indexOf(s);

export default async function WorkBoard({ searchParams }: Props) {
  await requireAdmin();
  const [items, query] = await Promise.all([getWorkItems(), searchParams]);
  const history = query.view === "history";
  const track = (TRACKS as readonly string[]).includes(query.track ?? "") ? (query.track as Track) : null;

  const open = items.filter((i) => !CLOSED.includes(i.status));
  const closed = items.filter((i) => CLOSED.includes(i.status)).sort((a, b) => (b.completed_at ?? "").localeCompare(a.completed_at ?? ""));
  const monthPrefix = todayIST().slice(0, 7);
  const doneThisMonth = closed.filter((i) => i.status === "done" && (i.completed_at ?? "").slice(0, 7) === monthPrefix).length;
  const sorted = [...open].sort(
    (a, b) =>
      rank(a.status) - rank(b.status) ||
      PRIORITIES.indexOf(b.priority) - PRIORITIES.indexOf(a.priority) ||
      (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999"),
  );

  const href = (next: { view?: string; track?: string | null }) => {
    const p = new URLSearchParams();
    const v = next.view ?? (history ? "history" : undefined);
    const t = next.track === undefined ? track : next.track;
    if (v && v !== "open") p.set("view", v);
    if (t) p.set("track", t);
    const s = p.toString();
    return `/admin/work${s ? `?${s}` : ""}`;
  };
  const tab = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-ink text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink"}`;

  return (
    <div className="space-y-8">
      <PageTitle title="Work board" intro="Raise tech and non-tech work, follow its progress, and see what has been finished.">
        <a href="#new" className="inline-flex items-center gap-2 rounded-xl bg-flame-500 px-4 py-2.5 font-semibold text-white hover:bg-flame-600">
          <Plus className="size-4" aria-hidden />
          New request
        </a>
      </PageTitle>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Open" value={open.length} hint={`${open.filter((i) => i.status === "requested").length} not picked up yet`} />
        <Stat label="On it" value={open.filter((i) => ["in_progress", "in_review", "testing"].includes(i.status)).length} hint="In progress, review or testing" />
        <Stat
          accent={open.some((i) => i.status === "needs_input")}
          label="Needs input"
          value={open.filter((i) => i.status === "needs_input").length}
          hint={`${open.filter(isOverdue).length} past their target date`}
        />
        <Stat label="Done this month" value={doneThisMonth} hint={`${closed.length} in history`} />
      </div>

      <nav aria-label="Work board views" className="flex flex-wrap items-center gap-2">
        <Link href={href({ view: "open" })} aria-current={!history ? "page" : undefined} className={tab(!history)}>
          Open ({open.length})
        </Link>
        <Link href={href({ view: "history" })} aria-current={history ? "page" : undefined} className={tab(history)}>
          History ({closed.length})
        </Link>
        <span className="mx-2 hidden h-6 w-px bg-line sm:block" aria-hidden />
        <Link href={href({ track: null })} className={tab(!track)}>
          Both
        </Link>
        {TRACKS.map((t) => (
          <Link key={t} href={href({ track: t })} className={tab(track === t)}>
            {TRACK_LABEL[t]}
          </Link>
        ))}
      </nav>

      {history ? (
        <History items={closed.filter((i) => !track || i.track === track)} />
      ) : (
        <div className={`grid gap-8 ${track ? "" : "xl:grid-cols-2"}`}>
          {(track ? [track] : TRACKS).map((t) => {
            const list = sorted.filter((i) => i.track === t);
            return (
              <section key={t} aria-labelledby={`col-${t}`}>
                <h2 id={`col-${t}`} className="flex items-baseline gap-2 text-xl font-semibold">
                  {TRACK_LABEL[t]}
                  <span className="text-sm font-normal text-muted">{list.length} open</span>
                </h2>
                <p className="text-sm text-muted">{TRACK_HINT[t]}</p>
                <ul className="mt-4 space-y-3">
                  {list.length === 0 ? (
                    <li>
                      <Empty>Nothing open here.</Empty>
                    </li>
                  ) : (
                    list.map((i) => <WorkCard key={i.id} item={i} highlight={i.id === query.added} />)
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      <section id="new" className="scroll-mt-6 rounded-2xl border border-line bg-white p-5 sm:p-8">
        <h2 className="text-xl font-semibold">New request</h2>
        <p className="mt-1 mb-6 text-sm text-muted">Describe the change. It appears on the board straight away, marked Requested.</p>
        <NewRequestForm track={track ?? "tech"} />
      </section>

      <details className="text-sm text-muted">
        <summary className="cursor-pointer font-semibold text-ink">What the statuses mean</summary>
        <StatusGuide />
      </details>
    </div>
  );
}

function History({ items }: { items: Awaited<ReturnType<typeof getWorkItems>> }) {
  if (!items.length) return <Empty>Nothing finished yet. Items marked Done or Won&apos;t do move here.</Empty>;
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((i) => {
        const days = i.completed_at ? Math.max(0, Math.round((Date.parse(i.completed_at) - Date.parse(i.created_at)) / 86400_000)) : null;
        return (
          <li key={i.id}>
            <Link href={`/admin/work/${i.id}`} className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4 hover:bg-paper/60">
              <span className="min-w-48 flex-1">
                <span className="block font-semibold">{i.title}</span>
                <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                  {TRACK_LABEL[i.track]} · raised {when(i.created_at)}
                  <Tags tags={i.tags} />
                </span>
              </span>
              <span className="text-sm text-muted">
                {i.status === "done" ? "Finished" : "Closed"} {when(i.completed_at)}
                {days !== null && i.status === "done" && ` · took ${days === 0 ? "under a day" : `${days} day${days === 1 ? "" : "s"}`}`}
              </span>
              <StatusPill status={i.status} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function StatusGuide() {
  return (
    <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {STATUSES.map((s) => (
        <div key={s} className="flex items-center gap-3">
          <dt>
            <StatusPill status={s} />
          </dt>
          <dd>{STATUS_HINT[s]}</dd>
        </div>
      ))}
    </dl>
  );
}
