"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Gestures that browsers accept as permission to play sound. Scrolling is not one of them. */
const GESTURES = ["pointerdown", "keydown", "touchend"] as const;

/**
 * A 28-second loop from the academy documentary ("A Class Apart") filling the hero behind
 * the text. It is served from this site, so it starts at once: the first frame is in the
 * page HTML as a still, and the video plays over it as soon as a few frames have arrived.
 * Phones get a smaller portrait cut. Browsers only autoplay without sound, so it starts
 * muted and a button turns the sound on.
 *
 * With `soundOnFirstTap`, the visitor's first tap, click or key press anywhere on the page
 * turns the sound on by itself (browsers allow sound only after such a gesture). The sound
 * then follows the hero: it goes quiet when the hero scrolls out of view and comes back
 * when it returns, until the visitor uses the button, which always wins.
 *
 * Source files: public/media/hero (made with ffmpeg from the documentary's opening).
 */
export function HeroBackdrop({ soundOnFirstTap = false }: { soundOnFirstTap?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [muted, setMuted] = useState(true);
  const [canPlay, setCanPlay] = useState(false);
  /** "auto": sound was switched on by the first gesture and follows the hero's visibility. "manual": the visitor chose. */
  const control = useRef<"none" | "auto" | "manual">("none");
  const inView = useRef(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // Visitors who ask for reduced motion keep the still.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    // Some browsers (Low Power Mode on iPhone) block autoplay; then the still stays.
    v.play().catch(() => {});
    setCanPlay(true);
  }, []);

  useEffect(() => {
    const v = video.current;
    const el = box.current;
    if (!soundOnFirstTap || !v || !el || v.paused) return;

    const setSound = (on: boolean) => {
      v.muted = !on;
      if (on) {
        v.volume = 1;
        v.play().catch(() => {});
      }
      setMuted(!on);
    };

    const onGesture = (e: Event) => {
      remove();
      // A tap on the sound button is handled by the button itself.
      if (control.current !== "none" || button.current?.contains(e.target as Node)) return;
      control.current = "auto";
      if (inView.current) setSound(true);
    };
    const remove = () => GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true));
    GESTURES.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (control.current === "auto") setSound(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    observer.observe(el);

    return () => {
      remove();
      observer.disconnect();
    };
  }, [soundOnFirstTap, canPlay]);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    control.current = "manual";
    v.muted = !muted;
    if (muted) {
      v.volume = 1;
      v.play().catch(() => {});
    }
    setMuted(!muted);
  };

  return (
    <>
      <div ref={box} aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-navy-950">
        <picture>
          <source media="(max-width: 640px)" srcSet="/media/hero/poster-mobile.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element -- the exact first video frame, no resizing wanted */}
          <img src="/media/hero/poster-desktop.webp" alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        <video
          ref={video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disableRemotePlayback
          className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        >
          <source src="/media/hero/film-mobile.mp4" type="video/mp4" media="(max-width: 640px)" />
          <source src="/media/hero/film-desktop.mp4" type="video/mp4" />
        </video>
        {/* Tint so the white text always reads, strongest behind the words. */}
        <div className="absolute inset-0 bg-navy-950/45" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950/85 via-navy-950/45 to-transparent" />
        {/* On phones the words sit at the bottom, so the tint is deepest there. */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-navy-950/90 via-navy-950/50 to-transparent sm:h-1/3 sm:from-navy-950/80 sm:via-transparent" />
      </div>

      {canPlay && (
        <button
          ref={button}
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          // Top right on phones (the bottom has the action bar), bottom left on larger screens.
          className="absolute top-24 right-4 z-10 grid size-11 animate-enter cursor-pointer place-items-center rounded-full border border-white/25 bg-navy-950/40 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink sm:top-auto sm:right-auto sm:bottom-8 sm:left-8 sm:flex sm:size-auto sm:gap-2 sm:py-2.5 sm:pr-4 sm:pl-3"
        >
          {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          <span className="sr-only sm:not-sr-only">{muted ? "Sound on" : "Sound off"}</span>
        </button>
      )}
    </>
  );
}
