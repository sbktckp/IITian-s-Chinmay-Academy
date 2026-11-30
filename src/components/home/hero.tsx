import { ArrowDown, Phone } from "lucide-react";
import Image from "next/image";
import { HeroPhoto } from "@/components/home/hero-photo";
import { Scribble } from "@/components/motion/extras";
import { SplitText } from "@/components/motion/split-text";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { site, whatsappUrl } from "@/content/site";

const features = [
  "Experienced & Dedicated Faculty",
  "Structured Curriculum & Regular Tests",
  "Personal Attention & Doubt Solving",
  "Flexible Timings as per Student Needs",
  "Exam-Oriented Preparation Strategy",
];

/** Circular lettering around the logo mark, turning slowly. */
function Seal() {
  return (
    <div className="relative size-36 shrink-0">
      <svg viewBox="0 0 200 200" className="size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="seal-path" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <text className="fill-ink text-[15.5px] font-semibold tracking-[0.2em] uppercase">
          <textPath href="#seal-path" textLength="480">
            Founded by an IIT Kharagpur alumnus ✦ Since 2017 ✦
          </textPath>
        </text>
      </svg>
      <Image src="/media/brand/logo-mark.png" alt="" width={178} height={192} className="absolute top-1/2 left-1/2 h-14 w-auto -translate-1/2" />
    </div>
  );
}

/** Rendered on the server; only the moving parts are sent to the browser as code. */
export function Hero() {
  return (
    <section className="overflow-hidden bg-paper pt-28 pb-6">
      <div className="container-x">
        <p className="eyebrow animate-enter [animation-delay:100ms]">Vasna Road, Vadodara</p>

        <h1 className="mt-5 text-[2.9rem] leading-[0.98] font-semibold text-ink sm:text-7xl lg:text-[clamp(4rem,min(7.4vw,13vh),7rem)]">
          <span className="block text-brand-700">
            <SplitText text="IIT-JEE, NEET, BITSAT" />
          </span>
          <span className="block">
            <SplitText text="& Olympiad coaching" delay={0.15} />
          </span>
          <span className="block">
            <SplitText text="in" delay={0.3} />{" "}
            <span className="relative inline-block">
              <SplitText text="Vadodara." delay={0.35} />
              <Scribble className="absolute -bottom-2 left-0 h-4 w-full text-flame-500 sm:-bottom-3 sm:h-6" delay={1.2} />
            </span>
          </span>
        </h1>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr_auto]">
          <p className="max-w-lg animate-enter text-lg leading-8 text-muted [animation-delay:550ms]">
            Prepare for JEE Main, JEE Advanced, NEET, BITSAT and Olympiad exams with experienced faculty, structured learning, regular
            test series and personalized doubt-solving support.
          </p>
          <div className="flex animate-enter flex-wrap gap-3 [animation-delay:650ms]">
            <a href={whatsappUrl("Hello I want to book tuition")} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-14 px-8">
              <WhatsAppIcon />
              Enquire Now
            </a>
            <a href={`tel:${site.phone}`} className="btn-outline min-h-14">
              <Phone className="size-4" aria-hidden />
              {site.phoneDisplay}
            </a>
          </div>
          <div className="hidden animate-enter [animation-delay:800ms] lg:block">
            <Seal />
          </div>
        </div>

        <div className="mt-8 flex animate-enter items-end justify-between gap-4 [animation-delay:900ms]">
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.2em] text-muted uppercase">
            <ArrowDown className="size-4 animate-bounce" aria-hidden />
            Scroll
          </p>
          <p className="hand relative pr-2 text-3xl text-flame-600 sm:text-4xl">
            where no doubt is too small
            <Scribble shape="arrow" className="absolute -right-2 -bottom-9 hidden h-9 w-14 text-flame-600 sm:block" delay={1.6} />
          </p>
        </div>
      </div>

      <HeroPhoto />

      <div className="container-x">
        <ol className="mt-10 grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f, i) => (
            <li key={f} className="flex gap-4 border-b border-ink/15 py-6 lg:flex-col lg:gap-3 lg:border-r lg:border-b-0 lg:px-5 lg:first:pl-0 lg:last:border-r-0">
              <span className="text-xs font-bold text-flame-600">0{i + 1}</span>
              <span className="font-display text-lg leading-snug font-semibold tracking-tight">{f}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
