"use client";

import { Download, Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Chapter } from "@/content/course-extras";

const PLAYER = "https://player.mediadelivery.net";
/** Watching this much of the video counts as finishing the course. */
const DONE_AT = 0.9;

type Props = {
  src: string;
  title: string;
  chapters: Chapter[];
  download?: { title: string; href: string };
  /** Remembers on this device that the course was finished. */
  storageKey: string;
  overlay?: React.ReactNode;
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A Bunny video split into clickable parts, controlled through the player.js protocol. */
export function ChapteredPlayer({ src, title, chapters, download, storageKey, overlay }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [seconds, setSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [done, setDone] = useState(false);

  const send = (method: string, value?: unknown) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ context: "player.js", version: "0.0.11", method, value }), PLAYER);

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey)) setDone(true);
    } catch {
      // Private browsing: the download simply unlocks again after watching.
    }

    const finish = () => {
      setDone(true);
      try {
        localStorage.setItem(storageKey, "1");
      } catch {}
    };
    const subscribe = () => {
      send("addEventListener", "timeupdate");
      send("addEventListener", "ended");
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PLAYER || e.source !== frame.current?.contentWindow) return;
      let data: { event?: string; value?: { seconds?: number; duration?: number } };
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data.event === "ready") subscribe();
      if (data.event === "ended") finish();
      if (data.event === "timeupdate" && data.value?.duration) {
        const { seconds = 0, duration } = data.value;
        setSeconds(seconds);
        setDuration(duration);
        if (seconds / duration >= DONE_AT) finish();
      }
    };
    window.addEventListener("message", onMessage);
    // In case the player was ready before this page started listening.
    subscribe();
    return () => window.removeEventListener("message", onMessage);
  }, [storageKey]);

  const current = chapters.findLastIndex((c) => seconds >= c.start);
  const jump = (start: number) => {
    send("setCurrentTime", start);
    send("play");
    setSeconds(start);
  };
  // Before the player reports the real length, the last part is drawn as long as the average one.
  const total = duration || (chapters.at(-1)!.start * chapters.length) / Math.max(chapters.length - 1, 1) || 1;

  return (
    <>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        <iframe
          ref={frame}
          src={src}
          title={title}
          onLoad={() => {
            send("addEventListener", "timeupdate");
            send("addEventListener", "ended");
          }}
          className="absolute inset-0 size-full"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
        {overlay}
      </div>

      {/* Segmented progress, one segment per part. The buttons below do the same for keyboards. */}
      <div className="mt-3 flex gap-1" aria-hidden>
        {chapters.map((c, i) => {
          const length = (chapters[i + 1]?.start ?? total) - c.start;
          const filled = Math.min(Math.max((seconds - c.start) / length, 0), 1);
          return (
            <button key={c.start} type="button" tabIndex={-1} title={c.title} onClick={() => jump(c.start)} className="py-2" style={{ flexGrow: length, flexBasis: 0 }}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-white/20">
                <span className="block h-full bg-flame-500" style={{ width: `${filled * 100}%` }} />
              </span>
            </button>
          );
        })}
      </div>

      <ol className="mt-2 grid gap-2 sm:grid-cols-2">
        {chapters.map((c, i) => (
          <li key={c.start}>
            <button
              type="button"
              onClick={() => jump(c.start)}
              aria-current={i === current ? "true" : undefined}
              className="flex h-full w-full items-start gap-3 rounded-xl bg-white/5 p-3 text-left text-sm text-white/80 hover:bg-white/10 aria-[current=true]:bg-brand-700 aria-[current=true]:text-white"
            >
              <span className="shrink-0 font-semibold text-sun-400 tabular-nums">{clock(c.start)}</span>
              <span>
                Part {i + 1}: {c.title}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {download && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 p-5" role="status">
          <div>
            <p className="font-semibold">{download.title}</p>
            <p className="text-sm text-white/65">
              {done ? "You have finished the course. Download your sheet and fill it in after each mock test." : "Unlocks when you finish the course."}
            </p>
          </div>
          {done ? (
            <a href={download.href} className="btn-primary">
              <Download className="size-4" aria-hidden />
              Download PDF
            </a>
          ) : (
            <Lock className="size-5 shrink-0 text-white/50" aria-hidden />
          )}
        </div>
      )}
    </>
  );
}
