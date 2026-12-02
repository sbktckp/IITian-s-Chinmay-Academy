import { Atom, Compass, FlaskConical, GraduationCap, HeartHandshake, Sigma, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import { CallBox, CheckList, FeatureCards, Photo, ProgrammeHero, Split, Steps } from "@/components/course-page/blocks";
import { BreadcrumbJsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "IIT-JEE Coaching in Vadodara (Main & Advanced)",
  description:
    "IITian-led JEE Main and Advanced preparation in Vadodara with one-to-one mentorship, structured study plans, regular mock tests and doubt solving.",
  alternates: { canonical: "/jee-coaching-in-vadodara" },
};

const stages = [
  {
    step: "Stage 1",
    name: "JEE Main",
    accent: "bg-brand-700 text-white",
    points: [
      "Conducted by the National Testing Agency (NTA), multiple times a year.",
      "Tests students on Physics, Chemistry and Mathematics.",
      "Determines eligibility for top engineering institutes and qualifies students for JEE Advanced.",
    ],
  },
  {
    step: "Stage 2",
    name: "JEE Advanced",
    accent: "bg-flame-600 text-white",
    points: [
      "Conducted by one of the IITs and known for its high difficulty level.",
      "Evaluates conceptual depth, logical reasoning and advanced problem solving.",
      "Only top JEE Main performers qualify. It is the way into the IITs.",
    ],
  },
];

export default function JeePage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "JEE Coaching in Vadodara" }]} />
      <ProgrammeHero
        tag="Guided by IITians · Results driven"
        title="IITian’s Home Tuition for JEE"
        accent={["JEE"]}
        images={[photos.doubtSolving, photos.personal]}
        sections={[
          ["why", "Why us"],
          ["exam", "The exam"],
          ["subjects", "Subjects"],
          ["how", "How it works"],
        ]}
      >
        <p>
          Dreaming of cracking <strong>IIT-JEE (Mains & Advanced)</strong> and securing admission into India’s top engineering
          institutes like <strong>IITs, NITs and IIITs</strong>? <strong>IITian’s Chinmay Academy</strong> offers expert-led home
          tuition guided by experienced IITians who understand the exact exam pattern, mindset and strategy required to succeed.
        </p>
        <p>
          Our IITian mentors provide <strong>personalized one-to-one guidance</strong>, structured study plans, advanced problem-solving
          techniques, regular mock tests and in-depth concept clarity. We build strong fundamentals, speed, accuracy and confidence.
        </p>
      </ProgrammeHero>

      <section id="why" className="section">
        <div className="container-x">
          <SectionHeading
            title="Why Choose IITian’s Chinmay Academy?"
            intro="Learning is guided directly by IITians who have cracked the IIT-JEE themselves. Our goal is not just exam preparation, but strong fundamentals, confidence and an IIT-level problem-solving mindset."
          />
          <FeatureCards
            items={[
              {
                Icon: GraduationCap,
                title: "IITian Faculty with Proven JEE Expertise",
                text: (
                  <>
                    Learn directly from experienced <strong>IITian mentors</strong> who understand the exact demands of{" "}
                    <strong>IIT-JEE Mains and Advanced</strong>. Our faculty simplifies complex concepts in Physics, Chemistry and
                    Mathematics using real exam insights and proven strategies followed at IITs.
                  </>
                ),
              },
              {
                Icon: UsersRound,
                title: "Personalised One-to-One IITian Mentorship",
                text: (
                  <>
                    Every student receives <strong>personalised guidance from IITians</strong> based on learning pace, strengths and weak
                    areas. Regular doubt-solving, adaptive study plans and continuous performance tracking ensure focused preparation.
                  </>
                ),
              },
              {
                Icon: HeartHandshake,
                title: "Holistic JEE Preparation & Academic Care",
                text: "Our approach goes beyond textbooks. Along with rigorous JEE preparation, we develop analytical thinking, time management, exam temperament and mental resilience: the qualities needed to succeed at IITs and in engineering careers.",
              },
            ]}
          />
        </div>
      </section>

      <section id="exam" className="section bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our expertise: JEE coaching"
            title="The JEE Primarily Consists of Two Parts"
            intro="The Joint Entrance Examination (JEE) is among the most competitive engineering entrance exams in India. It is the primary gateway into IITs, NITs, IIITs and other government-funded technical colleges."
          />
          <ol className="mt-14 grid gap-4 lg:grid-cols-2">
            {stages.map((s) => (
              <li key={s.name} className="reveal card overflow-hidden">
                <div className={`${s.accent} px-8 py-10`}>
                  <p className="text-sm font-medium text-white/80">{s.step}</p>
                  <h3 className="mt-2 text-5xl font-semibold sm:text-6xl">{s.name}</h3>
                </div>
                <div className="p-8 text-[17px] leading-7 text-muted">
                  <CheckList items={s.points} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Split
        eyebrow="Know the JEE ecosystem"
        title="A Complete Guide to Demystifying the Joint Entrance Examination"
        aside={<Photo photo={photos.classroom} />}
      >
        <p>
          The <strong>Joint Entrance Examination (JEE)</strong>, which opens doors to the most esteemed technical colleges in India, is
          the apex of entrance tests for aspiring engineers.
        </p>
        <p>
          IITian’s Chinmay Academy provides expert-led JEE coaching with a strong focus on concept clarity, analytical thinking and the
          problem-solving skills required to succeed, whether you are a student preparing for the exam or a parent navigating this
          challenging admission process.
        </p>
      </Split>

      <section id="subjects">
        <div className="section bg-ink">
          <div className="container-x">
            <SectionHeading
              light
              title="Subjects and Curriculum"
              intro="The JEE syllabus closely follows the senior secondary curriculum but requires deeper conceptual understanding and application."
            />
            <ul className="mt-14 grid gap-4 md:grid-cols-3">
              {[
                { Icon: Sigma, name: "Mathematics" },
                { Icon: Atom, name: "Physics" },
                { Icon: FlaskConical, name: "Chemistry" },
              ].map(({ Icon, name }) => (
                <li key={name} className="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-8 text-center text-white">
                  <Icon className="mx-auto size-10 text-sun-400" aria-hidden />
                  <h3 className="mt-5 text-2xl font-semibold">{name}</h3>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-white/60">
              <Compass className="size-4 shrink-0" aria-hidden />
              Mastery of all three core subjects is essential for success.
            </p>
          </div>
        </div>
      </section>

      <Steps intro="In three easy steps your child gets access to expert IITian mentors and personalised learning." />
      <CallBox text="Speak directly with our academic experts to discuss your child’s JEE preparation needs." />
    </>
  );
}
