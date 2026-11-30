"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import people from "@/content/people.json";

/** Every teacher is visible at once; only the longer description is opened on request. */
export function FacultyGrid() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="grid grid-cols-2 items-start gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
      {people.teachers.map((t, i) => {
        const expanded = open === t.name;
        const id = `teacher-bio-${i}`;
        return (
          <Reveal as="li" key={t.name} delay={i * 0.06} y={24}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-white">
              {/* Several source photos are small, so cards stay modest in size. */}
              <Image src={t.img} alt={t.name} fill sizes="(min-width:1024px) 240px, (min-width:768px) 33vw, 50vw" className="object-cover object-top" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">{t.name}</h3>
            <p className="mt-2 text-[11px] leading-5 font-bold tracking-[0.14em] text-flame-600 uppercase">{t.subject.replaceAll(",", " ·")}</p>
            <p id={id} className={`mt-3 text-sm leading-6 text-muted ${expanded ? "" : "line-clamp-3"}`}>
              {t.desc}
            </p>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={id}
              onClick={() => setOpen(expanded ? null : t.name)}
              className="mt-2 min-h-11 cursor-pointer text-sm font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              {expanded ? "Show less" : "Read more"}
              <span className="sr-only"> about {t.name}</span>
            </button>
          </Reveal>
        );
      })}
    </ul>
  );
}
