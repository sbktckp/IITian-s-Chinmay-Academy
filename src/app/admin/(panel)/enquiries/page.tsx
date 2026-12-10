import { Contact, Empty, PageTitle, Pill, StatusForm, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { getLeads } from "@/lib/admin-data";
import { LEAD_STATUSES } from "@/lib/admin-statuses";
import { updateLead } from "../../actions";

export const metadata = { title: "Enquiries" };

const sourceLabel: Record<string, string> = { contact: "Contact form", demo: "Booking form" };

export default async function Enquiries() {
  await requireAdmin();
  const leads = await getLeads();

  return (
    <div className="space-y-8">
      <PageTitle title="Enquiries" intro="Messages from the website's forms. Paid consultancies are under Consultations." />
      {leads.length === 0 ? (
        <Empty>No enquiries yet.</Empty>
      ) : (
        <ul className="space-y-3">
          {leads.map((l) => {
            const details = Object.entries(l.details ?? {}).filter(([, v]) => v);
            return (
              <li key={l.id} className={`rounded-2xl border bg-white p-5 ${l.status === "new" ? "border-flame-500" : "border-line"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{l.name}</span>
                      <Pill value={l.status} />
                      <span className="text-xs text-muted">{sourceLabel[l.source] ?? l.source}</span>
                    </p>
                    <div className="mt-1.5 text-sm">
                      <Contact phone={l.phone} name={l.name} />
                    </div>
                  </div>
                  <span className="text-sm text-muted">{when(l.created_at)}</span>
                </div>
                {(l.student_class || l.email || details.length > 0) && (
                  <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    {l.student_class && (
                      <div>
                        <dt className="inline text-muted">Class: </dt>
                        <dd className="inline">{l.student_class}</dd>
                      </div>
                    )}
                    {l.email && (
                      <div>
                        <dt className="inline text-muted">Email: </dt>
                        <dd className="inline">{l.email}</dd>
                      </div>
                    )}
                    {details.map(([k, v]) => (
                      <div key={k}>
                        <dt className="inline text-muted capitalize">{k.replace(/_/g, " ")}: </dt>
                        <dd className="inline">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-4">
                  <StatusForm action={updateLead} id={l.id} status={l.status} note={l.team_note} options={LEAD_STATUSES} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
