import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { DemoForm } from "@/components/forms/demo-form";
import { MarkSection } from "@/components/mark/mark-section";
import { Scribble } from "@/components/motion/extras";
import { OpenOnScroll } from "@/components/motion/immersive";
import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { CoursesOffered } from "@/components/sections/courses-offered";
import { StarStudents, Teachers } from "@/components/sections/people";
import { WhyChoose } from "@/components/sections/why-choose";
import { PageHero, SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "IITian's Chinmay Academy was founded in 2017 by Asit Godbole, an IIT Kharagpur alumnus, to make learning a truly fun, personalised experience.",
  alternates: { canonical: "/about-us" },
};

const checklist = [
  "Look for personalized attention and mentoring",
  "Check faculty stability and teaching experience",
  "Understand batch size and doubt-solving approach",
  "Attend demo classes before finalizing",
  "Ensure flexible exit options if required",
];

const connect = [
  { href: `tel:${site.phone}`, title: "Call us", text: site.phoneDisplay },
  { href: `mailto:${site.email}`, title: "Email us", text: site.email },
  { href: site.maps.contact, title: "Visit us", text: site.address },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" intro="Quality education, taught with patience and personal attention." crumbs={[{ label: "About Us" }]} photo={photos.celebration} />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[22rem_1fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure className="mx-auto w-64 -rotate-2 bg-white p-4 pb-2 shadow-lift">
              <div className="relative aspect-[4/5]">
                <Image src="/media/people/asit-portrait.webp" alt="Mr. Asit Godbole, founder" fill sizes="224px" className="object-cover object-top" />
              </div>
              <figcaption className="hand py-3 text-center text-4xl">Asit sir</figcaption>
            </figure>
            <p className="mt-8 text-center">
              <span className="block font-display text-2xl font-semibold tracking-tight">Mr. Asit Godbole</span>
              <span className="mt-2 block text-[11px] font-bold tracking-[0.2em] text-flame-600 uppercase">
                Founder of IITian&apos;s Chinmay Academy
              </span>
            </p>
          </Reveal>
          <div>
            <p className="eyebrow">Few words from the founder</p>
            <h2 className="relative mt-6 inline-block text-5xl leading-none font-semibold sm:text-7xl">
              Quality Education
              <Scribble className="absolute -bottom-3 left-0 h-5 w-full text-flame-500" />
            </h2>
            <Reveal>
              <p className="mt-14 font-display text-2xl leading-[1.5] font-medium tracking-tight sm:text-[2rem]">
                IITian&apos;s Chinmay Academy was founded by Asit Godbole, an alumnus of the Indian Institute of Technology, Kharagpur, in
                2017 with an aim to make learning a truly fun experience, which is lacking in the current education system.
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-9 text-muted">
                We at Chinmay constantly work towards giving each student a comfortable, friendly, motivating environment with
                personalized focus to work towards his or her dream by setting small goals in the right direction, thus vectoring towards
                success. We make sure that a student is 100% himself or herself, unafraid to ask even the most trivial doubts.
              </p>
              <p className="hand mt-10 max-w-2xl border-t border-line pt-8 text-4xl text-brand-700 sm:text-5xl">
                Our mission is to make quality education accessible and impactful.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <MarkSection />

      <section className="section bg-paper">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading align="left" eyebrow="For parents" title="Choosing the Right Coaching Institute for Your Child" />
            <Reveal delay={0.1}>
              <div className="prose-body mt-8">
                <p>
                  If your goal for your child is to excel in engineering or medical entrance examinations, it is important to choose the
                  right coaching institute from the many available options.
                </p>
                <p>
                  Today, parents often find themselves confused between personal tutors, local coaching centers and large national-level
                  institutes. Each comes with its own strengths and limitations.
                </p>
                <p>
                  Large coaching institutes usually follow a fixed teaching structure, where students are grouped based on performance.
                  While top-performing students receive the best faculty, average students may struggle to keep pace with the teaching
                  methodology.
                </p>
                <p>
                  Smaller coaching centers, on the other hand, provide personalized attention and flexible learning, helping students
                  understand concepts at their own speed and clear doubts more effectively.
                </p>
                <p>
                  Choosing a stable institute with experienced faculty, consistent teaching staff and transparent fee structures plays a
                  crucial role in your child’s academic success.
                </p>
              </div>
            </Reveal>
          </div>
          <div>
            <PhotoFrame photo={photos.classroom} className="aspect-square" />
            <Reveal className="relative -mt-16 ml-auto w-[92%] rounded-2xl bg-ink p-7 text-ivory shadow-lift sm:-mt-24 sm:p-9">
              <p className="hand text-3xl text-sun-400">a parent’s checklist</p>
              <ul className="mt-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-4 border-t border-white/12 py-3.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-flame-400" strokeWidth={2.5} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChoose />
      <CoursesOffered />
      <Teachers cta={false} />
      <StarStudents />

      <OpenOnScroll>
        <section className="section bg-brand-700">
          <div className="container-x">
            <DemoForm />
          </div>
        </section>
      </OpenOnScroll>

      <section className="section">
        <div className="container-x">
          <SectionHeading align="left" title="Connect with Us" />
          <ul className="mt-14 border-t border-ink/20">
            {connect.map(({ href, title, text }) => (
              <li key={title} className="border-b border-ink/20">
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group grid items-center gap-3 py-8 sm:grid-cols-[14rem_1fr_auto] sm:gap-8"
                >
                  <span className="text-[11px] font-bold tracking-[0.24em] text-flame-600 uppercase">{title}</span>
                  <span className="font-display text-xl font-semibold tracking-tight break-words transition-transform duration-700 ease-out-expo group-hover:translate-x-3 sm:text-3xl">
                    {text}
                  </span>
                  <ArrowUpRight className="hidden size-7 transition duration-500 group-hover:rotate-45 group-hover:text-flame-600 sm:block" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
