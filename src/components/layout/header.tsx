"use client";

import { ArrowRight, BookOpen, ChevronDown, LogIn, LogOut, Phone, UserRound } from "lucide-react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut } from "@/app/auth/actions";
import { ease } from "@/components/motion/reveal";
import { bookingHref, courseLinks, moreLinks, navLinks, site } from "@/content/site";

type Account = { name: string; email: string } | null;

/** Who is signed in. Asked again on every page change, so signing in or out shows at once. */
function useAccount(pathname: string) {
  const [account, setAccount] = useState<Account | undefined>(undefined);
  useEffect(() => {
    let live = true;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d: { user: Account }) => live && setAccount(d.user))
      .catch(() => live && setAccount(null));
    return () => {
      live = false;
    };
  }, [pathname]);
  return [account, setAccount] as const;
}

const initial = (a: NonNullable<Account>) => (a.name || a.email).trim().charAt(0).toUpperCase();

/** Signed out: a clear "Sign in". Signed in: the student's initial, opening My courses and Sign out. */
function AccountButton({ account, dark, pathname, onSignOut }: { account: Account | undefined; dark: boolean; pathname: string; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ring = dark ? "border-white/35 text-white hover:bg-white hover:text-ink" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory";

  // Still asking: hold the space so nothing jumps.
  if (account === undefined) return <span className="block size-11 shrink-0 sm:w-28" aria-hidden />;

  if (!account) {
    const next = pathname === "/" || pathname.startsWith("/login") ? "" : `?next=${encodeURIComponent(pathname)}`;
    return (
      <Link
        href={`/login${next}`}
        className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-3 text-[15px] font-semibold transition sm:px-4 ${ring}`}
      >
        <LogIn className="size-4" aria-hidden />
        <span className="max-sm:sr-only">Sign in</span>
      </Link>
    );
  }

  return (
    <div ref={box} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Your account (${account.email})`}
        className={`grid size-11 cursor-pointer place-items-center rounded-full font-display text-lg font-bold transition ${
          dark ? "bg-white text-ink hover:bg-sun-400" : "bg-brand-700 text-white hover:bg-brand-800"
        }`}
      >
        {initial(account)}
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            role="menu"
            className="absolute top-full right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-line bg-ivory text-ink shadow-lift"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.25, ease }}
          >
            <p className="border-b border-line px-5 py-4 text-sm">
              <span className="block font-semibold">{account.name}</span>
              <span className="block truncate text-muted">{account.email}</span>
            </p>
            <Link role="menuitem" href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-3 px-5 py-3.5 font-semibold transition hover:bg-paper">
              <BookOpen className="size-4 text-brand-700" aria-hidden />
              My courses
            </Link>
            <form
              action={signOut}
              onSubmit={() => {
                setOpen(false);
                onSignOut();
              }}
              className="border-t border-line"
            >
              <input type="hidden" name="next" value={pathname} />
              <button role="menuitem" type="submit" className="flex w-full cursor-pointer items-center gap-3 px-5 py-3.5 font-semibold transition hover:bg-paper">
                <LogOut className="size-4 text-flame-600" aria-hidden />
                Sign out
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const [account, setAccount] = useAccount(pathname);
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
  const before = navLinks.slice(0, 2);
  const after = navLinks.slice(2);
  const mobileLinks = [{ href: "/", label: "Home" }, ...before, ...courseLinks, ...after, ...moreLinks];

  const navLink = (l: (typeof navLinks)[number]) =>
    l.highlight ? (
      <Link
        key={l.href}
        href={l.href}
        className="inline-flex items-center gap-2 rounded-full bg-flame-500 py-1.5 pr-3.5 pl-1.5 text-[14px] font-bold text-white shadow-[0_8px_24px_-10px_var(--color-flame-500)] transition hover:-translate-y-0.5 hover:bg-flame-600"
      >
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] tracking-wider text-flame-600 uppercase">New</span>
        {l.label}
      </Link>
    ) : (
      <Link key={l.href} href={l.href} className={navClass(isActive(l.href))}>
        {l.label}
        {marker(isActive(l.href))}
      </Link>
    );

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
            <span className={`font-display leading-none transition-colors duration-500 max-[380px]:hidden ${dark ? "text-white" : "text-ink"}`}>
              <span className="block text-[17px] font-bold tracking-tight">IITian&apos;s Chinmay</span>
              <span className={`mt-1 block text-[9.5px] font-semibold tracking-[0.42em] uppercase ${dark ? "text-sun-400" : "text-flame-600"}`}>Academy</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
            {before.map(navLink)}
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
            {after.map(navLink)}
          </nav>

          <div className="flex items-center gap-3">
            <Link href={bookingHref} className="btn-primary hidden sm:inline-flex">
              Book a 1:1 session
            </Link>
            <AccountButton account={account} dark={dark} pathname={pathname} onSignOut={() => setAccount(null)} />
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
              {account && (
                <div className="mb-4 flex items-center gap-3 rounded-2xl bg-paper p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-lg font-bold text-white">{initial(account)}</span>
                  <span className="min-w-0 text-sm">
                    <span className="block font-semibold">Signed in</span>
                    <span className="block truncate text-muted">{account.email}</span>
                  </span>
                </div>
              )}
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
                      <span className="flex items-center gap-3">
                        {l.label}
                        {"highlight" in l && l.highlight === true && (
                          <span className="rounded-full bg-flame-500 px-2.5 py-1 font-sans text-[11px] font-bold tracking-wider text-white uppercase">New</span>
                        )}
                      </span>
                      <ArrowRight className="size-5 opacity-30" aria-hidden />
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Link href={bookingHref} className="btn-primary">
                  Book a 1:1 session
                </Link>
                {account ? (
                  <>
                    <Link href="/dashboard" className="btn-outline">
                      <BookOpen className="size-4" aria-hidden />
                      My courses
                    </Link>
                    <form action={signOut} onSubmit={() => setAccount(null)} className="grid">
                      <input type="hidden" name="next" value={pathname} />
                      <button type="submit" className="btn-outline cursor-pointer">
                        <LogOut className="size-4" aria-hidden />
                        Sign out
                      </button>
                    </form>
                  </>
                ) : (
                  <Link href="/login" className="btn-outline">
                    <UserRound className="size-4" aria-hidden />
                    Sign in or create an account
                  </Link>
                )}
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
