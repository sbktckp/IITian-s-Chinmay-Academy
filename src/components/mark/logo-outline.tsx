"use client";

import { m } from "motion/react";
import { ease } from "@/components/motion/reveal";
import anatomy from "@/content/logo-anatomy.json";

/** The tree as a single line drawing, for quiet background decoration. */
export function LogoOutline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="200 55 630 670" fill="none" aria-hidden className={`pointer-events-none ${className}`}>
      {anatomy.parts.map((part, i) => (
        <m.path
          key={part.id}
          d={part.d}
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.1 + i * 0.07, ease }}
        />
      ))}
    </svg>
  );
}
