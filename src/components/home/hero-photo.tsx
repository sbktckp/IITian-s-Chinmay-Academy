"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/photos";

/** The opening photograph widens to full size as it is scrolled into place. */
export function HeroPhoto() {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 0.12"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.84, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 18]);
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "0%"]);

  return (
    <div ref={frame} className="mx-auto mt-10 max-w-[96rem] px-2 sm:px-4">
      <m.figure style={{ scale, borderRadius: radius }} className="relative aspect-[4/3] overflow-hidden bg-cream sm:aspect-[16/9]">
        <m.div className="absolute inset-x-0 -top-[7%] -bottom-[1%]" style={{ y: imageY }}>
          <Image
            src={photos.doubtSolving.src}
            alt={photos.doubtSolving.alt}
            fill
            loading="eager"
            fetchPriority="high"
            quality={85}
            sizes="(min-width: 1536px) 1504px, 100vw"
            className="object-cover"
            style={{ objectPosition: photos.doubtSolving.position }}
          />
        </m.div>
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/75 to-transparent p-5 pt-20 sm:p-9 sm:pt-28">
          <span className="hand text-3xl text-white sm:text-5xl">{photos.doubtSolving.caption.toLowerCase()}</span>
        </figcaption>
      </m.figure>
    </div>
  );
}
