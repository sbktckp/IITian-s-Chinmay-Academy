"use client";

import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ease } from "@/components/motion/reveal";
import { bookingHref } from "@/content/site";

/** A soft light that follows the cursor across a card. */
export function Spotlight({ children, className = "", color = "rgb(244 181 46 / 0.16)" }: { children: ReactNode; className?: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`group/spot relative isolate ${className}`}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${color}, transparent 70%)` }}
      />
      {children}
    </div>
  );
}

/** Pulls its content gently towards the cursor, then springs back. */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <m.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

/** A line that draws itself as the section scrolls past. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <div ref={ref} className={`h-0.5 bg-white/15 ${className}`}>
      <m.div className="h-full origin-left bg-sun-400" style={{ scaleX }} />
    </div>
  );
}

/** Lifts slightly and tilts towards the cursor. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 150, damping: 18 });
  return (
    <m.div
      ref={ref}
      className={className}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </m.div>
  );
}

/**
 * A small reminder that slides in once the visitor has read half the page, unless
 * the booking form is already on screen. Shown once per visit, easy to dismiss.
 */
export function BookingNudge() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/learn") || pathname.startsWith("/dashboard") || pathname.startsWith("/login") || pathname.startsWith("/courses/")) return;
    if (sessionStorage.getItem("nudge-dismissed")) return;
    let formVisible = false;
    const form = document.getElementById("book");
    const io = form ? new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      if (formVisible) setShow(false);
    }) : null;
    if (form) io!.observe(form);
    const onScroll = () => {
      const depth = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      if (depth > 0.35 && !formVisible) setShow(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  const dismiss = () => {
    sessionStorage.setItem("nudge-dismissed", "1");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <m.aside
          aria-label="Book a free discovery call"
          className="fixed bottom-5 left-5 z-30 hidden w-[22rem] overflow-hidden rounded-2xl bg-ink p-5 text-ivory shadow-lift sm:block"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease }}
        >
          <button type="button" onClick={dismiss} aria-label="Dismiss" className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
            <X className="size-4" aria-hidden />
          </button>
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-sun-400 uppercase">
            <span className="size-2 animate-pulse rounded-full bg-flame-500" aria-hidden />
            Seats are limited
          </p>
          <p className="mt-2 pr-6 font-display text-xl leading-snug font-semibold">Start with a free 15-minute discovery call.</p>
          <Link href={bookingHref} onClick={dismiss} className="btn-primary mt-4 w-full">
            See booking options
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
