"use client";

import { m, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef } from "react";

/** A band of words that drifts on its own and speeds up with the reader's scrolling. */
export function VelocityMarquee({ words, reverse = false, className = "" }: { words: string[]; reverse?: boolean; className?: string }) {
  const x = useMotionValue(0);
  const direction = useRef(reverse ? -1 : 1);
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  // Two identical halves: wrapping between 0% and -50% loops seamlessly.
  const shift = useTransform(x, (v) => `${(((v % 50) + 50) % 50) - 50}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || !visible) return;
    const v = velocity.get();
    if (v !== 0) direction.current = (v > 0 ? 1 : -1) * (reverse ? -1 : 1);
    const boost = 1 + Math.min(Math.abs(v) / 250, 6);
    x.set(x.get() - direction.current * 1.4 * boost * (Math.min(delta, 50) / 1000));
  });

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...words, ...words].map((word, i) => (
        <li key={i} aria-hidden={i >= words.length || undefined} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {word}
          <span aria-hidden className="size-3 rounded-full bg-flame-500" />
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <m.div className="flex w-max" style={{ x: shift }}>
        {row(false)}
        {row(true)}
      </m.div>
    </div>
  );
}
