import { Contact, Empty, PageTitle, Pill, StatusForm, day, inr, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { getConsultations } from "@/lib/admin-data";
import { CONSULTATION_STATUSES } from "@/lib/admin-statuses";
import { updateConsultation } from "../../actions";

export const metadata = { title: "Consultations" };

export default async function Consultations() {
  await requireAdmin();
  const all = await getConsultations();
  const paid = all.filter((c) => c.status !== "created");
  const unpaid = all.filter((c) => c.status === "created");

  return (
    <div className="space-y-10">
      <PageTitle title="Academic consultancy" intro={`${paid.length} paid booking${paid.length === 1 ? "" : "s"}. Reply within 12 hours of payment.`} />

      {paid.length === 0 ? (
        <Empty>No paid consultancies yet.</Empty>
      ) : (
        <ul className="space-y-4">
          {paid.map((c) => (
            <li key={c.id} className={`rounded-2xl border bg-white p-5 ${c.team_status === "new" ? "border-flame-500" : "border-line"}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-semibold">{c.name}</span>
                    <Pill value={c.team_status} />
                    {c.status === "refunded" && <Pill value="refunded" label="Payment refunded" />}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {[c.student_class, c.goal, c.email].filter(Boolean).join(" · ")}
                  </p>
                  <div className="mt-2 text-sm">
                    <Contact phone={c.phone} name={c.name} />
                  </div>
                </div>
                <div className="text-right text-sm">
                  <p className="font-semibold">{inr(c.amount_paise)} paid</p>
                  <p className="text-muted">{when(c.paid_at)}</p>
                  {c.razorpay_payment_id && <p className="font-mono text-xs text-muted">{c.razorpay_payment_id}</p>}
                </div>
              </div>

              <dl className="mt-4 grid gap-3 rounded-xl bg-paper p-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-muted">Preferred date</dt>
                  <dd className="font-semibold">{c.slot_submitted_at ? day(c.preferred_date) : "Not chosen yet"}</dd>
                </div>
                <div>
                  <dt className="text-muted">Time</dt>
                  <dd className="font-semibold">{c.preferred_time ?? "–"}</dd>
                </div>
                <div>
                  <dt className="text-muted">Where</dt>
                  <dd className="font-semibold">{c.preferred_mode ?? "–"}</dd>
                </div>
                {c.notes && (
                  <div className="sm:col-span-3">
                    <dt className="text-muted">Student&apos;s note</dt>
                    <dd className="whitespace-pre-line">{c.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-4">
                <StatusForm action={updateConsultation} id={c.id} status={c.team_status} note={c.team_note} options={CONSULTATION_STATUSES} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <section>
        <h2 className="text-xl font-semibold">Started but did not pay</h2>
        <p className="mt-1 text-sm text-muted">They filled in their details and opened the payment window. A friendly call often helps.</p>
        {unpaid.length === 0 ? (
          <div className="mt-4">
            <Empty>None.</Empty>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-paper text-[12px] tracking-wide text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Class · goal</th>
                  <th className="px-4 py-3">When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {unpaid.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-semibold">{c.name}</td>
                    <td className="px-4 py-3">
                      <Contact phone={c.phone} name={c.name} />
                    </td>
                    <td className="px-4 py-3 text-muted">{[c.student_class, c.goal].filter(Boolean).join(" · ") || "–"}</td>
                    <td className="px-4 py-3 text-muted">{when(c.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
