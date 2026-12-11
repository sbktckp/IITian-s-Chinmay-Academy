import { ArrowRight, Brain, CalendarClock, Infinity as InfinityIcon, MonitorSmartphone, PenLine, PlayCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Scribble } from "@/components/motion/extras";
import { Magnetic, Tilt } from "@/components/motion/interactive";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { stratejeet } from "@/content/site";

const points = [
  { icon: PenLine, title: stratejeet.points[0], text: "So the marks you prepared for actually reach the answer sheet." },
  { icon: CalendarClock, title: stratejeet.points[1], text: "What to do, and what not to do, before the exam." },
  { icon: Brain, title: stratejeet.points[2], text: "So nerves don't cost you questions you can solve." },
];

/** The home page's second word, straight after the hero: strategize with StrateJEET. */
export function StrateJeetSpotlight() {
  return (
    <section id="stratejeet" className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="absolute -top-40 -left-40 -z-10 size-[36rem] animate-breathe rounded-full bg-brand-600/40 blur-3xl" />
      <div aria-hidden className="absolute -right-32 -bottom-20 -z-10 size-[30rem] animate-breathe rounded-full bg-flame-500/25 blur-3xl [animation-delay:-2.5s]" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow !text-sun-400">StrateJEET · recorded session</p>
          <h2 className="mt-6 text-5xl leading-[0.95] font-semibold tracking-tight sm:text-7xl">
            <SplitText text="Strategize" />{" "}
            <span className="relative inline-block text-sun-400">
              <SplitText text="your JEE." delay={0.15} />
              <Scribble className="absolute -bottom-2 left-0 h-4 w-full text-flame-500 sm:h-5" delay={0.9} />
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">
            You have prepared for months. StrateJEET makes sure the exam shows it: one focused session on what to do in the hall and in the last few days
            before it.
          </p>

          <ul className="mt-10 grid gap-5">
            {points.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.1} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-sun-400 ring-1 ring-white/15">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold">{title}</span>
                  <span className="text-white/65">{text}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <Link href={stratejeet.href} className="btn-primary btn-shine min-h-14 px-8 text-base shadow-[0_18px_40px_-12px_var(--color-flame-500)]">
                <PlayCircle className="size-5" aria-hidden />
                Get StrateJEET for {stratejeet.price}
              </Link>
            </Magnetic>
            <Link href={stratejeet.href} className="link-line inline-flex items-center gap-1.5 font-semibold text-white/80 hover:text-white">
              See what&apos;s inside
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/60">
            <li className="flex items-center gap-1.5">
              <InfinityIcon className="size-4 text-sun-400" aria-hidden />
              Lifetime access
            </li>
            <li className="flex items-center gap-1.5">
              <MonitorSmartphone className="size-4 text-sun-400" aria-hidden />
              Phone, tablet or laptop
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-sun-400" aria-hidden />
              UPI, cards and netbanking
            </li>
          </ul>
        </div>

        <Reveal y={40}>
          <Tilt>
          <Link href={stratejeet.href} data-cursor="Watch" className="group relative block" aria-label={`StrateJEET, ${stratejeet.price}`}>
            <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/15 transition duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:-rotate-1">
              <Image
                src="/media/courses/stratejeet-card.webp"
                alt="StrateJEET: what to do in the exam and in the last few days before it, by Asit Godbole"
                width={1440}
                height={1080}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <span className="absolute -top-5 -right-3 grid size-28 rotate-12 place-items-center rounded-full bg-sun-400 text-center font-display text-ink shadow-lift transition duration-500 group-hover:rotate-0 sm:-right-6 sm:size-32">
              <span>
                <span className="block text-[11px] font-bold tracking-[0.18em] uppercase">Only</span>
                <span className="block text-3xl leading-none font-bold sm:text-4xl">{stratejeet.price}</span>
                <span className="block text-[11px] font-semibold">one time</span>
              </span>
            </span>
          </Link>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
