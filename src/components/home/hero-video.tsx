"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { documentary } from "@/content/media";
import { photos } from "@/content/photos";

const id = documentary.id;

/**
 * The academy documentary filling the hero behind the text: muted, looping, no player
 * controls. A photo covers it until the video has started, and a small button turns the
 * sound on and off. Browsers only allow autoplay without sound, so it always starts muted.
 */
export function HeroBackdrop() {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [scale, setScale] = useState(1);

  // YouTube picks the stream quality from the player's real size, so the player is laid
  // out at full HD and scaled to cover the hero (a little extra hides its title bar).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.max(el.clientWidth / 1920, el.clientHeight / 1080) * 1.12);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start the video only once the page itself has loaded, so it never slows the first paint.
  useEffect(() => {
    if (reduced) return;
    const start = () =>
      setSrc(
        `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&rel=0&playsinline=1&disablekb=1&iv_load_policy=3&modestbranding=1&vq=hd1080&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,
      );
    if (document.readyState === "complete") {
      const t = setTimeout(start, 400);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduced]);

  const send = (func: string, args: unknown[] = []) =>
    player.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");

  // If a browser refuses to play with sound and pauses instead, go back to muted playback.
  useEffect(() => {
    if (muted) return;
    const onMessage = (e: MessageEvent) => {
      if (!String(e.origin).includes("youtube")) return;
      try {
        const data = JSON.parse(e.data);
        if (data?.info?.playerState === 2) {
          send("mute");
          send("playVideo");
          setMuted(true);
        }
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [muted]);

  const toggleSound = () => {
    if (muted) {
      send("unMute");
      send("setVolume", [100]);
      send("playVideo");
    } else {
      send("mute");
    }
    setMuted(!muted);
  };

  return (
    <>
      <div ref={box} aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-navy-950">
        {src && (
          <iframe
            ref={player}
            src={src}
            title=""
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            width={1920}
            height={1080}
            className="pointer-events-none absolute top-1/2 left-1/2 max-w-none"
            style={{ width: 1920, height: 1080, transform: `translate(-50%, -50%) scale(${scale})` }}
            onLoad={() => {
              // Ask the player to report its state, so a refused unmute can be undone.
              player.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "hero" }), "*");
              setTimeout(() => setReady(true), 3500);
            }}
          />
        )}
        <Image
          src={photos.doubtSolving.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
          style={{ objectPosition: photos.doubtSolving.position }}
        />
        {/* Tint so the white text always reads, strongest behind the words. */}
        <div className="absolute inset-0 bg-navy-950/45" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950/85 via-navy-950/45 to-transparent" />
        {/* On phones the words sit at the bottom, so the tint is deepest there. */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-navy-950/90 via-navy-950/50 to-transparent sm:h-1/3 sm:from-navy-950/80 sm:via-transparent" />
      </div>

      {ready && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          // Top right on phones (the bottom has the action bar), bottom left on larger screens.
          className="absolute top-24 right-4 z-10 grid size-11 animate-enter cursor-pointer place-items-center rounded-full border border-white/25 bg-navy-950/40 sm:top-auto sm:right-auto sm:bottom-8 sm:left-8 sm:flex sm:size-auto sm:gap-2 sm:py-2.5 sm:pr-4 sm:pl-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink"
        >
          {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          <span className="sr-only sm:not-sr-only">{muted ? "Sound on" : "Sound off"}</span>
        </button>
      )}
    </>
  );
}
