"use client";

import { m } from "motion/react";

const spring = { type: "spring", stiffness: 260, damping: 20 } as const;

/**
 * The owl perched on the sign-in card. It follows along while you type, covers its
 * eyes for the password, and peeks when the password is shown. Purely decoration.
 */
export function StudyOwl({ look, cover, peek }: { look: number | null; cover: boolean; peek: boolean }) {
  // `look` runs from 0 to 1 as the text grows; null means nothing is being typed.
  const x = cover || look === null ? 0 : look * 8 - 4;
  const y = cover || look === null ? 0 : 3;

  return (
    <svg viewBox="0 0 140 110" className="mx-auto -mb-5 block h-28 w-36 overflow-visible" aria-hidden>
      {/* Ears, body and tummy. */}
      <path d="M38 34 L34 6 L58 22 Z M102 34 L106 6 L82 22 Z" fill="#16267f" />
      <path d="M26 110 V62 C26 32 45 16 70 16 S114 32 114 62 V110 Z" fill="#1e35ad" />
      <ellipse cx="70" cy="104" rx="28" ry="24" fill="#dce2fa" />
      {/* Eyes. */}
      {[50, 90].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="52" r="18" fill="#fbf9f5" />
          <m.g initial={false} animate={{ x, y }} transition={spring}>
            <circle cx={cx} cy="52" r="8" fill="#12142e" />
            <circle cx={cx + 3} cy="49" r="2.6" fill="#fff" />
          </m.g>
        </g>
      ))}
      <path d="M63 66 H77 L70 77 Z" fill="#f4b52e" />
      {/* Graduation cap. */}
      <path d="M70 0 L106 13 L70 26 L34 13 Z" fill="#12142e" />
      <path d="M100 15 V34" stroke="#f4b52e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="36" r="4" fill="#f4b52e" />
      {/* Wings: resting at the sides, raised over the eyes for the password. One lowers a little to peek. */}
      <m.ellipse cy="56" cx="50" rx="20" ry="23" fill="#2745d4" initial={false} animate={cover ? { x: 0, y: 0, rotate: 18 } : { x: -22, y: 48, rotate: 0 }} transition={spring} />
      <m.ellipse cy="56" cx="90" rx="20" ry="23" fill="#2745d4" initial={false} animate={cover ? { x: 0, y: peek ? 22 : 0, rotate: -18 } : { x: 22, y: 48, rotate: 0 }} transition={spring} />
    </svg>
  );
}
