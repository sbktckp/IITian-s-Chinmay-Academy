"use client";

import { Trophy } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ease } from "@/components/motion/reveal";
import { badge, PosterViewer } from "@/components/sections/poster-viewer";
import { results } from "@/content/results";

/** The five strongest results: the first five in the list. */
const top = results.slice(0, 5);
/** Which result sits where, left to right, so the best one is in the middle. */
const seats = [3, 1, 0, 2, 4];
const fan = seats.map((i) => top[i]);

/** A hand of posters that fans open as it scrolls into view. Point at one to lift it, click to open it. */
export function HallOfFame() {
  const reduced = useReducedMotion();
  const [lifted, setLifted] = useState(2);
  const [viewer, setViewer] = useState<number | null>(null);
  const shown = fan[lifted];

  return (
    <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-navy-950 px-4 py-10 text-white sm:px-8 sm:py-14">
      <p className="flex items-center justify-center gap-2 text-sm font-bold tracking-[0.3em] text-sun-400 uppercase">
        <Trophy className="size-4" aria-hidden />
        Hall of fame
      </p>

      <m.ul
        className="relative mx-auto mt-10 aspect-[2/1] max-w-4xl sm:aspect-[5/2]"
        initial={reduced ? "open" : "stacked"}
        whileInView="open"
        viewport={{ once: true, margin: "-20% 0px" }}
      >
        {fan.map((r, i) => {
          const offset = i - 2;
          const up = lifted === i;
          return (
            <li key={r.src} className="absolute top-0 left-1/2 w-[32%] max-w-64 -translate-x-1/2" style={{ zIndex: up ? 10 : 5 - Math.abs(offset) }}>
              <m.button
                type="button"
                variants={{
                  stacked: { x: "0%", y: 40, rotate: 0, scale: 0.9 },
                  open: { x: `${offset * 52}%`, y: up ? -14 : Math.abs(offset) * Math.abs(offset) * 7, rotate: up ? 0 : offset * 6, scale: up ? 1.08 : 1 },
                }}
                animate={reduced ? "open" : undefined}
                transition={{ duration: 0.6, ease }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setLifted(i)}
                onFocus={() => setLifted(i)}
                onClick={() => {
                  setLifted(i);
                  setViewer(i);
                }}
                aria-label={`${r.name}: ${r.headline}. Open the poster`}
                className="block w-full cursor-zoom-in rounded-xl bg-white p-1.5 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] sm:p-2"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-navy-900">
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width:1024px) 260px, 32vw" quality={85} className="object-contain" />
                </span>
              </m.button>
            </li>
          );
        })}
      </m.ul>

      <div className="mt-10 text-center" aria-live="polite">
        <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${badge[shown.category]}`}>{shown.category}</span>
        <p className="mt-3 font-display text-3xl font-semibold text-sun-400 sm:text-4xl">{shown.headline}</p>
        <p className="mt-1 text-sm text-white/70">
          {shown.name} · {shown.detail}
        </p>
      </div>

      <PosterViewer items={fan} index={viewer} onIndex={setViewer} />
    </div>
  );
}
