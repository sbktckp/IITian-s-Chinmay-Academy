import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Contact, Empty, PageTitle, Pill, Stat, day, inr, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { getConsultations, getLeads, getSales } from "@/lib/admin-data";

export const metadata = { title: "Overview" };

const monthStart = () => {
  const ist = new Date(Date.now() + 5.5 * 3600_000);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) - 5.5 * 3600_000).toISOString();
};

export default async function Overview() {
  const admin = await requireAdmin();
  const [consultations, leads, sales] = await Promise.all([getConsultations(), getLeads(), getSales()]);
  const since = monthStart();

  const paid = consultations.filter((c) => c.status === "paid");
  const toContact = paid.filter((c) => c.team_status === "new");
  const noSlot = paid.filter((c) => !c.slot_submitted_at);
  const abandoned = consultations.filter((c) => c.status === "created");
  const paidSales = sales.filter((s) => s.status === "paid");
  const newLeads = leads.filter((l) => l.status === "new");
  const monthRevenue =
    paid.filter((c) => (c.paid_at ?? "") >= since).reduce((sum, c) => sum + c.amount_paise, 0) +
    paidSales.filter((s) => (s.paid_at ?? "") >= since).reduce((sum, s) => sum + s.amount_paise, 0);
  const allRevenue = paid.reduce((s, c) => s + c.amount_paise, 0) + paidSales.reduce((s, o) => s + o.amount_paise, 0);

  return (
    <div className="space-y-10">
      <PageTitle title={`Hello, ${admin.name.split(" ")[0]}`} intro="Everything happening on the website, in one place." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat accent={toContact.length > 0} label="To contact" value={toContact.length} hint="Paid consultancies, not yet contacted" />
        <Stat label="New enquiries" value={newLeads.length} hint="From the website forms" />
        <Stat label="Revenue this month" value={inr(monthRevenue)} hint={`${inr(allRevenue)} in total`} />
        <Stat label="StrateJEET sold" value={paidSales.length} hint={`${paid.length} consultancies paid`} />
      </div>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Consultancies waiting for a call</h2>
          <Link href="/admin/consultations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
            All consultations <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-4">
          {toContact.length === 0 ? (
            <Empty>Nobody is waiting. New paid bookings will appear here.</Empty>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {toContact.map((c) => {
                const hoursAgo = (Date.now() - new Date(c.paid_at ?? c.created_at).getTime()) / 3600_000;
                return (
                  <li key={c.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4">
                    <span className="min-w-40 flex-1">
                      <span className="block font-semibold">{c.name}</span>
                      <span className="text-sm text-muted">{[c.student_class, c.goal].filter(Boolean).join(" · ")}</span>
                    </span>
                    <Contact phone={c.phone} name={c.name} />
                    <span className="text-sm">
                      {c.slot_submitted_at ? `${day(c.preferred_date)}, ${c.preferred_time}` : <Pill value="new" label="No time chosen yet" />}
                    </span>
                    <span className={`text-sm font-semibold ${hoursAgo > 12 ? "text-red-700" : "text-muted"}`}>
                      Paid {when(c.paid_at)}
                      {hoursAgo > 12 && " · over 12 h"}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-semibold">Latest enquiries</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {leads.slice(0, 6).map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 py-2.5">
                <span className="truncate">
                  <span className="font-semibold">{l.name}</span> <span className="text-muted">· {l.student_class ?? l.source}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-muted">{when(l.created_at)}</span>
                  <Pill value={l.status} />
                </span>
              </li>
            ))}
            {leads.length === 0 && <li className="py-2.5 text-muted">No enquiries yet.</li>}
          </ul>
        </section>
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-semibold">Worth a follow-up</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <strong className="text-ink">{noSlot.length}</strong> paid consultancies have not chosen a time.
            </li>
            <li>
              <strong className="text-ink">{abandoned.length}</strong> people started the consultancy payment but did not finish.
            </li>
            <li>
              <strong className="text-ink">{sales.filter((s) => s.status === "created").length}</strong> StrateJEET checkouts were not completed.
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted">Discovery calls are booked on Google Calendar: open it from the menu.</p>
        </section>
      </div>
    </div>
  );
}
