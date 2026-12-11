"use client";

import { CalendarDays, ClipboardList, ExternalLink, GraduationCap, Inbox, LayoutDashboard, ShoppingBag, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard },
  { href: "/admin/consultations", label: "Consultations", Icon: GraduationCap },
  { href: "/admin/enquiries", label: "Enquiries", Icon: Inbox },
  { href: "/admin/sales", label: "Course sales", Icon: ShoppingBag },
  { href: "/admin/students", label: "Students", Icon: Users },
  { href: "/admin/work", label: "Work board", Icon: ClipboardList },
];

export function AdminNav({ counts }: { counts: Record<string, number> }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
      {links.map(({ href, label, Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active ? "bg-white text-ink" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
          >
            <Icon className="size-4" aria-hidden />
            <span className="flex-1">{label}</span>
            {counts[href] > 0 && <span className="rounded-full bg-flame-500 px-2 py-0.5 text-[11px] font-bold text-white">{counts[href]}</span>}
          </Link>
        );
      })}
      <a
        href="https://calendar.google.com/calendar/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"
      >
        <CalendarDays className="size-4" aria-hidden />
        <span className="flex-1">Discovery calls</span>
        <ExternalLink className="size-3.5" aria-hidden />
      </a>
    </nav>
  );
}
