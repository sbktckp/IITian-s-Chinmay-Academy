import { Empty, PageTitle, Pill, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { getStudents } from "@/lib/admin-data";

export const metadata = { title: "Students" };

export default async function Students() {
  await requireAdmin();
  const students = await getStudents();

  return (
    <div className="space-y-8">
      <PageTitle title="Student accounts" intro={`${students.length} account${students.length === 1 ? "" : "s"} on the website.`} />
      {students.length === 0 ? (
        <Empty>No accounts yet.</Empty>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-paper text-[12px] tracking-wide text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Courses</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Last sign-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {students.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-semibold">
                    {s.name || "–"} {s.role === "admin" && <Pill value="confirmed" label="Admin" />}
                  </td>
                  <td className="px-4 py-3 break-all">{s.email}</td>
                  <td className="px-4 py-3">{s.courses.length ? s.courses.join(", ") : <span className="text-muted">None</span>}</td>
                  <td className="px-4 py-3 text-muted">{when(s.joined)}</td>
                  <td className="px-4 py-3 text-muted">{when(s.lastSignIn)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
