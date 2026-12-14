import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Counter } from "@/components/motion/extras";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { HallOfFame } from "@/components/sections/hall-of-fame";
import { ResultsWall } from "@/components/sections/results-wall";
import { InstagramIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section";
import { results } from "@/content/results";
import { site } from "@/content/site";

const admissions = results.filter((r) => r.category === "Admission").length;

/** Big numbers that count up as the section scrolls in; the final value is in the HTML. */
const stats: { pre?: string; num: string; post?: string; label: string }[] = [
  { pre: "AIR ", num: "3023", label: "Soham · JEE Advanced" },
  { num: "99.82", post: " %ile", label: "Shailaja · JEE Mains Physics" },
  { num: "99.4", post: " %ile", label: "Veera · NEET 2026 Physics" },
  { pre: "AIR ", num: "1", label: "Krishiv · SASMO, Class 5" },
];

/** Result posters from Instagram, the last thing on the home page before the footer. */
export function ResultsGallery() {
  return (
    <section id="results" className="relative scroll-mt-20 overflow-hidden bg-paper pb-24 sm:pb-32">
      <div className="-mx-4 mb-20 -rotate-1 bg-ink py-4 text-sun-400 sm:mb-24 sm:py-5">
        <VelocityMarquee words={results.map((r) => `${r.name} · ${r.headline}`)} className="font-display text-2xl font-semibold tracking-tight sm:text-4xl" />
      </div>

      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Results gallery"
            title="Our students, their results."
            intro={`JEE, NEET, board and Olympiad results and ${admissions} college admissions, straight from our Instagram.`}
          />
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0">
            <InstagramIcon />
            Follow on Instagram
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-y-8 border-y border-ink/15 py-8 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="pr-4">
              <span className="block font-display text-4xl font-semibold tracking-tight text-brand-700 sm:text-5xl">
                {s.pre}
                <Counter value={s.num} />
                <span className="text-2xl sm:text-3xl">{s.post}</span>
              </span>
              <span className="mt-1 block text-sm text-muted">{s.label}</span>
            </li>
          ))}
        </ul>

        <HallOfFame />

        <div className="mt-20">
          <ResultsWall />
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/gallery" className="link-line inline-flex items-center gap-1.5 font-semibold text-ink/80 hover:text-ink">
            Classrooms, activities and more in the gallery
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
