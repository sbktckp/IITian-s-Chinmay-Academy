import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { HorizontalPin } from "@/components/motion/immersive";

/**
 * A "how it works" that travels sideways: on wider screens the page stops scrolling down
 * and moves through the steps, ending on `end` (usually the call to action). On phones the
 * panels stack.
 */
export function Journey({
  id,
  eyebrow = "How it works",
  title,
  intro,
  steps,
  end,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  steps: { title: string; text: ReactNode; Icon: LucideIcon }[];
  end: ReactNode;
}) {
  const titleId = `${id ?? "journey"}-title`;
  return (
    <section id={id} className="relative scroll-mt-0 bg-navy-950 text-ivory" aria-labelledby={titleId}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1.5px,transparent_2px)] bg-[size:34px_34px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
      />
      <HorizontalPin className="py-24 md:py-0">
        <div className="flex shrink-0 flex-col justify-center px-5 pb-12 sm:px-10 md:h-[72svh] md:w-[44vw] md:pr-16 md:pb-0 md:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
          <p className="eyebrow !text-sun-400">{eyebrow}</p>
          <h2 id={titleId} className="mt-6 text-5xl leading-[0.95] font-semibold sm:text-7xl">
            {title}
          </h2>
          {intro && <p className="mt-6 max-w-md text-lg leading-8 text-white/65">{intro}</p>}
          <p className="mt-8 hidden items-center gap-3 text-sm font-semibold tracking-[0.2em] text-white/50 uppercase md:flex">
            Keep scrolling
            <ArrowRight className="size-4 animate-pulse" aria-hidden />
          </p>
        </div>

        {steps.map(({ title: stepTitle, text, Icon }, i) => (
          <article
            key={stepTitle}
            className="group relative mx-5 mb-6 flex shrink-0 flex-col justify-between overflow-hidden rounded-[2.5rem] border border-white/10 bg-linear-to-br from-navy-800 to-navy-900 p-8 sm:mx-10 sm:p-12 md:mx-0 md:mr-8 md:mb-0 md:h-[72svh] md:w-[min(56vw,56rem)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-16 font-display text-[16rem] leading-none font-semibold text-transparent transition-colors duration-700 [-webkit-text-stroke:2px_rgb(244_181_46/0.55)] group-hover:text-sun-400/20 sm:text-[22rem] md:-bottom-24 md:text-[28rem]"
            >
              {i + 1}
            </span>
            <span className="grid size-16 place-items-center rounded-2xl bg-sun-400 text-ink shadow-[0_20px_40px_-15px_var(--color-sun-400)] transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <Icon className="size-7" aria-hidden />
            </span>
            <div className="relative mt-16 max-w-md">
              <p className="text-xs font-bold tracking-[0.24em] text-sun-400 uppercase">
                Step {i + 1} of {steps.length}
              </p>
              <h3 className="mt-4 text-4xl font-semibold sm:text-6xl">{stepTitle}</h3>
              <p className="mt-5 text-lg leading-8 text-white/70">{text}</p>
            </div>
          </article>
        ))}

        <div className="flex shrink-0 flex-col justify-center px-5 pt-6 sm:px-10 md:h-[72svh] md:w-[46vw] md:pt-0 md:pr-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))] md:pl-12">
          {end}
        </div>
      </HorizontalPin>
    </section>
  );
}

/** The usual last panel: a short line, then whatever buttons fit the page. */
export function JourneyEnd({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="font-display text-5xl leading-[0.95] font-semibold sm:text-7xl">
        That&apos;s it.
        <br />
        <span className="hand text-6xl text-sun-400 sm:text-8xl">Shall we begin?</span>
      </p>
      <div className="mt-10">{children}</div>
    </>
  );
}
