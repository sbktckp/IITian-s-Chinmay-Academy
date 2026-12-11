"use client";

import { ArrowLeft, ArrowRight, Expand, Pause, Play, X } from "lucide-react";
import { AnimatePresence, m, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ease } from "@/components/motion/reveal";
import { results, type Result, type ResultCategory } from "@/content/results";

type Filter = "All" | ResultCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "All", label: "All results" },
  { id: "JEE", label: "JEE" },
  { id: "NEET", label: "NEET" },
  { id: "Olympiad", label: "Olympiads" },
  { id: "Admission", label: "Admissions" },
];

const badge: Record<ResultCategory, string> = {
  JEE: "bg-brand-600 text-white",
  NEET: "bg-[#0f8a5f] text-white",
  Olympiad: "bg-sun-400 text-ink",
  Admission: "bg-flame-500 text-white",
};

const SECONDS = 5;
const pad = (n: number) => String(n).padStart(2, "0");

/** A little burst of paper confetti from where the visitor tapped. Skipped for reduced motion. */
function confetti(x: number, y: number) {
  const colors = ["#ec5a0b", "#f4b52e", "#2745d4", "#ffffff", "#0f8a5f"];
  for (let i = 0; i < 22; i++) {
    const piece = document.createElement("span");
    const size = 6 + Math.random() * 6;
    Object.assign(piece.style, {
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size * (Math.random() > 0.5 ? 1 : 0.45)}px`,
      background: colors[i % colors.length],
      borderRadius: Math.random() > 0.6 ? "999px" : "2px",
      pointerEvents: "none",
      zIndex: "60",
    });
    document.body.appendChild(piece);
    const angle = Math.random() * Math.PI * 2;
    const reach = 70 + Math.random() * 110;
    piece
      .animate(
        [
          { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${Math.cos(angle) * reach}px), calc(-50% + ${Math.sin(angle) * reach + 60}px)) rotate(${Math.random() * 720 - 360}deg)`,
            opacity: 0,
          },
        ],
        { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" },
      )
      .finished.finally(() => piece.remove());
  }
}

/** A poster card that tilts towards the cursor, with a soft glare following it. */
function Card({ result, active, index, onPick }: { result: Result; active: boolean; index: number; onPick: (at: { x: number; y: number }) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const move = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateY(-6px)`;
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <m.li
      className="mb-5 break-inside-avoid sm:mb-6"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04, ease }}
    >
      <button
        ref={ref}
        type="button"
        onPointerMove={move}
        onPointerLeave={leave}
        onClick={(e) => {
          // A key press has no pointer position: burst from the middle of the card.
          const r = e.currentTarget.getBoundingClientRect();
          onPick(e.detail === 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: e.clientX, y: e.clientY });
        }}
        aria-pressed={active}
        aria-label={`${result.name}: ${result.headline}. ${result.detail}`}
        className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-cream text-left shadow-card ring-offset-4 ring-offset-paper transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:shadow-lift ${
          active ? "ring-4 ring-sun-400" : ""
        }`}
      >
        <Image src={result.src} alt={result.alt} width={result.width} height={result.height} sizes="(min-width:1280px) 260px, (min-width:640px) 30vw, 50vw" quality={85} className="h-auto w-full" />
        {/* Glare that follows the cursor. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.35), transparent 45%)" }}
        />
        <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase shadow-card ${badge[result.category]}`}>
          {result.category}
        </span>
        {active && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-sun-400 uppercase backdrop-blur">
            <span className="size-1.5 animate-pulse rounded-full bg-sun-400" aria-hidden />
            Showing
          </span>
        )}
        {/* Name and score rise in on hover. */}
        <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-ink/90 via-ink/60 to-transparent px-4 pt-10 pb-3 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <span className="block text-sm font-semibold">{result.name}</span>
          <span className="block font-display text-lg leading-tight font-bold text-sun-400">{result.headline}</span>
        </span>
      </button>
    </m.li>
  );
}

