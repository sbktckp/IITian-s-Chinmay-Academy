"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

/** The StrateJEET promo reel: a portrait poster that plays with sound when tapped. Nothing downloads until then. */
export function ReelPlayer({ className = "" }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative mx-auto aspect-[9/16] w-full max-w-[19rem] overflow-hidden rounded-[2rem] bg-navy-950 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/15 ${className}`}>
      <video
        ref={video}
        src="/media/stratejeet/reel.mp4"
        poster="/media/stratejeet/reel-poster.webp"
        preload="none"
        playsInline
        controls={playing}
        controlsList="nodownload"
        onEnded={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      {!playing && (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            void video.current?.play();
          }}
          aria-label="Play the StrateJEET preview"
          className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/55 via-transparent to-transparent"
        >
          <Image src="/media/stratejeet/reel-poster.webp" alt="" fill sizes="304px" className="-z-10 object-cover" />
          <span className="grid size-20 place-items-center rounded-full bg-sun-400 text-ink shadow-lift transition duration-300 group-hover:scale-110">
            <Play className="size-8 translate-x-0.5 fill-current" aria-hidden />
          </span>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white">Watch the preview · 0:37</span>
        </button>
      )}
    </div>
  );
}
