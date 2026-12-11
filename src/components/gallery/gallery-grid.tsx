"use client";

import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion/reveal";
import type { Photo } from "@/content/photos";

export type GalleryItem = Photo & { kind: "Moments" | "Results" };

const filters = ["All", "Moments", "Results"] as const;

export function GalleryGrid({ images, showFilters = true, dense = false }: { images: GalleryItem[]; showFilters?: boolean; dense?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = images.filter((i) => filter === "All" || i.kind === filter);
  const total = shown.length;
  const move = (step: number) => setOpen((i) => (i === null ? i : (i + step + total) % total));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const control =
    "grid size-14 cursor-pointer place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ink";
  const current = open === null ? null : shown[open];

  return (
    <>
      {showFilters && (
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="relative cursor-pointer rounded-full border border-ink/20 px-6 py-2.5 text-sm font-semibold transition hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
          >
            {f}
          </button>
        ))}
      </div>
      )}

      <ul className={`${showFilters ? "mt-12" : ""} ${dense ? "columns-2 gap-4 sm:gap-6 lg:columns-4" : "columns-1 gap-6 sm:columns-2 lg:columns-3"}`}>
        <AnimatePresence mode="popLayout">
          {shown.map((img, i) => (
            <m.li
              key={img.src}
              data-reveal
              className={`break-inside-avoid ${dense ? "mb-5 sm:mb-6" : "mb-6"}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }}
            >
              <figure>
                <button type="button" data-cursor="View" onClick={() => setOpen(i)} className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-cream">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes={dense ? "(min-width:1024px) 320px, 50vw" : "(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"}
                    quality={85}
                    loading={i < 3 ? "eager" : "lazy"}
                    className="h-auto w-full transition duration-1000 ease-out-expo group-hover:scale-110"
                  />
                  <span className="absolute right-4 bottom-4 grid size-12 translate-y-3 place-items-center rounded-full bg-flame-500 text-white opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Plus className="size-5" aria-hidden />
                  </span>
                </button>
                <figcaption className={`hand mt-2 text-ink ${dense ? "text-xl leading-tight" : "text-2xl"}`}>{img.caption}</figcaption>
              </figure>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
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
                {open! + 1} / {total}
              </p>
              <button type="button" className={control} onClick={() => setOpen(null)} aria-label="Close">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <m.div
              key={current.src}
              className="relative min-h-0 flex-1"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease }}
            >
              {/* Never enlarged beyond its own size, so small posters stay crisp. */}
              <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-scale-down" />
            </m.div>
            <div className="flex items-center justify-between gap-4 text-white">
              <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous photo">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <p className="hand text-center text-2xl sm:text-3xl">{current.caption}</p>
              <button type="button" className={control} onClick={() => move(1)} aria-label="Next photo">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
