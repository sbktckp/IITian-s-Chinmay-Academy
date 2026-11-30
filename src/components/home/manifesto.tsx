import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollStatement } from "@/components/motion/extras";
import { Reveal } from "@/components/motion/reveal";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";

export function ExamBand() {
  return (
    <div className="overflow-hidden bg-paper py-14 sm:py-20">
      <div className="-rotate-2 scale-105 bg-ink py-5 text-ivory sm:py-7">
        <VelocityMarquee
          words={["JEE Main", "JEE Advanced", "NEET", "BITSAT", "Olympiads", "Board Exams"]}
          className="font-display text-4xl font-semibold tracking-tight sm:text-6xl"
        />
      </div>
    </div>
  );
}

export function Manifesto() {
  return (
    <section className="section">
      <div className="container-x">
        <p className="eyebrow">From our founder</p>
        <ScrollStatement
          className="mt-10 max-w-6xl font-display text-3xl leading-[1.18] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]"
          text="We constantly work towards giving each student a comfortable, friendly, motivating environment, with personalized focus to work towards their dream. We make sure a student is 100% themselves, unafraid to ask even the most trivial doubts."
        />
        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <div className="flex items-center gap-4">
            <Image src="/media/people/asit.webp" alt="Asit Godbole" width={72} height={72} className="size-[72px] rounded-full object-cover" />
            <p>
              <span className="block font-display text-xl font-semibold tracking-tight">Asit Godbole</span>
              <span className="text-sm text-muted">Founder · Alumnus, IIT Kharagpur</span>
            </p>
          </div>
          <Link href="/about-us" className="btn-outline">
            Our story
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
