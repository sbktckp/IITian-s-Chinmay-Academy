import {
  ArrowRight,
  Brain,
  CalendarClock,
  Check,
  Infinity as InfinityIcon,
  MonitorSmartphone,
  PenLine,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReelPlayer } from "@/components/course-page/reel-player";
import { Scribble } from "@/components/motion/extras";
import { Aurora, MouseDepth, OpenOnScroll } from "@/components/motion/immersive";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { BuyButton } from "@/components/store/buy-button";
import { StickyBuyBar } from "@/components/store/sticky-buy-bar";
import people from "@/content/people.json";
import { booking, bookingHref, site } from "@/content/site";
import { rupees } from "@/lib/format";
import type { Course } from "@/lib/types";

type Props = { course: Course; owned: boolean; signedIn: boolean; autoBuy: boolean };

/** The one purchase action, wherever it appears on the page. */
function Cta({ course, owned, signedIn, auto = false, label }: Omit<Props, "autoBuy"> & { auto?: boolean; label?: string }) {
  if (owned) {
    return (
      <Link href={`/learn/${course.slug}/${course.lessons[0]?.slug}`} className="btn-primary min-h-14 w-full text-base">
        <PlayCircle className="size-5" aria-hidden />
        Start watching
      </Link>
    );
  }
  return (
    <BuyButton
      courseId={course.id}
      autoStart={auto}
      className="btn-shine min-h-14 shadow-[0_18px_40px_-12px_var(--color-flame-500)]"
      label={label ?? `Get StrateJEET for ${rupees(course.pricePaise)}`}
      loginHref={signedIn ? null : `/login?next=${encodeURIComponent(`/courses/${course.slug}?buy=1`)}`}
    />
  );
}

/** A stopwatch running into its final stretch: the course's idea in one picture. */
function Stopwatch() {
  const cx = 200;
  const cy = 250;
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const r1 = major ? 136 : 146;
    return {
      x1: cx + r1 * Math.sin(a),
      y1: cy - r1 * Math.cos(a),
      x2: cx + 156 * Math.sin(a),
      y2: cy - 156 * Math.cos(a),
      major,
      late: i >= 48,
    };
  });
  // The last fifth of the dial, drawn as the "final stretch".
  const arc = (from: number, to: number, r: number) => {
    const p = (deg: number) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
    const [x1, y1] = p(from);
    const [x2, y2] = p(to);
    return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  return (
    <svg viewBox="0 0 400 440" className="h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="sw-face" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#1c2470" />
          <stop offset="100%" stopColor="#0b0e30" />
        </radialGradient>
        <linearGradient id="sw-arc" x1="0" x2="1">
          <stop offset="0%" stopColor="#f4b52e" />
          <stop offset="100%" stopColor="#ec5a0b" />
        </linearGradient>
      </defs>
      {/* crown and buttons */}
      <rect x="172" y="34" width="56" height="34" rx="8" fill="#d9dceb" />
      <rect x="160" y="20" width="80" height="22" rx="11" fill="#f4b52e" />
      <rect x="318" y="92" width="40" height="18" rx="8" fill="#d9dceb" transform="rotate(42 338 101)" />
      <circle cx={cx} cy={cy} r="196" fill="#16267f" />
      <circle cx={cx} cy={cy} r="176" fill="url(#sw-face)" stroke="#eef0fb" strokeWidth="10" />
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.late ? "#ff8340" : "#cfd5f5"}
          strokeOpacity={t.major ? 1 : 0.55}
          strokeWidth={t.major ? 5 : 2.5}
          strokeLinecap="round"
        />
      ))}
      <path d={arc(288, 358, 118)} stroke="url(#sw-arc)" strokeWidth="22" strokeLinecap="round" fill="none" />
      <text x={cx} y={cy + 78} textAnchor="middle" fill="#cfd5f5" fontSize="17" fontWeight="700" letterSpacing="5">
        FINAL STRETCH
      </text>
      {/* minute hand parked in the final stretch, second hand sweeping */}
      <line x1={cx} y1={cy} x2={cx - 70} y2={cy - 74} stroke="white" strokeWidth="9" strokeLinecap="round" />
      <g className="animate-sweep" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy + 26} x2={cx} y2={cy - 150} stroke="#f4b52e" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx={cx} cy={cy} r="12" fill="#f4b52e" />
      <circle cx={cx} cy={cy} r="4" fill="#0b0e30" />
    </svg>
  );
}

