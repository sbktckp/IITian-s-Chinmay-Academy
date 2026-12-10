"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type ReactNode } from "react";
import { ease } from "@/components/motion/reveal";

/** Keeps the price and the buy button in reach once the opening screen has scrolled away. */
export function StickyBuyBar({ title, price, children }: { title: string; price: string; children: ReactNode }) {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const nearEnd = y + window.innerHeight > document.body.scrollHeight - 700;
    setShow(y > 650 && !nearEnd);
  });

  return (
    <AnimatePresence>
      {show && (
        <m.div
          role="region"
          aria-label={`Buy ${title}`}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-xl items-center gap-4 rounded-full bg-navy-950/95 py-2 pr-2 pl-6 text-white shadow-lift ring-1 ring-white/10 backdrop-blur-xl"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-semibold">{title}</span>
            <span className="font-display text-xl font-bold text-sun-400">{price}</span>
          </p>
          <div className="w-40 shrink-0 sm:w-48 [&_.btn-primary]:min-h-12 [&_.btn-primary]:py-2 [&_.btn-primary]:text-[15px] [&_p[role=alert]]:hidden">{children}</div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
