import { LogOut } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/nav";
import { requireAdmin } from "@/lib/admin";
import { supabaseAdmin } from "@/lib/supabase/server";
import { signOutAdmin } from "../actions";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  // Each page also checks for itself: a layout alone is not a security boundary.
  const admin = await requireAdmin();
  const db = supabaseAdmin();
  const [consultations, leads, work] = await Promise.all([
    db.from("consultations").select("id", { count: "exact", head: true }).eq("status", "paid").eq("team_status", "new"),
    db.from("leads").select("id", { count: "exact", head: true }).eq("status", "new").neq("source", "consultation"),
    // New requests and items waiting on the academy.
    db.from("work_items").select("id", { count: "exact", head: true }).in("status", ["requested", "needs_input"]),
  ]);

  return (
    <div className="min-h-svh bg-paper lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="bg-navy-950 p-4 text-white lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:p-5">
        <Link href="/admin" className="mb-4 flex items-center gap-3 px-2 lg:mb-8">
          <Image src="/media/brand/logo-mark.png" alt="" width={178} height={192} className="h-9 w-auto" />
          <span className="font-display leading-tight">
            <span className="block text-[15px] font-bold">Chinmay Academy</span>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-sun-400 uppercase">Admin</span>
          </span>
        </Link>
        <AdminNav counts={{ "/admin/consultations": consultations.count ?? 0, "/admin/enquiries": leads.count ?? 0, "/admin/work": work.count ?? 0 }} />
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4 lg:mt-auto lg:block">
          <div className="min-w-0">
            <p className="truncate px-2 text-sm font-semibold">{admin.name}</p>
            <p className="truncate px-2 text-xs text-white/50">{admin.email}</p>
          </div>
          <form action={signOutAdmin} className="shrink-0 lg:mt-3">
            <button type="submit" className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white">
              <LogOut className="size-4" aria-hidden />
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</div>
    </div>
  );
}
