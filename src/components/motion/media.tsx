"use client";

import { m, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import type { Photo } from "@/content/photos";
import { ease } from "./reveal";

/**
 * A photograph that is uncovered as it enters the screen, then drifts slightly
 * slower than the page. Give the wrapper a size through `className`.
 */
export function PhotoFrame({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  drift = 6,
  delay = 0,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  drift?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : [`-${drift}%`, `${drift}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl bg-cream ${className}`}>
      <m.div
        data-reveal
        className="absolute inset-0 overflow-hidden"
        initial={priority ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={seen || priority ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.3, delay, ease }}
      >
        {/* Slightly oversized so the drift never shows an edge. */}
        <m.div className="absolute inset-x-0" style={{ y, top: `-${drift + 1}%`, bottom: `-${drift + 1}%` }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            quality={85}
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </m.div>
      </m.div>
    </div>
  );
}