export function ResultsWall() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const spotlight = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const inView = useInView(spotlight, { margin: "-15% 0px -15% 0px" });

  const shown = results.filter((r) => filter === "All" || r.category === filter);
  const total = shown.length;
  const spot = shown[active] ?? shown[0];
  const running = !reduced && !paused && !hovering && inView && viewer === null;
  const step = (n: number) => setActive((i) => (i + n + total) % total);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (viewer !== null && !el.open) el.showModal();
    if (viewer === null && el.open) el.close();
  }, [viewer]);

  const choose = (f: Filter) => {
    setFilter(f);
    setActive(0);
  };

  const pick = (i: number, at: { x: number; y: number }) => {
    if (!reduced) confetti(at.x, at.y);
    // Large screens: the spotlight sits beside the grid. Phones: open the poster full size.
    if (matchMedia("(min-width: 1024px)").matches) setActive(i);
    else setViewer(i);
  };

  const current = viewer === null ? null : shown[viewer];
  const control = "grid size-12 cursor-pointer place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ink";

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        {/* Spotlight */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            ref={spotlight}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="overflow-hidden rounded-[2rem] bg-navy-950 text-white shadow-[0_40px_80px_-40px_rgb(8_10_34/0.8)]"
          >
            <button
              type="button"
              onClick={() => setViewer(active)}
              className="group relative block aspect-[4/5] max-h-[62vh] w-full cursor-zoom-in overflow-hidden"
              aria-label={`Open ${spot.name}'s poster full size`}
            >
              <AnimatePresence initial={false}>
                <m.div
                  key={spot.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  // The old poster stays underneath until the new one has faded in over it.
                  exit={{ opacity: 0, transition: { delay: 0.7, duration: 0.3 } }}
                  transition={{ duration: 0.7, ease }}
                >
                  {/* The same poster, blurred, fills the frame behind it whatever its shape. */}
                  <Image src={spot.src} alt="" fill sizes="40vw" quality={40} className="scale-125 object-cover opacity-45 blur-2xl" />
                  <Image src={spot.src} alt={spot.alt} fill sizes="(min-width:1024px) 40vw, 100vw" quality={85} className="object-contain p-4 drop-shadow-[0_20px_40px_rgb(0_0_0/0.5)] sm:p-6" />
                </m.div>
              </AnimatePresence>
              <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                <Expand className="size-4" aria-hidden />
              </span>
            </button>

            <div className="border-t border-white/10 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={spot.src}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease }}
                    aria-live="polite"
                  >
                    <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${badge[spot.category]}`}>{spot.category}</span>
                    <p className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{spot.name}</p>
                    <p className="font-display text-xl font-bold text-sun-400 sm:text-2xl">{spot.headline}</p>
                    <p className="mt-1 text-sm text-white/60">{spot.detail}</p>
                  </m.div>
                </AnimatePresence>
                <p className="shrink-0 font-display text-sm font-semibold text-white/50 tabular-nums">
                  <span className="text-white">{pad(active + 1)}</span> / {pad(total)}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button type="button" onClick={() => step(-1)} className={control} aria-label="Previous result">
                  <ArrowLeft className="size-4" aria-hidden />
                </button>
                <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/15" aria-hidden>
                  {!reduced && (
                    <span
                      key={`${filter}-${active}`}
                      className="absolute inset-0 origin-left rounded-full bg-sun-400"
                      style={{ animation: `progress ${SECONDS}s linear forwards`, animationPlayState: running ? "running" : "paused" }}
                      onAnimationEnd={() => step(1)}
                    />
                  )}
                </div>
                {!reduced && (
                  <button type="button" onClick={() => setPaused((p) => !p)} className={control} aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}>
                    {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
                  </button>
                )}
                <button type="button" onClick={() => step(1)} className={control} aria-label="Next result">
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and the wall */}
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Show results for">
            {filters.map((f) => {
              const count = f.id === "All" ? results.length : results.filter((r) => r.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => choose(f.id)}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 py-2 pr-2 pl-4 text-sm font-semibold transition hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
                >
                  {f.label}
                  <span className="grid min-w-6 place-items-center rounded-full bg-ink/8 px-1.5 py-0.5 text-xs tabular-nums group-aria-pressed:bg-sun-400 group-aria-pressed:text-ink">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-muted">
            <span className="hidden lg:inline">Click a poster to put it in the spotlight.</span>
            <span className="lg:hidden">Tap a poster to see it full size.</span>
          </p>

          <ul className="mt-6 columns-2 gap-4 sm:gap-6 xl:columns-3">
            <AnimatePresence mode="popLayout">
              {shown.map((r, i) => (
                <Card key={`${filter}-${r.src}`} result={r} index={i} active={i === active} onPick={(at) => pick(i, at)} />
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Result poster"
        onClose={() => setViewer(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setViewer((v) => (v === null ? v : (v + 1) % total));
          if (e.key === "ArrowLeft") setViewer((v) => (v === null ? v : (v - 1 + total) % total));
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950 p-4 sm:p-8"
      >
        {current && (
          <div className="flex h-full flex-col gap-5">
            <div className="flex items-center justify-between text-white">
              <p className="text-sm font-bold tabular-nums">
                {viewer! + 1} / {total}
              </p>
              <button type="button" className={control} onClick={() => setViewer(null)} aria-label="Close">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <m.div
              key={current.src}
              className="relative min-h-0 flex-1"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease }}
            >
              <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-scale-down" />
            </m.div>
            <div className="flex items-center justify-between gap-4 text-white">
              <button type="button" className={control} onClick={() => setViewer((v) => ((v ?? 0) - 1 + total) % total)} aria-label="Previous result">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <p className="text-center">
                <span className="block font-semibold">{current.name}</span>
                <span className="font-display text-xl font-bold text-sun-400">{current.headline}</span>
              </p>
              <button type="button" className={control} onClick={() => setViewer((v) => ((v ?? 0) + 1) % total)} aria-label="Next result">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
