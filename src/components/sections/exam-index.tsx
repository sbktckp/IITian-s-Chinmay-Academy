import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section";
import { olympiadPoster, photos } from "@/content/photos";

const goals = [
  {
    title: "Engineering Entrance",
    exams: "JEE Main · JEE Advanced · BITSAT",
    href: "/jee-coaching-in-vadodara",
    action: "JEE coaching",
    photo: photos.doubtSolving,
    text: "Students of classes XI and XII are prepared for JEE, BITSAT and other engineering entrance examinations. These exams demand conceptual clarity, problem-solving skills, exam strategy and mind management. All these are honed at Chinmay.",
  },
  {
    title: "Medical Entrance",
    exams: "NEET and other medical entrances",
    href: "/neet-coaching-in-vadodara",
    action: "NEET coaching",
    photo: photos.classroom,
    text: "Students of classes XI and XII are prepared for NEET and other medical entrance examinations. Emphasis is given on the basics and the level is increased at the student's pace. Problem-solving and time management are continuously nurtured.",
  },
  {
    title: "Board Examinations",
    exams: "CBSE · GSEB · IC · IG",
    href: "/foundation-classes-in-vadodara",
    action: "Foundation classes",
    photo: photos.batch,
    text: "The pressure to perform in boards is huge on a student. But with clear basics, the right practice, paper-writing skills and strategy anyone can score excellent marks. We develop these with personalized attention and feedback.",
  },
  {
    title: "Olympiads",
    exams: "Maths and Science Olympiads",
    href: "/contact",
    action: "Ask about Olympiads",
    photo: olympiadPoster,
    // A poster with lettering: show all of it.
    fit: "object-contain",
    text: "Preparing for the Olympiads not only gives you a great learning experience, it makes you challenge your own abilities and overcome the barriers of your own mind. We teach you to do this with proper guidance, motivation and learning tools.",
  },
];

/** Each goal keeps its photograph beside it, so nothing moves unless the reader does. */
export function ExamIndex() {
  return (
    <section className="section" id="exams">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="What we prepare you for" title="Pick your goal. We build the road to it." />
        <ul className="mt-14 border-t border-ink/20">
          {goals.map((g) => (
            <Reveal as="li" key={g.title} y={24} className="border-b border-ink/20">
              <Link href={g.href} className="group grid gap-6 py-8 sm:grid-cols-[15rem_1fr] sm:gap-8 lg:grid-cols-[18rem_1fr_1.2fr] lg:gap-12 lg:py-10">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-navy-900 sm:self-start">
                  <Image
                    src={g.photo.src}
                    alt={g.photo.alt}
                    fill
                    sizes="(min-width:1024px) 288px, (min-width:640px) 240px, 100vw"
                    className={`transition duration-700 ease-out-expo group-hover:scale-105 ${g.fit ?? "object-cover"}`}
                    style={{ objectPosition: g.photo.position }}
                  />
                </span>
                <span>
                  <span className="block font-display text-3xl font-semibold tracking-tight sm:text-4xl">{g.title}</span>
                  <span className="mt-2 block text-sm font-semibold text-brand-700">{g.exams}</span>
                </span>
                <span className="block sm:col-start-2 lg:col-start-auto">
                  <span className="block max-w-xl text-[15px] leading-7 text-muted">{g.text}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    <span className="link-line">{g.action}</span>
                    <ArrowUpRight className="size-4 text-flame-600 transition duration-500 group-hover:rotate-45" aria-hidden />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