const learn = [
  {
    icon: PenLine,
    when: "In the exam hall",
    title: "How to attempt the paper",
    text: "How to approach the JEE paper on the day, so the marks you have prepared for actually make it onto the answer sheet.",
  },
  {
    icon: CalendarClock,
    when: "The last few days",
    title: "How to plan the final days",
    text: "What to do, and what not to do, in the last few days of preparation before the exam.",
  },
  {
    icon: Brain,
    when: "Inside your head",
    title: "A calm, clear mind",
    text: "How to stay steady going into the exam, so nerves do not cost you questions you know how to solve.",
  },
];

const forYou = [
  "You are writing JEE Main or Advanced soon",
  "You have prepared hard and want the exam to reflect it",
  "You are a dropper going in for another attempt",
  "You are a parent who wants to guide the last stretch",
];

const faqs: [string, string][] = [
  ["How do I watch it?", "Sign in or create a free student account, pay, and the session unlocks straight away in My Courses. Watch on your phone, tablet or laptop."],
  ["How long do I keep access?", "For life. Watch it as many times as you like, right up to exam day."],
  ["How can I pay?", "Through Razorpay: UPI, debit and credit cards, and netbanking all work."],
  ["Who teaches it?", "Asit Godbole, founder of IITian's Chinmay Academy and an IIT Kharagpur alumnus, who has coached JEE students in Vadodara since 2017."],
];

