"use client";

import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { usePathname } from "next/navigation";
import { Children, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-driven set pieces for the home page. Everything here keeps its content in the
 * HTML and readable without JavaScript; with "reduce motion" on, each piece renders flat.
 */

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** A thin flame-to-sun bar across the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <m.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-linear-to-r from-flame-600 via-flame-500 to-sun-400 motion-reduce:hidden"
      style={{ scaleX }}
    />
  );
}

/**
 * A ring that trails the mouse and swells over anything clickable, with a small label
 * taken from the nearest `data-cursor` attribute ("Play", "Drag", ...). Mouse only; the
 * normal cursor stays, so nothing is lost if this never loads.
 */
export function CursorAura() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<{ hover: boolean; label: string }>({ hover: false, label: "" });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (reduced || !matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    let last = "";
    let px = -1;
    let py = -1;
    const read = (target: Element | null) => {
      const hit = target?.closest("a, button, summary, [data-cursor]");
      const label = target?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      const key = `${!!hit}|${label}`;
      if (key !== last) {
        last = key;
        setState({ hover: !!hit, label });
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      x.set(px);
      y.set(py);
      read(e.target as Element | null);
    };
    // The page can scroll under a still mouse: look again at what is now beneath it.
    const scroll = () => {
      if (px >= 0) read(document.elementFromPoint(px, py));
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduced, x, y]);

  if (!enabled) return null;
  const size = state.label ? 92 : state.hover ? 58 : 30;
  return (
    <>
      <m.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[80] size-1.5 rounded-full bg-flame-500" style={{ x, y, translateX: "-50%", translateY: "-50%" }} />
      <m.div
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[80] grid place-items-center rounded-full text-[11px] font-bold tracking-[0.18em] uppercase transition-[width,height,background-color,border-color] duration-300 ease-out-expo ${
          state.label
            ? "border-0 bg-flame-500 text-white"
            : state.hover
              ? "border-2 border-flame-500 bg-flame-500/15"
              : "border-2 border-white mix-blend-difference"
        }`}
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", width: size, height: size }}
      >
        {state.label}
      </m.div>
    </>
  );
}

/**
 * Pins the hero while the reader scrolls the first stretch of the page: the film shrinks
 * into a rounded card, so the page appears to pull away from it. Pair it with HeroFade on
 * the words, which lift and dissolve faster than the frame shrinks.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const scale = useTransform(p, [0, 1], [1, 0.86]);
  const inset = useTransform(p, [0, 1], ["inset(0% 0% 0% 0% round 0px)", "inset(4% 3% 4% 3% round 44px)"]);

  if (reduced) return <>{children}</>;
  return (
    <div ref={ref} className="relative h-[165svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <m.div className="h-full origin-center will-change-transform" style={{ scale, clipPath: inset }}>
          {children}
        </m.div>
      </div>
    </div>
  );
}

/** The hero's words: they rise and dissolve as the page starts to scroll. */
export function HeroFade({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(800);
  useEffect(() => {
    const set = () => setVh(window.innerHeight);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  const opacity = useTransform(scrollY, [0, vh * 0.45], [1, 0]);
  const y = useTransform(scrollY, [0, vh * 0.6], [0, -140]);
  const filter = useTransform(scrollY, [0, vh * 0.45], ["blur(0px)", "blur(10px)"]);
  return (
    <m.div className={className} style={reduced ? undefined : { opacity, y, filter }}>
      {children}
    </m.div>
  );
}

/**
 * A section that grows out of a rounded window as it scrolls in, like a door opening
 * onto it. Wrap a full-bleed section.
 */
export function OpenOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 7% 0% 7% round 56px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { clipPath, scale }}>
      {children}
    </m.div>
  );
}

/**
 * Turns vertical scrolling into a sideways journey through its panels (from md up).
 * On phones, and with reduced motion, the panels simply stack.
 */
export function HorizontalPin({ children, className = "", progressClass = "bg-sun-400" }: { children: ReactNode; className?: string; progressClass?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useIsoLayoutEffect(() => {
    if (reduced) return;
    const wide = matchMedia("(min-width: 768px)");
    const measure = () => {
      const t = track.current;
      setDistance(wide.matches && t ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, [reduced]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.0005 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const pinned = distance > 0;

  return (
    <div ref={outer} className={`relative ${className}`} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-svh items-center overflow-hidden" : ""}>
        <m.div ref={track} className="flex w-full flex-col md:w-max md:flex-row" style={pinned ? { x } : undefined}>
          {children}
        </m.div>
        {pinned && (
          <div aria-hidden className="absolute inset-x-10 bottom-10 h-0.5 bg-white/15">
            <m.div className={`h-full origin-left ${progressClass}`} style={{ scaleX: smooth }} />
          </div>
        )}
      </div>
    </div>
  );
}

function StackCard({ children, index, total, progress }: { children: ReactNode; index: number; total: number; progress: MotionValue<number> }) {
  // Each card shrinks and dims a little as the ones after it slide over it.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.045]);
  const filter = useTransform(progress, [start, 1], ["brightness(1)", `brightness(${1 - (total - 1 - index) * 0.12})`]);
  return (
    <div className="sticky min-w-0" style={{ top: `calc(6.5rem + ${index * 1.6}rem)` }}>
      <m.div className="origin-top will-change-transform" style={{ scale, filter }}>
        {children}
      </m.div>
    </div>
  );
}

/** True once the window matches the media query; false on the server and before hydration. */
function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = matchMedia(query);
    const set = () => setMatch(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [query]);
  return match;
}

/**
 * Cards that pile up on top of each other as the reader scrolls, like a deck being dealt.
 * Large screens only: on phones a card can be taller than the screen, so they simply stack.
 */
export function StackCards({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const wide = useMedia("(min-width: 1024px)");
  const items = Children.toArray(children);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  if (reduced || !wide) return <div ref={ref} className={`grid grid-cols-[minmax(0,1fr)] gap-6 ${className}`}>{items}</div>;
  return (
    <div ref={ref} className={`relative grid grid-cols-[minmax(0,1fr)] gap-[30vh] ${className}`}>
      {items.map((child, i) => (
        <StackCard key={i} index={i} total={items.length} progress={scrollYProgress}>
          {child}
        </StackCard>
      ))}
    </div>
  );
}

/**
 * One row of giant words that slides sideways with the scroll; alternate rows go the other way.
 * Outlined words are filled with the page colour over the stroke, which hides the font's overlapping contours.
 */
function KineticRow({ words, progress, reverse, outline }: { words: string[]; progress: MotionValue<number>; reverse: boolean; outline: boolean }) {
  const x = useTransform(progress, [0, 1], reverse ? ["-28%", "0%"] : ["0%", "-28%"]);
  return (
    <m.p className="flex w-max gap-[0.35em] whitespace-nowrap" style={{ x }}>
      {[...words, ...words].map((w, i) => (
        <span
          key={i}
          aria-hidden={i >= words.length || undefined}
          className={
            (i + (outline ? 1 : 0)) % 2
              ? "text-ivory transition-colors duration-500 [paint-order:stroke_fill] [-webkit-text-stroke:4px_var(--color-ink)] hover:text-flame-500 hover:[-webkit-text-stroke:4px_var(--color-flame-500)]"
              : "text-ink transition-colors duration-500 hover:text-brand-700"
          }
        >
          {w}
          <span aria-hidden className="mx-[0.25em] inline-block size-[0.22em] -translate-y-[0.18em] rounded-full bg-flame-500 align-middle" />
        </span>
      ))}
    </m.p>
  );
}

/** Stacked rows of oversized type, pushed sideways in opposite directions by the scroll. */
export function KineticType({ rows, className = "" }: { rows: string[][]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const still = useMotionValue(0.4);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {rows.map((words, i) => (
        <KineticRow key={i} words={words} progress={reduced ? still : smooth} reverse={i % 2 === 1} outline={i % 2 === 1} />
      ))}
    </div>
  );
}

/** Moves its content a little against the scroll, for depth. Positive speed drifts up. */
export function Parallax({ children, speed = 80, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { y }}>
      {children}
    </m.div>
  );
}

/** Paths where the reader is doing a task (signing in, studying, admin): no cursor or progress bar there. */
const QUIET = ["/admin", "/login", "/dashboard", "/learn", "/account"];

/** The site-wide layer: the reading-progress bar and the cursor ring, on the public pages only. */
export function SiteMotion() {
  const pathname = usePathname();
  if (QUIET.some((p) => pathname.startsWith(p))) return null;
  return (
    <>
      <ScrollProgress />
      <CursorAura />
    </>
  );
}

/** The pointer's position across the window, from -0.5 to 0.5 on each axis, springy. Stays at 0 for touch. */
function usePointerOffset() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  useEffect(() => {
    if (reduced || !matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, mx, my]);
  return {
    x: useSpring(mx, { stiffness: 60, damping: 20 }),
    y: useSpring(my, { stiffness: 60, damping: 20 }),
  };
}

/** Shifts its content with the mouse, so layers at different depths float apart. Negative depth moves against it. */
export function MouseDepth({ children, depth = 20, className = "" }: { children: ReactNode; depth?: number; className?: string }) {
  const p = usePointerOffset();
  const x = useTransform(p.x, (v) => v * depth * 2);
  const y = useTransform(p.y, (v) => v * depth * 2);
  return (
    <m.div className={className} style={{ x, y }}>
      {children}
    </m.div>
  );
}

/** Soft glowing colour fields that breathe on their own and lean towards the mouse. Place inside a `relative isolate` box. */
export function Aurora({ tone = "light" }: { tone?: "light" | "dark" }) {
  const p = usePointerOffset();
  const ax = useTransform(p.x, (v) => v * 120);
  const ay = useTransform(p.y, (v) => v * 90);
  const bx = useTransform(p.x, (v) => v * -160);
  const by = useTransform(p.y, (v) => v * -110);
  const light = tone === "light";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <m.div
        className={`absolute -top-48 -left-40 size-[38rem] animate-breathe rounded-full blur-3xl ${light ? "bg-sun-400/30" : "bg-brand-600/40"}`}
        style={{ x: ax, y: ay }}
      />
      <m.div
        className={`absolute top-1/3 -right-48 size-[34rem] animate-breathe rounded-full blur-3xl [animation-delay:-2.5s] ${light ? "bg-flame-400/20" : "bg-flame-500/25"}`}
        style={{ x: bx, y: by }}
      />
      <m.div
        className={`absolute -bottom-40 left-1/3 size-[30rem] animate-breathe rounded-full blur-3xl [animation-delay:-4s] ${light ? "bg-brand-400/20" : "bg-sun-400/15"}`}
        style={{ x: by, y: ax }}
      />
      <div
        className={`absolute inset-0 bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_30%,black_20%,transparent_70%)] ${
          light
            ? "bg-[linear-gradient(rgb(18_20_46/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(18_20_46/0.05)_1px,transparent_1px)]"
            : "bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)]"
        }`}
      />
    </div>
  );
}

/** A huge outlined word behind a hero that slides sideways as the page scrolls. Decorative only. */
export function GhostWord({ word, className = "" }: { word: string; className?: string }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 900], ["0%", "-18%"]);
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 -z-10 overflow-hidden select-none ${className}`}>
      <m.p
        className="font-display text-[9rem] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_rgb(18_20_46/0.09)] sm:text-[16rem] lg:text-[22rem]"
        style={reduced ? undefined : { x }}
      >
        {word} {word}
      </m.p>
    </div>
  );
}

/** Starts inset with rounded corners and widens to the screen edges as it scrolls up. For a full-bleed photo. */
export function WidenOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.15"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 5% 0% 5% round 28px)", "inset(0% 0% 0% 0% round 0px)"]);
  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { clipPath }}>
      {children}
    </m.div>
  );
}
