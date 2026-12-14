"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { m } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ease } from "@/components/motion/reveal";
import type { Result, ResultCategory } from "@/content/results";

export const badge: Record<ResultCategory, string> = {
  JEE: "bg-brand-600 text-white",
  NEET: "bg-[#0f8a5f] text-white",
  Olympiad: "bg-sun-400 text-ink",
  Boards: "bg-[#6d3fc4] text-white",
  Admission: "bg-flame-500 text-white",
};

/** One poster full screen, with arrows to move through `items`. Closed while `index` is null. */
export function PosterViewer({ items, index, onIndex }: { items: Result[]; index: number | null; onIndex: (i: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const total = items.length;
  const current = index === null ? null : items[index];
  const move = (n: number) => {
    if (index !== null) onIndex((index + n + total) % total);
  };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
  }, [index]);

  const control = "grid size-12 cursor-pointer place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ink";

  return (
    <dialog
      ref={dialog}
      aria-label="Result poster"
      onClose={() => onIndex(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950 p-4 sm:p-8"
    >
      {current && (
        <div className="flex h-full flex-col gap-5">
          <div className="flex items-center justify-between text-white">
            <p className="text-sm font-bold tabular-nums">
              {index! + 1} / {total}
            </p>
            <button type="button" className={control} onClick={() => onIndex(null)} aria-label="Close">
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <m.div key={current.src} className="relative min-h-0 flex-1" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease }}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-scale-down" />
          </m.div>
          <div className="flex items-center justify-between gap-4 text-white">
            <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous result">
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <p className="text-center">
              <span className="block font-semibold">{current.name}</span>
              <span className="font-display text-xl font-bold text-sun-400">{current.headline}</span>
            </p>
            <button type="button" className={control} onClick={() => move(1)} aria-label="Next result">
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
