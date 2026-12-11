"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

/** Shows a still and loads the YouTube player only after a click, keeping pages fast. */
export function YouTube({
  id,
  title,
  className = "",
  large = false,
  poster,
}: {
  id: string;
  title: string;
  className?: string;
  large?: boolean;
  /** One of our own photographs to use instead of the YouTube thumbnail. */
  poster?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const still = "object-cover transition duration-1000 ease-out-expo group-hover:scale-105";

  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl bg-navy-950 ${className}`}>
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" data-cursor="Play" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full cursor-pointer">
          {poster ? (
            <Image src={poster} alt="" fill sizes="(min-width:1344px) 1264px, 100vw" quality={85} className={still} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className={`size-full ${still}`} />
          )}
          <span className="absolute inset-0 bg-navy-950/25 transition duration-500 group-hover:bg-navy-950/10" />
          <span
            className={`absolute top-1/2 left-1/2 grid -translate-1/2 place-items-center rounded-full bg-ivory text-ink transition duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-flame-500 group-hover:text-white ${
              large ? "size-20 sm:size-32" : "size-16"
            }`}
          >
            <Play className={`ml-1 fill-current ${large ? "size-7 sm:size-9" : "size-5"}`} aria-hidden />
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
