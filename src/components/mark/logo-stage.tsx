"use client";

import { m, useInView } from "motion/react";
import { useRef } from "react";
import { ease } from "@/components/motion/reveal";
import anatomy from "@/content/logo-anatomy.json";
import type { ChapterId } from "@/content/mark";

type Part = (typeof anatomy.parts)[number];

const { origin, canopy, wordmark } = anatomy;
const UNIT = 100; // pixels of the artwork per unit on the axes
const VIEW = { x: 54, y: -74, w: 920, h: 1014 };
const WORD_Y = wordmark.y + 26; // clear of the numbers under the x axis

/** Artwork pixels -> graph coordinates (origin at the foot of the tree, y upwards). */
export const toGraph = (x: number, y: number) =>
  [(x - origin.x) / UNIT, (origin.y - y) / UNIT].map((v) => (Math.abs(v) < 0.05 ? 0 : v).toFixed(1)) as [string, string];

const box = (group: string) => {
  const parts = anatomy.parts.filter((p) => p.group === group);
  const x0 = Math.min(...parts.map((p) => p.x));
  const y0 = Math.min(...parts.map((p) => p.y));
  const x1 = Math.max(...parts.map((p) => p.x + p.w));
  const y1 = Math.max(...parts.map((p) => p.y + p.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};

/** The point each chapter plots on the graph. */
export function anchor(chapter: ChapterId): { x: number; y: number } {
  if (chapter === "leaves" || chapter === "whole") return { x: canopy.cx, y: canopy.cy };
  if (chapter === "name") return { x: wordmark.x + wordmark.w / 2, y: wordmark.y + wordmark.h / 2 }; // position in the artwork
  const part = anatomy.parts.find((p) => p.group === chapter)!;
  return { x: part.cx, y: part.cy };
}

/** Where a piece moves to when the mark is pulled apart. */
function pulled(part: Part) {
  if (part.group === "base") return { x: 0, y: 32 };
  if (part.group === "cap") return { x: 24, y: -84 };
  if (part.group === "heart") return { x: 0, y: -26 };
  if (part.group !== "leaves") return { x: 0, y: 0 };
  // Leaves fan out onto a wider ring, leaving the centre clear.
  const dx = part.cx - canopy.cx;
  const dy = part.cy - canopy.cy;
  const distance = Math.hypot(dx, dy) || 1;
  const grow = (150 + distance * 0.75) / distance - 1;
  return { x: dx * grow, y: dy * grow };
}

/** Order of assembly: roots, trunk, heart, cap, then leaves from the middle outwards. */
const order = [...anatomy.parts].sort((a, b) => {
  const rank = (p: Part) => ["base", "trunk", "heart", "cap", "leaves"].indexOf(p.group);
  return rank(a) - rank(b) || Math.hypot(a.cx - canopy.cx, a.cy - canopy.cy) - Math.hypot(b.cx - canopy.cx, b.cy - canopy.cy);
});

export function LogoStage({
  chapter,
  apart,
  construction,
  onPick,
}: {
  chapter: ChapterId;
  apart: boolean;
  construction: boolean;
  onPick: (chapter: ChapterId) => void;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const point = anchor(chapter);
  const [gx, gy] = toGraph(point.x, point.y);
  const showPoint = chapter !== "whole" && chapter !== "name" && !apart;

  return (
    <svg ref={ref} viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="block h-auto w-full" role="img" aria-label="The academy's logo, a tree shaped like a person, drawn on a graph">
      <defs>
        <pattern id="graph-small" width="20" height="20" patternUnits="userSpaceOnUse" x={origin.x} y={origin.y}>
          <path d="M20 0H0V20" fill="none" stroke="var(--color-brand-700)" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <pattern id="graph" width={UNIT} height={UNIT} patternUnits="userSpaceOnUse" x={origin.x} y={origin.y}>
          <rect width={UNIT} height={UNIT} fill="url(#graph-small)" />
          <path d={`M${UNIT} 0H0V${UNIT}`} fill="none" stroke="var(--color-brand-700)" strokeOpacity="0.16" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} fill="url(#graph)" />

      {/* Axes */}
      <g className="fill-muted text-[17px] font-semibold" aria-hidden>
        <m.path
          d={`M${VIEW.x + 14} ${origin.y}H${VIEW.x + VIEW.w - 14}M${origin.x} ${VIEW.y + VIEW.h - 14}V${VIEW.y + 14}`}
          stroke="var(--color-ink)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={seen ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.1, ease }}
        />
        {[-4, -3, -2, -1, 1, 2, 3, 4].map((n) => (
          <text key={`x${n}`} x={origin.x + n * UNIT} y={origin.y + 21} textAnchor="middle">
            {n}
          </text>
        ))}
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <text key={`y${n}`} x={origin.x - 9} y={origin.y - n * UNIT + 6} textAnchor="end">
            {n}
          </text>
        ))}
        <text x={VIEW.x + VIEW.w - 18} y={origin.y - 10} textAnchor="end" className="fill-ink italic">
          x
        </text>
        <text x={origin.x + 12} y={VIEW.y + 28} className="fill-ink italic">
          y
        </text>
        <circle cx={origin.x} cy={origin.y} r="5" className="fill-flame-500" />
      </g>

      {/* Measured construction lines */}
      <g className="transition-opacity duration-700" style={{ opacity: construction || (chapter === "leaves" && !apart) ? 1 : 0 }} aria-hidden>
        <circle cx={canopy.cx} cy={canopy.cy} r={canopy.r} fill="none" stroke="var(--color-flame-500)" strokeWidth="2" strokeDasharray="8 8" />
        <circle cx={canopy.cx} cy={canopy.cy} r="5" fill="var(--color-flame-500)" />
        {construction && (
          <>
            <path d={`M${canopy.cx} ${canopy.cy}H${canopy.cx + canopy.r}`} stroke="var(--color-flame-500)" strokeWidth="1.5" />
            <text x={canopy.cx + canopy.r - 8} y={canopy.cy - 10} textAnchor="end" className="fill-flame-600 text-[20px] font-bold">
              r = {(canopy.r / UNIT).toFixed(1)}
            </text>
            {["base", "trunk", "heart", "cap"].map((g) => {
              const b = box(g);
              return <rect key={g} x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke="var(--color-brand-700)" strokeOpacity="0.55" strokeDasharray="3 5" />;
            })}
          </>
        )}
      </g>

      {/* The pieces */}
      {order.map((part, i) => {
        const active = chapter === "whole" || chapter === part.group;
        const move = apart ? pulled(part) : { x: 0, y: 0 };
        const leaf = part.group === "leaves";
        const delay = 0.15 + i * 0.07;
        return (
          <m.g key={part.id} initial={false} animate={move} transition={{ duration: 1.1, ease }}>
            <g className="cursor-pointer" onClick={() => onPick(part.group as ChapterId)}>
              {/* 1. the outline is drawn */}
              <m.path
                d={part.d}
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="1.8"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={seen ? { pathLength: 1, opacity: [0, 1, 1, 0] } : undefined}
                transition={{ pathLength: { duration: 1.1, delay, ease }, opacity: { duration: 2.6, delay, times: [0, 0.05, 0.6, 1] } }}
              />
              {/* Stays behind as a ghost for pieces outside the current chapter. */}
              <path d={part.d} fill="transparent" stroke="var(--color-ink)" strokeWidth="1.5" className="transition-opacity duration-700" style={{ opacity: !seen ? 0 : construction ? 0.7 : active ? 0 : 0.28 }} />
              {/* 2. then the colour arrives */}
              <m.g
                data-reveal
                initial={{ opacity: 0, scale: leaf ? 0.3 : 0.94 }}
                animate={seen ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.9, delay: delay + 0.85, ease }}
              >
                <image
                  href={`/media/brand/anatomy/${part.id}.webp`}
                  x={part.x}
                  y={part.y}
                  width={part.w}
                  height={part.h}
                  className={`transition-opacity duration-700 ${leaf ? "leaf-sway" : ""}`}
                  style={{ opacity: active ? (construction ? 0.55 : 1) : 0.08, animationDelay: leaf ? `${-(i % 7) * 0.9}s` : undefined }}
                />
              </m.g>
            </g>
          </m.g>
        );
      })}

      {/* The wordmark */}
      <m.g data-reveal initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 1, delay: 2.6 }}>
        <image
          href="/media/brand/anatomy/wordmark.webp"
          x={wordmark.x}
          y={WORD_Y}
          width={wordmark.w}
          height={wordmark.h}
          className="cursor-pointer transition-opacity duration-700"
          style={{ opacity: chapter === "name" || chapter === "whole" ? 1 : 0.08 }}
          onClick={() => onPick("name")}
        />
      </m.g>

      {/* The chapter's point, plotted */}
      <g className="pointer-events-none transition-opacity duration-500" style={{ opacity: showPoint ? 1 : 0 }} aria-hidden>
        <m.path
          initial={false}
          animate={{ d: `M${origin.x} ${point.y}H${point.x}V${origin.y}` }}
          transition={{ duration: 0.7, ease }}
          d={`M${origin.x} ${point.y}H${point.x}V${origin.y}`}
          fill="none"
          stroke="var(--color-flame-600)"
          strokeWidth="2"
          strokeDasharray="7 6"
        />
        <m.g initial={false} animate={{ x: point.x, y: point.y }} transition={{ duration: 0.7, ease }}>
          <circle r="9" fill="var(--color-flame-600)" stroke="white" strokeWidth="3" />
          <g transform={point.x > 640 ? "translate(-168 -58)" : "translate(18 -58)"}>
            <rect width="150" height="42" rx="21" fill="var(--color-ink)" />
            <text x="75" y="28" textAnchor="middle" className="fill-white text-[21px] font-bold">
              ({gx}, {gy})
            </text>
          </g>
        </m.g>
      </g>
    </svg>
  );
}
