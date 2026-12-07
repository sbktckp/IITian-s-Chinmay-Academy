"use client";

import { Play, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion/reveal";
import { documentary } from "@/content/media";
import { photos } from "@/content/photos";

const id = documentary.id;
// Muted, looping, no controls: a moving backdrop, not a player.
const backdrop = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&rel=0&playsinline=1&disablekb=1&iv_load_policy=3&modestbranding=1&vq=hd1080`;

/**
 * The academy documentary playing silently behind a photo that fades away once the
 * video has started, so visitors never see YouTube's loading screen. "Watch the film"
 * opens it with sound.
 */
export function HeroVideo() {
  const reduced = useReducedMotion();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  // Scale the full-HD player so it covers the frame at any size.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const fit = () => setScale(Math.max(el.clientWidth / 1920, el.clientHeight / 1080) * 1.15);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Wait until the page itself is ready, so the video never slows the first paint.
  useEffect(() => {
    if (reduced) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") {
      const t = setTimeout(start, 600);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduced]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div ref={frame} className="group relative aspect-video overflow-hidden rounded-[1.75rem] bg-navy-950 shadow-lift lg:aspect-[4/5]">
        {load && (
          <iframe
            src={backdrop}
            title=""
            aria-hidden
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            width={1920}
            height={1080}
            // YouTube picks the stream quality from the player's real size, so the player is
            // laid out at full HD and scaled down to cover the frame (a little extra hides its title bar).
            className="pointer-events-none absolute top-1/2 left-1/2 max-w-none origin-center"
            style={{ width: 1920, height: 1080, transform: `translate(-50%, -50%) scale(${scale})` }}
            onLoad={() => setTimeout(() => setReady(true), 3500)}
          />
        )}
        <Image
          src={photos.doubtSolving.src}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width:1024px) 42vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
          style={{ objectPosition: photos.doubtSolving.position }}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute right-5 bottom-5 flex cursor-pointer items-center gap-3 rounded-full bg-ivory/95 py-2 pr-5 pl-2 text-sm font-semibold text-ink shadow-lift backdrop-blur transition hover:scale-[1.03] sm:right-7 sm:bottom-7"
        >
          <span className="relative grid size-10 place-items-center rounded-full bg-flame-500 text-white">
            <span className="absolute inset-0 animate-ping rounded-full bg-flame-500/50" aria-hidden />
            <Play className="relative size-4 fill-current" aria-hidden />
          </span>
          Watch our film
        </button>
        <p className="hand pointer-events-none absolute top-5 right-6 -rotate-3 text-2xl text-white drop-shadow sm:text-3xl">a class apart</p>
        {/* Keeps YouTube's own overlay from catching the eye while it starts. */}
        <div className="pointer-events-none absolute inset-0 bg-navy-950/10" />
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={documentary.title}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <m.div
              className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-lift"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={documentary.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </m.div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close video"
            >
              <X className="size-5" aria-hidden />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