export function StrateJeetPage(props: Props) {
  const { course, owned } = props;
  const price = rupees(course.pricePaise);
  const stars = people.stars.filter((s) => s.standard.startsWith("JEE")).slice(0, 2);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <Aurora tone="dark" />

        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <p className="inline-flex animate-enter items-center gap-2 rounded-full bg-flame-500 px-4 py-2 text-[12px] font-bold tracking-[0.18em] uppercase">
              <Zap className="size-3.5" aria-hidden />
              JEE strategy session<span className="max-sm:hidden"> · watch now</span>
            </p>
            <h1 className="mt-6 text-[3.3rem] leading-[0.9] font-bold tracking-[-0.045em] whitespace-nowrap min-[400px]:text-[3.9rem] sm:text-[6.5rem] xl:text-[7.5rem]">
              <SplitText text="Strate" />
              <span className="relative inline-block text-sun-400">
                <SplitText text="JEET" delay={0.15} />
                <Scribble className="absolute -bottom-1 left-0 h-5 w-full text-flame-500" delay={0.9} />
              </span>
            </h1>
            <p className="mt-6 max-w-xl animate-enter text-xl leading-8 text-white/80 [animation-delay:350ms] sm:text-2xl sm:leading-9">
              What to do <strong className="text-white">in the exam</strong>, and in the <strong className="text-sun-400">last few days</strong> before it.
            </p>

            <div className="mt-8 max-w-md animate-enter [animation-delay:500ms]">
              {!owned && (
                <p className="mb-4 flex items-end gap-3">
                  <span className="font-display text-6xl leading-none font-bold tracking-tight">{price}</span>
                  <span className="pb-1.5 text-sm leading-tight text-white/65">
                    one time
                    <br />
                    lifetime access
                  </span>
                </p>
              )}
              <Cta {...props} auto={props.autoBuy} />
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/65">
                <li className="flex items-center gap-1.5">
                  <InfinityIcon className="size-4 text-sun-400" aria-hidden />
                  Lifetime access
                </li>
                <li className="flex items-center gap-1.5">
                  <MonitorSmartphone className="size-4 text-sun-400" aria-hidden />
                  Any device
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-sun-400" aria-hidden />
                  Secure Razorpay checkout
                </li>
              </ul>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[22rem] animate-enter [animation-delay:250ms] sm:max-w-[26rem] lg:max-w-[28rem]">
            <MouseDepth depth={14}>
              <Stopwatch />
            </MouseDepth>
            {[
              ["How to attempt the paper", "-left-4 top-[30%] sm:-left-12"],
              ["Planning the final days", "-right-2 top-[58%] sm:-right-10 [animation-delay:-2s]"],
              ["A calm, clear mind", "left-2 bottom-[2%] [animation-delay:-4s]"],
            ].map(([label, pos]) => (
              <span
                key={label}
                className={`absolute z-10 flex animate-[float_6s_ease-in-out_infinite] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-bold whitespace-nowrap text-ink shadow-lift ${pos}`}
              >
                <Check className="size-4 text-flame-600" strokeWidth={3} aria-hidden />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="container-x mt-14">
          <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-8">
            <Image src="/media/people/asit.webp" alt="" width={56} height={56} className="size-14 rounded-full object-cover ring-2 ring-sun-400" />
            <p className="text-sm leading-snug">
              <span className="block text-base font-semibold">Taught by Asit Godbole</span>
              <span className="text-white/65">Founder · IIT Kharagpur alumnus · coaching JEE since {site.founded}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Ticker */}
      <div className="overflow-hidden bg-sun-400 py-4 text-ink" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 font-display text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10">
              {["Approach the paper", "Use the last days well", "Stay calm in the hall", `Only ${price}`, "Watch anytime", "Lifetime access"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w}
                  <Sparkles className="size-5 text-flame-600" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 2b. Preview reel */}
      <section className="section bg-navy-950 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-24">
          <Reveal>
            <p className="eyebrow !text-sun-400">Watch this first</p>
            <h2 className="mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl">
              Behind your hard work: <span className="text-sun-400">planning, strategy, structure.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">
              A 37-second look at what StrateJEET is about, from Asit Godbole himself. The full session goes much deeper.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ReelPlayer />
          </Reveal>
        </div>
      </section>

      {/* 3. The idea */}
      <section className="section bg-ivory">
        <div className="container-x">
          <Reveal className="max-w-4xl">
            <p className="eyebrow">Why this session</p>
            <h2 className="mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl">
              Months of preparation. <span className="text-flame-600">One paper.</span> Make it count.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              By the final stretch, most of the learning is done. What remains is how you use the last few days and how you handle the paper itself. That is
              exactly what StrateJEET is about.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {learn.map(({ icon: Icon, when, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 transition duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="absolute -top-4 -right-2 font-display text-[7rem] leading-none font-bold text-paper transition-colors duration-500 group-hover:text-sun-100">
                    0{i + 1}
                  </span>
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-ink text-sun-400 transition duration-500 group-hover:rotate-6 group-hover:bg-flame-600 group-hover:text-white">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <p className="relative mt-8 text-[12px] font-semibold tracking-[0.18em] text-flame-600 uppercase">{when}</p>
                  <h3 className="relative mt-2 text-2xl font-semibold sm:text-3xl">{title}</h3>
                  <p className="relative mt-3 leading-7 text-muted">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who it's for + the teacher */}
      <section className="section bg-ink text-ivory">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow !text-sun-400">Made for you if</p>
            <h2 className="mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl">The exam is close and every mark matters.</h2>
            <ul className="mt-10 space-y-4">
              {forYou.map((t) => (
                <li key={t} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-lg">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun-400 text-ink">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="relative overflow-hidden rounded-[2rem] bg-brand-700 p-8 sm:p-10">
              <div aria-hidden className="absolute -top-20 -right-20 size-64 rounded-full bg-sun-400/20 blur-2xl" />
              <div className="relative flex items-center gap-5">
                <Image src="/media/people/asit-portrait.webp" alt="Asit Godbole" width={128} height={160} className="h-40 w-32 rounded-2xl object-cover object-top ring-4 ring-white/15" />
                <figcaption>
                  <span className="block font-display text-2xl font-semibold">Asit Godbole</span>
                  <span className="text-white/70">Founder, IITian&apos;s Chinmay Academy</span>
                  <span className="mt-1 block text-sm font-semibold text-sun-400">IIT Kharagpur alumnus</span>
                </figcaption>
              </div>
              <p className="relative mt-8 text-lg leading-8 text-white/80">
                Coaching JEE aspirants in Vadodara since {site.founded}. StrateJEET is the exam-time advice he gives his own students, recorded so you can
                watch it whenever you need it.
              </p>
              {stars.length > 0 && (
                <div className="relative mt-8 border-t border-white/15 pt-6">
                  <p className="text-[12px] font-semibold tracking-[0.18em] text-white/60 uppercase">Students from the academy</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {stars.map((s) => (
                      <li key={s.name} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                        <Image src={s.avatar} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
                        <span className="text-sm leading-tight">
                          <span className="block font-display text-lg font-semibold text-sun-400">{s.percent}</span>
                          {s.name} · {s.standard}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 5. The receipt */}
      <section className="section relative overflow-hidden bg-paper">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-24">
          <Reveal>
            <p className="eyebrow">The deal</p>
            <h2 className="mt-6 text-5xl leading-[0.98] font-semibold sm:text-7xl">
              Less than a<br />
              <span className="relative inline-block">
                movie ticket.
                <Scribble className="absolute -bottom-2 left-0 h-4 w-full text-flame-500" />
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              {price} once. Then it is yours: rewatch it the week before the exam, the night before, whenever you need a reset.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="w-full lg:w-[25rem]">
            <div className="relative rotate-1 transition duration-500 hover:rotate-0">
              <div className="rounded-t-[1.75rem] bg-white p-7 pb-5 shadow-lift sm:p-8">
                <p className="flex items-center justify-between text-[12px] font-bold tracking-[0.18em] text-muted uppercase">
                  <span>Your order</span>
                  <span className="text-flame-600">StrateJEET</span>
                </p>
                <ul className="mt-6 space-y-4 font-medium">
                  {[
                    [`${course.lessons.length === 1 ? "The full" : `${course.lessons.length}-lesson`} strategy session`, "✓"],
                    ["Lifetime access", "✓"],
                    ["Phone, tablet or laptop", "✓"],
                    ["Unlocks the moment you pay", "✓"],
                  ].map(([k, v]) => (
                    <li key={k} className="flex items-center justify-between gap-4 border-b border-dashed border-line pb-4">
                      {k}
                      <span className="font-bold text-[#128c4a]">{v}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-end justify-between">
                  <span className="font-semibold text-muted">Total</span>
                  <span className="font-display text-5xl font-bold tracking-tight">{price}</span>
                </p>
              </div>
              {/* torn edge */}
              <div aria-hidden className="h-4 bg-[radial-gradient(circle_at_10px_0,transparent_10px,white_10.5px)] bg-[size:20px_16px] bg-repeat-x" />
              <div className="mt-6">
                <Cta {...props} label={`Buy now for ${price}`} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-6 text-4xl font-semibold sm:text-5xl">Quick answers</h2>
            <p className="mt-4 text-muted">
              Something else?{" "}
              <a href={`tel:${site.phone}`} className="font-semibold text-brand-700 underline">
                Call {site.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold tracking-tight">
                  {q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 text-xl transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final push + the next step up */}
      <OpenOnScroll>
      <section className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full bg-brand-600/35 blur-3xl" />
        <div className="container-x text-center">
          <h2 className="mx-auto max-w-3xl text-5xl leading-[0.98] font-semibold sm:text-7xl">
            The clock is <span className="text-sun-400">already ticking.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-white/70">Watch StrateJEET today and walk into the exam with a plan.</p>
          <div className="mx-auto mt-10 max-w-sm">
            <Cta {...props} />
          </div>
          <Link
            href={bookingHref}
            className="group mx-auto mt-14 flex max-w-xl items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-left transition hover:border-sun-400/60 hover:bg-white/10"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sun-400 text-ink">
              <Sparkles className="size-6" aria-hidden />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">Want a plan made just for you?</span>
              <span className="text-sm text-white/65">
                Book a free {booking.discovery.minutes}-minute discovery call or a one-on-one academic consultancy.
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>
      </OpenOnScroll>

      {!owned && (
        <StickyBuyBar title={course.title} price={price}>
          <Cta {...props} label="Buy now" />
        </StickyBuyBar>
      )}
    </>
  );
}
