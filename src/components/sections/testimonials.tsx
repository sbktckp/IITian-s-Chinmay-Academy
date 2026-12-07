"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { m } from "motion/react";
import { useState } from "react";
import { ease } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section";
import testimonials from "@/content/testimonials.json";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const move = (step: number) => setIndex((i) => (i + step + total) % total);
  const control =
    "grid size-14 cursor-pointer place-items-center rounded-full border border-ink/25 transition duration-300 hover:border-ink hover:bg-ink hover:text-ivory";

  return (
    <section className="section bg-paper" aria-label="Testimonials">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Testimonials" title="In their own words" />
        <div className="mt-16 grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <ul className="order-2 flex gap-2 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {testimonials.map((t, i) => (
              <li key={t.name} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                  className="group flex cursor-pointer items-center gap-3 rounded-full border border-line px-4 py-2 text-left text-sm font-semibold whitespace-nowrap text-muted transition aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory lg:w-full lg:rounded-none lg:border-0 lg:px-0 lg:py-2.5 lg:hover:text-ink lg:aria-pressed:bg-transparent lg:aria-pressed:text-ink"
                >
                  <span aria-hidden className="hidden h-px w-4 bg-ink/25 transition-all duration-500 group-aria-pressed:w-10 group-aria-pressed:bg-flame-500 lg:block" />
                  {t.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="order-1 lg:order-2">
            <span aria-hidden className="block h-16 font-display text-[10rem] leading-none text-flame-500">
              “
            </span>
            {/* All quotes share one cell, so the layout never jumps between them. */}
            <div className="grid">
              {testimonials.map((t, i) => (
                <m.figure
                  key={t.name}
                  className={`col-start-1 row-start-1 ${i === index ? "" : "invisible"}`}
                  aria-hidden={i !== index}
                  initial={false}
                  animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 24 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <blockquote
                    className={`font-display font-medium tracking-tight whitespace-pre-line text-ink ${
                      t.text.length > 450 ? "text-xl leading-9" : "text-2xl leading-[1.45] sm:text-[2.1rem]"
                    }`}
                  >
                    {t.text}
                  </blockquote>
                  <figcaption className="hand mt-8 text-4xl text-brand-700">- {t.name}</figcaption>
                </m.figure>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-3">
              <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous testimonial">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" className={control} onClick={() => move(1)} aria-label="Next testimonial">
                <ArrowRight className="size-5" aria-hidden />
              </button>
              <p className="ml-3 text-sm font-bold text-muted tabular-nums" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {total}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
