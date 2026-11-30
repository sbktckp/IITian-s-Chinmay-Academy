"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { photos } from "@/content/photos";

const reel = [
  { photo: photos.doubtSolving, shape: "aspect-[16/10]" },
  { photo: photos.classroom, shape: "aspect-square" },
  { photo: photos.outdoor, shape: "aspect-[16/10]" },
  { photo: photos.personal, shape: "aspect-[5/6]" },
  { photo: photos.celebration, shape: "aspect-[16/10]" },
  { photo: photos.proudMoment, shape: "aspect-[4/3]" },
];

/** A photo strip the visitor drives: swipe, trackpad, keyboard or the arrow buttons. */
export function LifeReel() {
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const readPosition = () => {
    const el = strip.current;
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const move = (direction: 1 | -1) => {
    const el = strip.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  };
  const control =
    "grid size-12 cursor-pointer place-items-center rounded-full border border-ink/25 transition hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="section">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Gallery</p>
          <h2 className="mt-5 text-[2.6rem] leading-none font-semibold sm:text-6xl">Life at the academy</h2>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className={control} onClick={() => move(-1)} disabled={edge.start} aria-label="Previous photos">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={control} onClick={() => move(1)} disabled={edge.end} aria-label="Next photos">
            <ArrowRight className="size-5" aria-hidden />
          </button>
          <Link href="/gallery" className="btn-outline ml-2">
            Open the gallery
          </Link>
        </div>
      </div>
      <ul
        ref={strip}
        onScroll={readPosition}
        tabIndex={0}
        aria-label="Photographs from the academy"
        className="mt-10 flex snap-x snap-mandatory scroll-px-5 items-start gap-5 overflow-x-auto px-5 pb-4 sm:scroll-px-10 sm:px-10"
      >
        {reel.map(({ photo, shape }) => (
          <li key={photo.src} className="shrink-0 snap-start">
            <figure>
              <div className={`relative h-[17rem] max-w-[82vw] overflow-hidden rounded-xl bg-cream sm:h-[24rem] ${shape}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:640px) 620px, 82vw" quality={85} className="object-cover" style={{ objectPosition: photo.position }} />
              </div>
              <figcaption className="hand mt-2 text-2xl text-ink sm:text-3xl">{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
