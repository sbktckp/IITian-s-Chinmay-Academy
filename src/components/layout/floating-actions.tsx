"use client";

import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { bookingHref, site, whatsappUrl } from "@/content/site";

const message = "Hello! I'd like to book a one-on-one session. Please share available slots.";

/** Small and kept in the margin, so it never sits on top of the page's text. */
function Bubble({ href, label, className, children }: { href: string; label: string; className: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group flex h-10 min-w-10 items-center justify-end overflow-hidden rounded-full px-2.5 text-sm font-semibold shadow-lift transition hover:-translate-y-0.5 ${className}`}
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-500 group-hover:max-w-32 group-hover:pr-2.5 group-focus-visible:max-w-32 group-focus-visible:pr-2.5">
        {label}
      </span>
      {children}
    </a>
  );
}

export function FloatingActions() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const { scrollY } = useScroll();
  // On wide screens the buttons wait until the opening screen has been scrolled past.
  useMotionValueEvent(scrollY, "change", (y) => setPast(y > 500));
  // Keep the video player unobstructed.
  if (pathname.startsWith("/learn")) return null;
  // Course pages carry their own sticky buy bar on phones.
  const salesPage = pathname.startsWith("/courses/");

  return (
    <>
      <m.div
        className="fixed right-0.5 bottom-5 z-30 hidden flex-col items-end gap-2.5 sm:flex"
        initial={false}
        animate={{ opacity: past ? 1 : 0, y: past ? 0 : 24, pointerEvents: past ? "auto" : "none" }}
        onFocusCapture={() => setPast(true)}
      >
        <Bubble href={`tel:${site.phone}`} label="Call Us" className="bg-white text-navy-900">
          <Phone className="size-5" aria-hidden />
        </Bubble>
        <Bubble href={whatsappUrl(message)} label="WhatsApp" className="bg-[#118446] text-white">
          <WhatsAppIcon />
        </Bubble>
      </m.div>

      <nav
        aria-label="Quick contact"
        className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 ${salesPage ? "hidden" : "flex"} items-center gap-1.5 rounded-full bg-navy-950/90 p-1.5 text-sm font-semibold text-white shadow-lift backdrop-blur-xl sm:hidden`}
      >
        <a href={`tel:${site.phone}`} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full">
          <Phone className="size-4" aria-hidden />
          Call
        </a>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#118446]"
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
        <Link href={bookingHref} className="flex min-h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-flame-600">
          <CalendarCheck className="size-4" aria-hidden />
          Book 1:1
        </Link>
      </nav>
    </>
  );
}
