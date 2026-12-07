"use client";

import { m, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { ease } from "./reveal";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <m.span data-reveal style={{ opacity }}>
      {word}{" "}
    </m.span>
  );
}

/** A statement that inks itself in, word by word, as the reader scrolls. */
export function ScrollStatement({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

/** Hand-drawn stroke, like a teacher's pen, drawn when it comes into view. */
export function Scribble({
  shape = "underline",
  className = "",
  delay = 0.4,
}: {
  shape?: "underline" | "circle" | "arrow";
  className?: string;
  delay?: number;
}) {
  const paths = {
    underline: { box: "0 0 300 24", d: ["M4 17C62 9 150 4 296 8", "M38 21C108 15 186 13 262 16"] },
    circle: { box: "0 0 220 90", d: ["M150 10C80 -2 10 16 8 46C6 76 74 86 128 82C186 78 216 62 212 40C208 18 160 6 104 10"] },
    arrow: { box: "0 0 120 80", d: ["M6 8C58 6 96 28 100 66", "M82 52L100 68L112 46"] },
  }[shape];

  return (
    <svg viewBox={paths.box} preserveAspectRatio="none" fill="none" aria-hidden className={`pointer-events-none overflow-visible ${className}`}>
      {paths.d.map((d, i) => (
        <m.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: delay + i * 0.45, ease }}
        />
      ))}
    </svg>
  );
}

/** Counts up to a number when it comes into view. The final value is in the HTML. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduced) return;
    // Anything that is not a plain positive number is shown as written, never as 0 or NaN.
    if (!/^\d+(\.\d+)?$/.test(value)) return;
    const decimals = value.split(".")[1]?.length ?? 0;
    const target = Number(value);
    if (!Number.isFinite(target) || target <= 0) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1800, 1);
      el.textContent = (target * (1 - Math.pow(1 - t, 4))).toFixed(decimals);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
