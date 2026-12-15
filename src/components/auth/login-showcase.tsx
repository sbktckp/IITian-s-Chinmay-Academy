"use client";

import { m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ease } from "@/components/motion/reveal";
import { results } from "@/content/results";

/** The strongest results: the first few in the list. */
const deck = results.slice(0, 5);

/** A stack of real result posters beside the sign-in form. The top one moves to the back on its own, or on a click. */
export function LoginShowcase() {
  const reduced = useReducedMotion();
  const [top, setTop] = useState(0);
  const [held, setHeld] = useState(false);
  const next = () => setTop((t) => (t + 1) % deck.length);
  const current = deck[top];

  useEffect(() => {
    if (reduced || held) return;
    const id = setInterval(() => setTop((t) => (t + 1) % deck.length), 3500);
    return () => clearInterval(id);
  }, [reduced, held]);

  return (
    <div className="relative flex min-h-[38rem] flex-col items-center justify-between overflow-hidden rounded-[2rem] bg-navy-950 px-8 py-10 text-white">
      {/* Two soft lamps of colour behind the cards. */}
      <span aria-hidden className="absolute -top-24 -left-24 size-80 rounded-full bg-brand-600/40 blur-3xl" />
      <span aria-hidden className="absolute -right-24 -bottom-24 size-80 rounded-full bg-flame-500/30 blur-3xl" />

      <p className="relative text-center font-display text-4xl leading-tight font-semibold">
        Your name could be <span className="hand text-5xl text-sun-400">next.</span>
      </p>

      <button
        type="button"
        onClick={next}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        aria-label="Show the next student result"
        className="relative my-5 aspect-[4/5] w-60 cursor-pointer"
      >
        {deck.map((r, i) => {
          // 0 is the card on top; each one behind sits lower and more tilted.
          const depth = (i - top + deck.length) % deck.length;
          return (
            <m.span
              key={r.src}
              className="absolute inset-0 rounded-xl bg-white p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)]"
              style={{ zIndex: deck.length - depth }}
              initial={false}
              animate={{ rotate: depth === 0 ? -2 : depth * (depth % 2 ? 5 : -5), y: depth * 8, scale: 1 - depth * 0.04 }}
              transition={{ duration: reduced ? 0 : 0.6, ease }}
            >
              <span className="relative block h-full overflow-hidden rounded-lg bg-navy-900">
                <Image src={r.src} alt={r.alt} fill sizes="240px" quality={85} className="object-contain" />
              </span>
            </m.span>
          );
        })}
      </button>

      <div className="relative text-center">
        <p className="font-display text-3xl font-semibold text-sun-400">{current.headline}</p>
        <p className="mt-1 text-sm text-white/70">
          {current.name} · {current.detail}
        </p>
        <div className="mt-4 flex justify-center gap-2" aria-hidden>
          {deck.map((r, i) => (
            <span key={r.src} className={`h-1.5 rounded-full transition-all duration-500 ${i === top ? "w-8 bg-sun-400" : "w-1.5 bg-white/30"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
