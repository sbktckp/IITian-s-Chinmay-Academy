import { ArrowDownRight, Check, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Scribble } from "@/components/motion/extras";
import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section";
import type { Photo as PhotoData } from "@/content/photos";
import { site, whatsappUrl } from "@/content/site";

export function ProgrammeHero({
  tag,
  title,
  accent,
  images,
  sections,
  children,
}: {
  tag: string;
  title: string;
  accent: string[];
  images: [PhotoData, PhotoData];
  sections: [string, string][];
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden bg-paper pt-32 pb-16 sm:pt-44 sm:pb-24">
      <div className="container-x">
        <p className="eyebrow animate-enter">{tag}</p>
        <h1 className="mt-7 max-w-6xl text-5xl leading-[0.98] font-semibold sm:text-7xl lg:text-[5.6rem]">
          <SplitText text={title} accent={accent} />
        </h1>

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="animate-enter [animation-delay:300ms]">
            <div className="space-y-5 text-[17px] leading-8 text-muted [&_strong]:font-semibold [&_strong]:text-ink">{children}</div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary min-h-14 px-8">
                Enquire Now
              </Link>
              <a href={`tel:${site.phone}`} className="btn-outline min-h-14">
                <Phone className="size-4" aria-hidden />
                {site.phoneDisplay}
              </a>
            </div>
            <nav aria-label="On this page" className="mt-12 border-t border-ink/15">
              <ul>
                {sections.map(([id, label], i) => (
                  <li key={id} className="border-b border-ink/15">
                    <a href={`#${id}`} className="group flex items-center gap-4 py-3.5 font-display text-lg font-semibold tracking-tight">
                      <span className="text-xs font-bold text-flame-600">0{i + 1}</span>
                      <span className="flex-1 transition-transform duration-500 ease-out-expo group-hover:translate-x-2">{label}</span>
                      <ArrowDownRight className="size-5 opacity-30 transition group-hover:opacity-100" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="relative pb-24 sm:pb-40">
            <PhotoFrame photo={images[0]} priority className="ml-auto aspect-[4/3] w-[92%]" sizes="(min-width:1024px) 640px, 92vw" />
            <figure className="absolute bottom-0 left-0 w-[54%] -rotate-3 bg-white p-3 pb-1 shadow-lift">
              <PhotoFrame photo={images[1]} delay={0.35} drift={3} className="aspect-square !rounded-none" sizes="(min-width:1024px) 340px, 54vw" />
              <figcaption className="hand py-2 text-center text-2xl sm:text-3xl">{images[1].caption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureCards({ items }: { items: { Icon: LucideIcon; title: string; text: ReactNode }[] }) {
  return (
    <ul className={`mt-16 grid gap-x-8 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map(({ Icon, title, text }, i) => (
        <Reveal as="li" key={title} delay={i * 0.1} className="group relative border-t border-ink/20 pt-8 pb-12">
          {/* Flame rule that runs across on hover. */}
          <span aria-hidden className="absolute -top-px left-0 h-[3px] w-0 bg-flame-500 transition-[width] duration-700 ease-out-expo group-hover:w-full" />
          <div className="flex items-start justify-between">
            <Icon className="size-10 text-brand-700 transition duration-700 ease-out-expo group-hover:-rotate-12 group-hover:text-flame-500" strokeWidth={1.25} aria-hidden />
            <span className="text-xs font-bold text-muted">0{i + 1}</span>
          </div>
          <h3 className="mt-10 text-2xl leading-snug font-semibold">{title}</h3>
          <p className="mt-4 text-[15px] leading-7 text-muted [&_strong]:font-semibold [&_strong]:text-ink">{text}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/** Text on one side, a photo or any other visual on the other. */
export function Split({
  id,
  eyebrow,
  title,
  aside,
  flip = false,
  tone = "ivory",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  aside: ReactNode;
  flip?: boolean;
  tone?: "ivory" | "paper";
  children: ReactNode;
}) {
  return (
    <section id={id} className={`section ${tone === "paper" ? "bg-paper" : ""}`}>
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className={flip ? "lg:order-2" : ""}>
          <SectionHeading align="left" eyebrow={eyebrow} title={title} />
          <Reveal delay={0.15}>
            <div className="prose-body mt-8">{children}</div>
          </Reveal>
        </div>
        <div>{aside}</div>
      </div>
    </section>
  );
}

export function Photo({ photo, tilt = "rotate-1" }: { photo: PhotoData; tilt?: string }) {
  return (
    <figure>
      <PhotoFrame photo={photo} className={photo.width / photo.height > 1.2 ? "aspect-[4/3]" : "mx-auto aspect-[4/5] max-w-md"} />
      <figcaption className={`hand mt-4 text-center text-3xl text-brand-700 ${tilt}`}>{photo.caption.toLowerCase()}</figcaption>
    </figure>
  );
}

export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-4 border-b border-line py-4">
          <Check className="mt-1.5 size-5 shrink-0 text-flame-600" strokeWidth={2.5} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ intro }: { intro: ReactNode }) {
  const steps = [
    ["Tell us about your child", "Fill out the registration form with your child’s academic requirements."],
    ["Meet the right mentor", "We match you with an experienced IITian tutor best suited to your child’s preparation."],
    ["Start learning", "Schedule sessions and begin focused, one-to-one learning."],
  ];
  return (
    <section id="how" className="section bg-paper">
      <div className="container-x">
        <SectionHeading eyebrow="Getting started" title="How It Works" intro={intro} />
        <ol className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
          {steps.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 0.18} className="relative text-center">
              <span className="block font-display text-[8rem] leading-none font-semibold text-transparent [-webkit-text-stroke:1.5px_var(--color-brand-700)]">
                {i + 1}
              </span>
              {i < 2 && <Scribble shape="arrow" delay={0.6 + i * 0.3} className="absolute top-8 -right-8 hidden h-12 w-20 -rotate-45 text-flame-500 md:block" />}
              <h3 className="mt-6 text-3xl font-semibold">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-7 text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CallBox({ text }: { text: string }) {
  return (
    <section className="section bg-brand-700 text-center text-white">
      <div className="container-x">
        <h2 className="text-6xl leading-none font-semibold sm:text-[7.5rem]">
          <SplitText text="Give us a call." />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/75">{text}</p>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`tel:${site.phone}`} className="btn min-h-16 bg-ivory px-10 text-lg text-ink hover:bg-sun-400">
              <Phone className="size-5" aria-hidden />
              {site.phoneDisplay}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light min-h-16 px-8">
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
