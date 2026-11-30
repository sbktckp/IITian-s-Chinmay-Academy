"use client";

import { useState } from "react";
import { YouTube } from "@/components/ui/youtube";
import { lessonsLibrary } from "@/content/media";

const subjects = ["All", ...new Set(lessonsLibrary.map((v) => v.subject))];

export function VideoLibrary() {
  const [subject, setSubject] = useState("All");
  const shown = lessonsLibrary.filter((v) => subject === "All" || v.subject === subject);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by subject">
        {subjects.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={subject === s}
            onClick={() => setSubject(s)}
            className="cursor-pointer rounded-full border border-ink/20 px-6 py-2.5 text-sm font-semibold transition hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
          >
            {s}
          </button>
        ))}
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2">
        {shown.map((v) => (
          <li key={v.id} className="reveal">
            <YouTube id={v.id} title={v.title} />
            <div className="pt-5">
              <p className="text-[11px] font-bold tracking-[0.2em] text-flame-600 uppercase">{v.subject}</p>
              <h2 className="mt-2 text-2xl font-semibold">{v.title}</h2>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
