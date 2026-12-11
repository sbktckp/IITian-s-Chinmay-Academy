import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Counter, Scribble } from "@/components/motion/extras";
import { StackCards } from "@/components/motion/immersive";
import { Tilt } from "@/components/motion/interactive";
import { FacultyGrid } from "@/components/sections/faculty-grid";
import { SectionHeading } from "@/components/ui/section";
import people from "@/content/people.json";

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

/** Star students: full-width result cards that pile up as you scroll (on large screens). */
export function StarStudents() {
  return (
    <section className="section !pb-16">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Our Star Students" title="Results with names and faces." />
        <StackCards className="mt-16">
          {people.stars.map((s, i) => {
            const [number, unit] = splitScore(s.percent);
            const rank = unit === "AIR";
            const t = themes[i % themes.length];
            return (
              <article
                key={s.name}
                className={`grid min-h-[62svh] grid-cols-[minmax(0,1fr)] items-center gap-10 overflow-hidden rounded-[2.5rem] p-7 shadow-[0_-20px_60px_-30px_rgb(18_20_46/0.45)] sm:p-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 ${t.card}`}
              >
                <div>
                  <p className={`text-xs font-bold tracking-[0.24em] uppercase ${t.tag}`}>
                    {String(i + 1).padStart(2, "0")} / {String(people.stars.length).padStart(2, "0")} · {s.standard}
                  </p>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display">
                    {rank && <span className="text-4xl font-semibold">AIR</span>}
                    <span className="relative">
                      <Counter value={number} className={`text-[4.75rem] leading-none font-semibold tracking-[-0.06em] sm:text-[10rem] lg:text-[12rem] ${t.num}`} />
                      {i === 0 && <Scribble shape="circle" className="absolute -inset-x-6 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+3rem)] text-flame-500" delay={0.8} />}
                    </span>
                    {!rank && <span className="text-3xl font-semibold sm:text-4xl">{unit.toLowerCase()}</span>}
                  </p>
                </div>
                <div>
                  <blockquote className={`font-display text-xl leading-9 font-medium tracking-tight sm:text-2xl sm:leading-10 ${t.quote}`}>“{s.text}”</blockquote>
                  <div className="mt-8 flex items-center gap-4">
                    <Tilt>
                      <Image src={s.avatar} alt={s.name} width={88} height={88} className={`size-[88px] rounded-full object-cover ring-4 ${t.ring}`} />
                    </Tilt>
                    <h3 className="text-3xl font-semibold">{s.name}</h3>
                  </div>
                </div>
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
