"use client";

import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ease } from "@/components/motion/reveal";
import { bookingHref, courseLinks, moreLinks, navLinks, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const { scrollY } = useScroll();

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setCoursesOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => setRaised(y > 16));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setCoursesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Pages that open with the full-width film: the header is white over it until scrolled.
  const dark = !raised && !open && (pathname === "/" || pathname === "/one-on-one-coaching" || pathname === "/courses/stratejeet");
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const navClass = (active: boolean) => `relative py-2 text-[15px] font-medium transition ${dark ? (active ? "text-white" : "text-white/75 hover:text-white") : active ? "text-ink" : "text-ink/60 hover:text-ink"}`;
  const marker = (active: boolean) =>
    active && <span className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-flame-500" />;
  const mobileLinks = [{ href: "/", label: "Home" }, ...navLinks.slice(0, 1), ...courseLinks, ...navLinks.slice(1), ...moreLinks];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          raised || open ? "border-line bg-ivory/90 backdrop-blur-lg" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name}, home`}>
            {/* The tree from the logo; its wordmark is unreadable at this size. */}
            <Image src="/media/brand/logo-mark.png" alt="" width={178} height={192} loading="eager" className="h-11 w-auto shrink-0" />
            <span className={`font-display leading-none transition-colors duration-500 ${dark ? "text-white" : "text-ink"}`}>
              <span className="block text-[17px] font-bold tracking-tight">IITian&apos;s Chinmay</span>
              <span className={`mt-1 block text-[9.5px] font-semibold tracking-[0.42em] uppercase ${dark ? "text-sun-400" : "text-flame-600"}`}>Academy</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
            {navLinks.slice(0, 1).map((l) => (
              <Link key={l.href} href={l.href} className={navClass(isActive(l.href))}>
                {l.label}
                {marker(isActive(l.href))}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setCoursesOpen(false)}
            >
              <button
                type="button"
                className={`${navClass(courseLinks.some((c) => isActive(c.href)))} flex cursor-pointer items-center gap-1`}
                aria-expanded={coursesOpen}
                aria-controls="courses-menu"
                onClick={() => setCoursesOpen((v) => !v)}
              >
                Exams
                <ChevronDown className={`size-3.5 transition duration-300 ${coursesOpen ? "rotate-180" : ""}`} aria-hidden />
                {marker(courseLinks.some((c) => isActive(c.href)))}
              </button>
              <AnimatePresence>
                {coursesOpen && (
                  <m.div
                    id="courses-menu"
                    className="absolute top-full -left-6 w-[24rem] pt-5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <ul className="overflow-hidden rounded-2xl border border-line bg-ivory shadow-lift">
                      {courseLinks.map((c, i) => (
                        <li key={c.href} className="border-b border-line last:border-0">
                          <Link href={c.href} className="group flex items-center gap-4 px-6 py-5 transition hover:bg-ink hover:text-ivory">
                            <span className="text-xs font-semibold text-flame-500">0{i + 1}</span>
                            <span className="flex-1">
                              <span className="block font-display text-lg font-semibold tracking-tight">{c.label}</span>
                              <span className="block text-[13px] opacity-60">{c.note}</span>
                            </span>
                            <ArrowRight className="size-4 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
            {navLinks.slice(1).map((l) => (
              <Link key={l.href} href={l.href} className={navClass(isActive(l.href))}>
                {l.label}
                {marker(isActive(l.href))}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/dashboard" className={`link-line hidden text-[15px] font-medium 2xl:block ${dark ? "text-white/75 hover:text-white" : "text-ink/70 hover:text-ink"}`}>
              Student login
            </Link>
            <Link href={bookingHref} className="btn-primary hidden sm:inline-flex">
              Book a 1:1 session
            </Link>
            <button
              type="button"
              className={`relative grid size-12 cursor-pointer place-items-center rounded-full transition-colors duration-500 xl:hidden ${dark ? "bg-white text-ink" : "bg-ink text-ivory"}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden className={`absolute h-px w-5 bg-current transition duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span aria-hidden className={`absolute h-px w-5 bg-current transition duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-0 z-40 overflow-y-auto bg-ivory pt-24 pb-10 xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="container-x">
              <ul>
                {mobileLinks.map((l, i) => (
                  <m.li
                    key={l.href}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.12 + i * 0.035, ease }}
                  >
                    <Link
                      href={l.href}
                      className={`flex items-center justify-between py-3.5 font-display text-2xl font-semibold tracking-tight ${isActive(l.href) ? "text-flame-600" : ""}`}
                    >
                      {l.label}
                      <ArrowRight className="size-5 opacity-30" aria-hidden />
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Link href={bookingHref} className="btn-primary">
                  Book a 1:1 session
                </Link>
                <Link href="/dashboard" className="btn-outline">
                  Student login
                </Link>
                <a href={`tel:${site.phone}`} className="btn-outline">
                  <Phone className="size-4" aria-hidden />
                  {site.phoneDisplay}
                </a>
                <a href={site.maps.topbar} target="_blank" rel="noopener noreferrer" className="mt-2 text-center text-sm text-muted underline">
                  {site.locality}, Vadodara
                </a>
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
