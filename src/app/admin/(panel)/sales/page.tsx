import { Empty, PageTitle, Pill, Stat, inr, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { getSales } from "@/lib/admin-data";

export const metadata = { title: "Course sales" };

export default async function Sales() {
  await requireAdmin();
  const sales = await getSales();
  const paid = sales.filter((s) => s.status === "paid");

  return (
    <div className="space-y-8">
      <PageTitle title="Course sales" intro="Recorded course purchases through Razorpay." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Paid orders" value={paid.length} />
        <Stat label="Revenue" value={inr(paid.reduce((s, o) => s + o.amount_paise, 0))} />
        <Stat label="Not completed" value={sales.filter((s) => s.status === "created").length} hint="Checkout opened, no payment" />
      </div>
      {sales.length === 0 ? (
        <Empty>No orders yet.</Empty>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-paper text-[12px] tracking-wide text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Payment ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sales.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-semibold break-all">{s.buyer}</td>
                  <td className="px-4 py-3">{s.course?.title ?? "–"}</td>
                  <td className="px-4 py-3">{inr(s.amount_paise)}</td>
                  <td className="px-4 py-3">
                    <Pill value={s.status} label={s.status === "created" ? "Not paid" : s.status} />
                  </td>
                  <td className="px-4 py-3 text-muted">{when(s.paid_at ?? s.created_at)}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{s.razorpay_payment_id ?? "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
