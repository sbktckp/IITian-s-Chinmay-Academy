import { ArrowRight, ArrowUpRight, Check, MessagesSquare, Phone, PhoneCall, PlayCircle, Route, Users, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BookingOptions } from "@/components/booking/booking-options";
import { HeroBackdrop } from "@/components/home/hero-video";
import { HeroFade, HeroStage, KineticType } from "@/components/motion/immersive";
import { Counter, Scribble } from "@/components/motion/extras";
import { Magnetic, Spotlight } from "@/components/motion/interactive";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { WhatsAppIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import { Journey, JourneyEnd } from "@/components/sections/journey";
import { SectionHeading } from "@/components/ui/section";
import { documentary } from "@/content/media";
import people from "@/content/people.json";
import { booking, bookingHref, bookingLabel, courseLinks, site, stratejeet, whatsappUrl } from "@/content/site";

const bookingMessage = "Hello! I'd like to book a one-on-one session. Please share available slots.";

/** The two buttons every section ends with: book (primary) or talk on WhatsApp. */
export function BookingCtas({ light = false, href = bookingHref }: { light?: boolean; href?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Magnetic>
        <Link href={href} className="btn-primary min-h-14 px-8 text-base shadow-[0_12px_30px_-10px_var(--color-flame-500)]">
          {bookingLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Magnetic>
      <a href={whatsappUrl(bookingMessage)} target="_blank" rel="noopener noreferrer" className={`${light ? "btn-ghost-light" : "btn-outline"} min-h-14`}>
        <WhatsAppIcon />
        WhatsApp us
      </a>
    </div>
  );
}

/** Numbers count up as they scroll in; the final value is always in the HTML. */
const proof: { pre?: string; num?: string; text?: string; post?: string; label: string }[] = [
  { text: "IIT KGP", label: "Founder is an IIT Kharagpur alumnus" },
  { num: String(new Date().getFullYear() - site.founded), post: "+ yrs", label: `Coaching in Vadodara since ${site.founded}` },
  ...people.stars.slice(0, 2).map((s) => {
    const num = s.percent.match(/\d+(\.\d+)?/)?.[0];
    if (!num) return { text: s.percent, label: `${s.name}, ${s.standard}` };
    const rank = s.percent.startsWith("AIR");
    return { pre: rank ? "AIR " : "", num, post: rank ? "" : s.percent.includes("Percentile") ? " %ile" : "%", label: `${s.name}, ${s.standard}` };
  }),
];

/** Home page hero: StrateJEET first, the film playing behind it. */
function StrateJeetHeroCopy() {
  return (
    <>
      <Link
        href={stratejeet.href}
        className="group inline-flex animate-enter items-center gap-2 rounded-full bg-flame-500 py-1.5 pr-4 pl-1.5 text-[13px] font-bold text-white shadow-[0_10px_30px_-10px_var(--color-flame-500)] transition hover:bg-flame-600"
      >
        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] tracking-wider text-flame-600 uppercase">New</span>
        StrateJEET · JEE strategy session · {stratejeet.price}
        <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
      </Link>
      <h1 className="mt-6 text-[2.9rem] leading-[1] font-semibold text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)] sm:text-7xl lg:text-[5.5rem]">
        <SplitText text="Your JEE needs a" />{" "}
        <span className="relative inline-block text-sun-400">
          <SplitText text="strategy." delay={0.2} />
          <Scribble className="absolute -bottom-2 left-0 h-4 w-full text-flame-500 sm:h-5" delay={1.1} />
        </span>
      </h1>
      <p className="mt-5 max-w-xl animate-enter text-base leading-7 text-white/85 sm:mt-7 [animation-delay:450ms] sm:text-xl sm:leading-9">
        <strong className="text-white">StrateJEET</strong>: how to attempt the paper, how to plan the final days, and how to walk in with a calm, clear mind. One
        session from our IIT Kharagpur founder, <strong className="text-sun-400">{stratejeet.price}</strong>, yours for life.
      </p>
      <div className="mt-7 flex animate-enter flex-wrap gap-3 [animation-delay:600ms] sm:mt-9">
        <Magnetic>
          <Link href={stratejeet.href} className="btn-primary btn-shine min-h-14 px-8 text-base shadow-[0_12px_30px_-10px_var(--color-flame-500)]">
            <PlayCircle className="size-5" aria-hidden />
            Get StrateJEET for {stratejeet.price}
          </Link>
        </Magnetic>
        <Link href={bookingHref} className="btn-ghost-light min-h-14">
          {bookingLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </>
  );
}

export function CoachingHero({ onPage = false, variant = "coaching" }: { onPage?: boolean; variant?: "coaching" | "stratejeet" }) {
  return (
    <section className="overflow-clip bg-paper pb-16 sm:pb-20">
      {/* The film plays full width behind the headline; the header turns white over it. It is pinned and shrinks away as you scroll. */}
      <HeroStage>
      <div className="relative isolate flex h-full min-h-[100svh] items-end pt-32 pb-24 text-white sm:items-center sm:pb-28">
        <HeroBackdrop soundOnFirstTap={variant === "stratejeet"} />
        <div className="container-x">
          <HeroFade className="max-w-3xl">
            {variant === "stratejeet" ? (
              <StrateJeetHeroCopy />
            ) : (
              <>
                <p className="inline-flex animate-enter items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-bold backdrop-blur-md">
                  <span className="size-2 animate-pulse rounded-full bg-flame-500" aria-hidden />
                  Limited seats · Vadodara &amp; online
                </p>
                <h1 className="mt-6 text-[2.9rem] leading-[1] font-semibold text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)] sm:text-7xl lg:text-[5.5rem]">
                  <SplitText text="Coaching that is" />{" "}
                  <span className="relative inline-block text-sun-400">
                    <SplitText text="about you." delay={0.2} />
                    <Scribble className="absolute -bottom-2 left-0 h-4 w-full text-flame-500 sm:h-5" delay={1.1} />
                  </span>
                </h1>
                <p className="mt-5 max-w-xl animate-enter text-base leading-7 text-white/85 sm:mt-7 [animation-delay:450ms] sm:text-xl sm:leading-9">
                  One-on-one mentoring and small, limited batches for <strong className="text-white">JEE, NEET, Boards and Olympiads</strong>. A personal
                  plan, your own pace, and every doubt answered.
                </p>
                <div className="mt-7 animate-enter [animation-delay:600ms] sm:mt-9">
                  <BookingCtas light href={onPage ? "#book" : bookingHref} />
                </div>
              </>
            )}
            <div className="mt-8 flex animate-enter flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:750ms]">
              <span className="flex items-center gap-3">
                <Image src="/media/people/asit.webp" alt="" width={48} height={48} className="size-12 rounded-full object-cover ring-2 ring-white/40" />
                <span className="text-sm leading-snug">
                  <span className="block font-semibold">Asit Godbole</span>
                  <span className="text-white/70">Founder · IIT Kharagpur</span>
                </span>
              </span>
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
                <Phone className="size-4" aria-hidden />
                Or call {site.phoneDisplay}
              </a>
            </div>
          </HeroFade>
        </div>
      </div>
      </HeroStage>
      {/* The film above is a short loop: send anyone curious to the full documentary on YouTube. */}
      <div className="container-x pt-6 pb-8 sm:pt-8 sm:pb-12">
        <a
          href={`https://www.youtube.com/watch?v=${documentary.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-4 rounded-full border border-ink/10 bg-white py-2 pr-5 pl-2 shadow-sm transition hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-md sm:gap-5 sm:pr-7"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ff0000] text-white transition group-hover:scale-110 sm:size-14">
            <YouTubeIcon className="size-5 sm:size-6" />
          </span>
          <span className="leading-snug">
            <span className="block text-xs text-muted sm:text-sm">The film above is from our documentary</span>
            <span className="block font-display text-base font-semibold text-ink sm:text-lg">Watch &ldquo;A Class Apart&rdquo; in full on YouTube</span>
          </span>
          <ArrowUpRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden />
        </a>
      </div>
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-y-8 border-t border-ink/15 pt-8 lg:grid-cols-4">
          {proof.map((p) => (
            <li key={p.label} className="pr-4">
              <span className="block font-display text-3xl font-semibold tracking-tight text-brand-700 sm:text-4xl">
                {p.text ?? (
                  <>
                    {p.pre}
                    <Counter value={p.num!} />
                    {p.post}
                  </>
                )}
              </span>
              <span className="mt-1 block text-sm text-muted">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-16 -rotate-1 bg-ink py-5 text-ivory sm:py-6">
        <VelocityMarquee
          words={["One-on-one mentoring", "Limited seats", "JEE Main & Advanced", "NEET", "Boards", "Olympiads", "Every doubt answered"]}
          className="font-display text-3xl font-semibold tracking-tight sm:text-5xl"
        />
      </div>
    </section>
  );
}

const oneOnOne = [
  "A mentor who teaches only you",
  "A study plan built around your gaps and your goal",
  "Timings that fit your school and schedule",
  "Every doubt cleared in the session, not later",
  "Regular tests with personal feedback",
  "At our Vadodara centre or online",
];
const smallBatch = [
  "Limited seats, so every student is seen",
  "Structured syllabus with regular tests",
  "Personal doubt-solving after class",
  "Learn alongside motivated peers",
];

export function Formats() {
  return (
    <section className="section" id="formats">
      <div className="container-x">
        <SectionHeading eyebrow="Two ways to learn" title="Personal attention, either way." intro="Choose one-on-one coaching, or a small batch where seats are kept deliberately limited." />
        <div className="mt-16 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="h-full">
          <Spotlight className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink p-8 text-ivory transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-12">
            <span className="absolute top-8 right-8 rounded-full bg-sun-400 px-3 py-1 text-[11px] font-bold tracking-wider text-ink uppercase">Our speciality</span>
            <UserRound className="size-10 text-sun-400" aria-hidden />
            <h3 className="mt-6 text-4xl font-semibold sm:text-5xl">One-on-one coaching</h3>
            <p className="mt-3 max-w-md text-lg leading-8 text-white/65">Just you and your mentor. The fastest way to close gaps and build confidence.</p>
            <ul className="mt-8 grid flex-1 gap-3 sm:grid-cols-2">
              {oneOnOne.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-6">
                  <Check className="mt-0.5 size-5 shrink-0 text-sun-400" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href={bookingHref} className="btn-primary min-h-14 px-8 text-base">
                Book a 1:1 session
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Spotlight>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
          <Spotlight color="rgb(30 53 173 / 0.1)" className="flex h-full flex-col rounded-[2rem] border border-line bg-paper p-8 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-12">
            <Users className="size-10 text-brand-700" aria-hidden />
            <h3 className="mt-6 text-4xl font-semibold sm:text-5xl">Small batches</h3>
            <p className="mt-3 text-lg leading-8 text-muted">Classroom energy without getting lost in a crowd.</p>
            <ul className="mt-8 grid flex-1 gap-3">
              {smallBatch.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-6">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-700" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <a
                href={whatsappUrl("Hello! I'd like to know about seats in your upcoming batch.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-14"
              >
                <WhatsAppIcon />
                Ask about batch seats
              </a>
            </div>
          </Spotlight>
          </Reveal>
        </div>
        <Reveal className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[2rem] border border-line p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="flex items-start gap-4">
            <PlayCircle className="mt-1 size-8 shrink-0 text-flame-600" aria-hidden />
            <span>
              <span className="block font-display text-xl font-semibold">Exam close? Start with StrateJEET.</span>
              <span className="text-muted">StrateJEET: how to approach the JEE paper and the last few days before it. Watch anytime.</span>
            </span>
          </p>
          <Link href={stratejeet.href} className="btn-brand shrink-0">
            Get StrateJEET for {stratejeet.price}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  { title: "Book a call", text: `Grab a free ${booking.discovery.minutes}-minute discovery call, or book the full academic consultancy and pick your time.`, Icon: PhoneCall },
  { title: "Meet your mentor", text: "We find out where you stand, what you are aiming for and what is holding you back.", Icon: MessagesSquare },
  { title: "Get your personal plan", text: "One-on-one or a small batch, at the centre or online, at timings that suit you.", Icon: Route },
];

/** How it works, as a sideways journey through the three steps, ending on the booking buttons. */
export function HowItWorks() {
  return (
    <Journey
      title={
        <>
          Three steps to your <span className="text-sun-400">first class.</span>
        </>
      }
      steps={steps}
      end={
        <JourneyEnd>
          <BookingCtas light />
        </JourneyEnd>
      }
    />
  );
}

/** Oversized exam and subject names that slide past in opposite directions as you scroll. */
export function ExamKinetics() {
  return (
    <section aria-label="Exams and subjects we coach" className="overflow-hidden py-10 sm:py-16">
      <KineticType
        className="font-display text-[3.4rem] leading-[1.08] font-semibold tracking-[-0.045em] select-none sm:text-[7rem] lg:text-[9.5rem]"
        rows={[
          ["JEE Main", "JEE Advanced", "NEET", "BITSAT"],
          ["Olympiads", "Boards", "IGCSE", "IB", "SAT"],
          ["Maths", "Physics", "Chemistry", "Biology"],
        ]}
      />
    </section>
  );
}

export function ExamChips() {
  return (
    <section className="section !py-16 sm:!py-20">
      <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <p className="eyebrow">Exams we coach for</p>
          <p className="mt-4 max-w-md text-muted">Every exam is available one-on-one or in a small batch.</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {[...courseLinks, { href: "/contact", label: "Olympiads", note: "" }].map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 font-display text-lg font-semibold transition hover:border-ink hover:bg-ink hover:text-ivory"
              >
                {c.label}
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const coachingFaqs = [
  [
    "What is the difference between the discovery call and the consultancy?",
    `The discovery call is a free ${booking.discovery.minutes}-minute video call to get to know each other: you pick a slot on our calendar and that's it. The academic consultancy (₹1,499) is a full one-on-one session on the student's preparation, with a personal plan. You pay online, choose a preferred date and time, and our team confirms within ${booking.consultancy.replyHours} hours.`,
  ],
  ["Is the discovery call really free?", "Yes. It costs nothing and there is no obligation to join afterwards."],
  [
    "What is the difference between one-on-one and a small batch?",
    "One-on-one is just the student and a mentor, with a plan and timings made for them. A small batch is a classroom with deliberately limited seats, so each student still gets personal attention and doubt-solving.",
  ],
  ["Can my child study online?", "Yes. Both one-on-one coaching and batches are available online as well as at our centre on Vasna Road, Vadodara."],
  ["Which classes and exams do you cover?", "Classes 6 to 12 and droppers: JEE Main and Advanced, NEET, BITSAT, board exams (CBSE, GSEB, ICSE, IGCSE) and Olympiads."],
  ["How do I know the fees and timings?", "They depend on the class, the subjects and the format you choose. We share them on your free discovery call."],
];

export function Faq() {
  return (
    <section className="section bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading align="left" eyebrow="Questions" title="Before you book" />
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {coachingFaqs.map(([q, a]) => (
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
  );
}

export function BookingBand() {
  return (
    <section id="book" className="section relative scroll-mt-20 overflow-hidden bg-brand-700 text-white !pt-20 sm:!pt-24">
      <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_43px,rgb(255_255_255/0.09)_43px_44px)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-brand-500/40 blur-3xl" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow !text-sun-400">Book a one-on-one session</p>
          <h2 className="mt-6 text-5xl leading-[0.98] font-semibold sm:text-7xl">
            <SplitText text="Two ways to start." />
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/75">
            A quick free call to get to know us, or a full consultancy that leaves you with a personal plan. Pick what suits you.
          </p>
        </div>
        <Reveal y={40} className="mt-14">
          <BookingOptions />
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-white/70">
          <span>Prefer to talk first?</span>
          <a href={`tel:${site.phone}`} className="btn-ghost-light min-h-11 px-5 py-2">
            <Phone className="size-4" aria-hidden />
            {site.phoneDisplay}
          </a>
          <a href={whatsappUrl(bookingMessage)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light min-h-11 px-5 py-2">
            <WhatsAppIcon />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
