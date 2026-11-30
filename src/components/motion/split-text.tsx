"use client";

import { m, useInView } from "motion/react";
import { Fragment, useRef } from "react";
import { ease } from "./reveal";

/** Headline words that rise out of a mask, one after another. */
export function SplitText({
  text,
  accent = [],
  accentClass = "text-flame-600",
  delay = 0,
}: {
  text: string;
  /** Words (punctuation ignored) to colour. */
  accent?: string[];
  accentClass?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  const words = text.split(" ");

  return (
    <span ref={ref}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* Padding keeps descenders from being clipped by the mask. */}
          <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
            <m.span
              data-reveal
              className={`inline-block ${accent.includes(word.replace(/[^\w-]/g, "")) ? accentClass : ""}`}
              initial={{ y: "115%" }}
              animate={seen ? { y: "0%" } : undefined}
              transition={{ duration: 1.1, delay: delay + i * 0.045, ease }}
            >
              {word}
            </m.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
