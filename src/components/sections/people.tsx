import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Counter, Scribble } from "@/components/motion/extras";
import { StackCards } from "@/components/motion/immersive";
import { Tilt } from "@/components/motion/interactive";
import { FacultyGrid } from "@/components/sections/faculty-grid";
import { SectionHeading } from "@/components/ui/section";
import { results } from "@/content/results";

/** "99.82 Percentile" -> ["99.82", "percentile"]; "AIR 3023" -> ["3023", "AIR"]. */
export function splitScore(score: string) {
  const number = score.match(/[\d.]+/)?.[0] ?? score;
  const unit = score.replace(number, "").trim();
  return [number, unit === "Percent" ? "%" : unit];
}

/** Each card gets its own colourway, so the pile reads as a deck of distinct results. */
const themes = [
  { card: "bg-ink text-ivory", num: "text-sun-400", tag: "text-sun-400", quote: "text-white/70", ring: "ring-white/20" },
  { card: "bg-brand-700 text-white", num: "text-sun-400", tag: "text-sun-100", quote: "text-white/75", ring: "ring-white/25" },
  { card: "bg-flame-600 text-white", num: "text-ink", tag: "text-sun-100", quote: "text-white/80", ring: "ring-white/30" },
  { card: "bg-sun-400 text-ink", num: "text-brand-800", tag: "text-flame-700", quote: "text-ink/70", ring: "ring-ink/15" },
];

/** The single best result in each category, drawn from the poster list. Add an ICSE Class 12 result here once there is one. */
const picks: { tag: string; pre?: string; value: string; post: string; poster: string }[] = [
  { tag: "JEE Advanced", pre: "AIR", value: "3023", post: "", poster: "soham-jee-advanced" },
  { tag: "NEET 2026", value: "99.4", post: "%ile in Physics", poster: "veera-neet-2026" },
  { tag: "Olympiad · IMO", pre: "Intl. rank", value: "6", post: "", poster: "rishit-imo-rank6" },
  { tag: "Olympiad · NSO", pre: "Rank", value: "1", post: "", poster: "shaurya-nso" },
  { tag: "CBSE Class 12", value: "97", post: "% in PCB", poster: "shailaja-cbse12" },
  { tag: "CBSE Class 10", value: "100", post: "% in Science & Maths", poster: "cbse10-term2" },
  { tag: "ICSE Class 10", value: "95", post: "% in Science & Maths", poster: "aarush-icse10" },
];
const bestOf = picks.map((b) => ({ ...b, result: results.find((r) => r.src.endsWith(`/${b.poster}.webp`))! }));

/** Best result per category: full-width cards that pile up as you scroll (on large screens). */
export function StarStudents() {
  return (
    <section className="section !pb-16">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Our Star Students" title="The best result in every category." />
        <StackCards className="mt-16">
          {bestOf.map((b, i) => {
            const t = themes[i % themes.length];
            const r = b.result;
            return (
              <article
                key={b.tag}
                className={`grid min-h-[62svh] grid-cols-[minmax(0,1fr)] items-center gap-10 overflow-hidden rounded-[2.5rem] p-7 shadow-[0_-20px_60px_-30px_rgb(18_20_46/0.45)] sm:p-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 ${t.card}`}
              >
                <div>
                  <p className={`text-xs font-bold tracking-[0.24em] uppercase ${t.tag}`}>
                    {String(i + 1).padStart(2, "0")} / {String(bestOf.length).padStart(2, "0")} · {b.tag}
                  </p>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display">
                    {b.pre && <span className="text-4xl font-semibold">{b.pre}</span>}
                    <span className="relative">
                      <Counter value={b.value} className={`text-[4.75rem] leading-none font-semibold tracking-[-0.06em] sm:text-[10rem] lg:text-[12rem] ${t.num}`} />
                      {i === 0 && <Scribble shape="circle" className="absolute -inset-x-6 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+3rem)] text-flame-500" delay={0.8} />}
                    </span>
                    {b.post && <span className="text-3xl font-semibold sm:text-4xl">{b.post}</span>}
                  </p>
                  <h3 className="mt-8 text-3xl font-semibold">{r.name}</h3>
                  <p className={`mt-2 text-lg ${t.quote}`}>{r.detail}</p>
                </div>
                <Tilt>
                  <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-white p-2 shadow-lift">
                    <Image src={r.src} alt={r.alt} fill sizes="(min-width:1024px) 380px, 90vw" quality={85} className="object-contain" />
                  </div>
                </Tilt>
              </article>
            );
          })}
        </StackCards>
        <div className="mt-14">
          <Link href="/gallery" className="btn-outline">
            See result posters in the gallery
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Teachers({ cta = true }: { cta?: boolean }) {
  return (
    <section className="section bg-paper" id="faculty">
      <div className="container-x">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading align="left" eyebrow="Our Experienced Teachers" title="Meet the people your child will learn from." />
          {cta && (
            <Link href="/about-us" className="btn-brand shrink-0">
              About the academy
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
        <FacultyGrid />
      </div>
    </section>
  );
}
