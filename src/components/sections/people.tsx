import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Counter, Scribble } from "@/components/motion/extras";
import { Reveal } from "@/components/motion/reveal";
import { FacultyGrid } from "@/components/sections/faculty-grid";
import { SectionHeading } from "@/components/ui/section";
import people from "@/content/people.json";

/** "99.82 Percentile" -> ["99.82", "percentile"]; "AIR 3023" -> ["3023", "AIR"]. */
function splitScore(score: string) {
  const number = score.match(/[\d.]+/)?.[0] ?? score;
  const unit = score.replace(number, "").trim();
  return [number, unit === "Percent" ? "%" : unit];
}

export function StarStudents() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Our Star Students" title="Results with names and faces." />
        <ul className="mt-16 grid border-t border-ink/20 md:grid-cols-2">
          {people.stars.map((s, i) => {
            const [number, unit] = splitScore(s.percent);
            const rank = unit === "AIR";
            return (
              <Reveal as="li" key={s.name} delay={(i % 2) * 0.12} className="group flex flex-col border-b border-ink/20 py-12 md:odd:border-r md:odd:pr-12 md:even:pl-12">
                <p className="flex items-baseline gap-3 font-display">
                  {rank && <span className="text-3xl font-semibold">AIR</span>}
                  <span className="relative">
                    <Counter value={number} className="text-7xl leading-none font-semibold tracking-[-0.05em] text-brand-700 sm:text-[8.5rem]" />
                    {i === 0 && <Scribble shape="circle" className="absolute -inset-x-5 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2.5rem)] text-flame-500" delay={1.3} />}
                  </span>
                  {!rank && <span className="text-2xl font-semibold sm:text-3xl">{unit.toLowerCase()}</span>}
                </p>
                <p className="mt-4 text-xs font-bold tracking-[0.2em] text-flame-600 uppercase">{s.standard}</p>
                <blockquote className="mt-6 max-w-lg flex-1 text-lg leading-8 text-muted">“{s.text}”</blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <Image
                    src={s.avatar}
                    alt={s.name}
                    width={72}
                    height={72}
                    className="size-[72px] rounded-full object-cover transition duration-700 ease-out-expo group-hover:scale-110 group-hover:-rotate-6"
                  />
                  <h3 className="text-2xl font-semibold">{s.name}</h3>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-12">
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
