"use client";

import { ArrowLeft, ArrowRight, Expand, RotateCcw, Shrink, SquareDashed } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { anchor, LogoStage, toGraph } from "@/components/mark/logo-stage";
import { ease } from "@/components/motion/reveal";
import { chapters, type ChapterId } from "@/content/mark";

/** The reader takes the logo apart, piece by piece, at their own pace. */
export function LogoAnatomy() {
  const [index, setIndex] = useState(0);
  const [apart, setApart] = useState(false);
  const [construction, setConstruction] = useState(false);
  const [drawing, setDrawing] = useState(0);
  const chapter = chapters[index];
  const point = anchor(chapter.id);
  const [x, y] = toGraph(point.x, point.y);

  const select = (next: number) => setIndex((next + chapters.length) % chapters.length);
  const pick = (id: ChapterId) => select(chapters.findIndex((c) => c.id === id));

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + chapters.length) % chapters.length;
    setIndex(next);
    document.getElementById(`mark-tab-${chapters[next].id}`)?.focus();
  }

  const toggle =
    "flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-ink/20 px-3.5 text-[13px] font-semibold transition hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory";
  const arrow =
    "grid size-12 cursor-pointer place-items-center rounded-full border border-ink/25 transition hover:border-ink hover:bg-ink hover:text-ivory";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0">
      <div role="tablist" aria-label="Parts of the logo" onKeyDown={onKey} className="flex flex-wrap gap-1.5 lg:col-start-2 lg:row-start-1">
        {chapters.map((c, i) => (
          <button
            key={c.id}
            id={`mark-tab-${c.id}`}
            type="button"
            role="tab"
            aria-selected={index === i}
            aria-controls={`mark-panel-${c.id}`}
            tabIndex={index === i ? 0 : -1}
            onClick={() => select(i)}
            className="relative min-h-11 cursor-pointer rounded-full border border-line bg-white px-3.5 text-[13px] font-semibold text-muted transition hover:border-ink hover:text-ink aria-selected:border-flame-600 aria-selected:text-ink"
          >
            {index === i && <m.span data-reveal className="absolute inset-0 rounded-full bg-flame-500/12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />}
            <span className="relative">{c.tab}</span>
          </button>
        ))}
      </div>

      <figure className="mx-auto lg:col-start-1 lg:row-span-2 lg:row-start-1 w-full max-w-[38rem] lg:max-w-[min(38rem,calc((100vh-12rem)*0.9))] lg:min-w-[24rem]">
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
          <LogoStage key={drawing} chapter={chapter.id} apart={apart} construction={construction} onPick={pick} />
        </div>
        <figcaption className="mt-4 flex flex-wrap justify-center gap-1.5">
          <button type="button" className={toggle} aria-pressed={apart} onClick={() => setApart((v) => !v)}>
            {apart ? <Shrink className="size-4" aria-hidden /> : <Expand className="size-4" aria-hidden />}
            {apart ? "Put together" : "Take it apart"}
          </button>
          <button type="button" className={toggle} aria-pressed={construction} onClick={() => setConstruction((v) => !v)}>
            <SquareDashed className="size-4" aria-hidden />
            Construction
          </button>
          <button
            type="button"
            className={toggle}
            onClick={() => {
              setApart(false);
              setDrawing((n) => n + 1);
            }}
          >
            <RotateCcw className="size-4" aria-hidden />
            Replay
          </button>
        </figcaption>
      </figure>

      <div className="lg:col-start-2 lg:row-start-2">
        {/* Panels share one cell so the section never changes height between chapters. */}
        <div className="grid lg:mt-10">
          {chapters.map((c, i) => (
            <div
              key={c.id}
              id={`mark-panel-${c.id}`}
              role="tabpanel"
              aria-labelledby={`mark-tab-${c.id}`}
              inert={index !== i}
              className={`col-start-1 row-start-1 ${index === i ? "" : "invisible"}`}
            >
              <AnimatePresence initial={false}>
                {index === i && (
                  <m.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
                    <p className="font-display text-sm font-bold tracking-[0.2em] text-flame-600 uppercase">
                      {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-3xl leading-tight font-semibold sm:text-5xl">{c.title}</h3>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{c.text}</p>
                    <blockquote className="mt-8 border-l-2 border-flame-500 pl-5">
                      <p className="hand text-3xl text-brand-700">“{c.quote}”</p>
                      <footer className="mt-1 text-[11px] font-bold tracking-[0.2em] text-muted uppercase">In our words</footer>
                    </blockquote>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
          <button type="button" className={arrow} onClick={() => select(index - 1)} aria-label="Previous part">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={arrow} onClick={() => select(index + 1)} aria-label="Next part">
            <ArrowRight className="size-5" aria-hidden />
          </button>
          <p className="ml-auto text-right text-sm text-muted tabular-nums" aria-live="polite">
            {chapter.id === "whole" || chapter.id === "name" ? "Origin (0, 0): the foot of the tree" : `Centre of this part: (${x}, ${y})`}
          </p>
        </div>
      </div>
    </div>
  );
}
