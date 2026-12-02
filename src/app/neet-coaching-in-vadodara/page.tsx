import { Atom, Dna, FlaskConical, GraduationCap, MessageCircleQuestion, PresentationIcon, Target, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import { CallBox, CheckList, FeatureCards, Photo, ProgrammeHero, Split } from "@/components/course-page/blocks";
import { BreadcrumbJsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "NEET Coaching in Vadodara",
  description:
    "NEET coaching in Vadodara with experienced IITian faculty, personalised one-to-one guidance, regular assessments and a free demo class.",
  alternates: { canonical: "/neet-coaching-in-vadodara" },
};

const pattern = [
  { subject: "Biology", detail: "Botany & Zoology", questions: 90, bar: "bg-sun-400" },
  { subject: "Physics", detail: "45 questions", questions: 45, bar: "bg-brand-400" },
  { subject: "Chemistry", detail: "45 questions", questions: 45, bar: "bg-flame-500" },
];

const syllabus = [
  { Icon: Atom, name: "Physics", text: "Physics includes mechanics, optics, thermodynamics and more." },
  { Icon: FlaskConical, name: "Chemistry", text: "Chemistry includes physical, organic and inorganic components." },
  { Icon: Dna, name: "Biology", text: "Biology includes zoology and botany." },
];

export default function NeetPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "NEET Coaching in Vadodara" }]} />
      <ProgrammeHero
        tag="Trusted IITian guidance in Vadodara"
        title="Home Tuition for NEET & IIT-JEE in Vadodara"
        accent={["NEET", "IIT-JEE"]}
        images={[photos.classroom, photos.batch]}
        sections={[
          ["why", "Why us"],
          ["neet", "About NEET"],
          ["eligibility", "Eligibility"],
          ["pattern", "Exam pattern"],
          ["syllabus", "Syllabus"],
          ["how", "How it works"],
        ]}
      >
        <p>
          <strong>IITian’s Chinmay Academy</strong> is a leading IIT-JEE and NEET coaching institute in Vadodara, offering result-oriented
          home tuition for students who aspire to crack competitive exams.
        </p>
        <p>
          Our experienced IITian faculty provide personalized home tuition, structured learning programmes, regular assessments and
          continuous performance tracking to help students master concepts and achieve top results.
        </p>
      </ProgrammeHero>

      <section id="why" className="section">
        <div className="container-x">
          <SectionHeading title="Why Choose IITian’s Chinmay Academy?" />
          <FeatureCards
            items={[
              {
                Icon: GraduationCap,
                title: "Expert IITian Faculty",
                text: "Highly experienced IITian faculty bring deep subject knowledge, exam-oriented teaching and real preparation insights, focusing on concept clarity and problem solving.",
              },
              {
                Icon: UsersRound,
                title: "Personalized & Individual Attention",
                text: "Every student learns differently. We provide one-to-one attention, customized study plans and continuous doubt-solving support.",
              },
              {
                Icon: Target,
                title: "Result-Oriented IIT-JEE & NEET Preparation",
                text: "Disciplined preparation, a structured curriculum and regular assessments help students achieve top results in IIT-JEE (Mains & Advanced) and NEET.",
              },
              {
                Icon: PresentationIcon,
                title: "Free Demo & Trusted Guidance",
                text: "Experience our teaching with a free demo class. Our mentors provide clear guidance, exam strategies and continuous performance tracking.",
              },
            ]}
          />
        </div>
      </section>

      <Split id="neet" tone="paper" eyebrow="NEET coaching" title="What is NEET?" aside={<Photo photo={photos.doubtSolving} />}>
        <p>
          <strong>NEET (National Eligibility cum Entrance Test)</strong> is the national-level medical entrance examination in India for
          admission into MBBS, BDS and other medical courses.
        </p>
        <p>
          NEET evaluates students on <strong>Physics, Chemistry and Biology</strong> based on the NCERT syllabus. Success requires strong
          conceptual clarity, disciplined preparation and expert mentorship.
        </p>
        <p>
          At <strong>IITian’s Chinmay Academy</strong>, we provide result-oriented NEET coaching with personalized guidance, regular
          assessments and one-to-one support to help students achieve their medical dreams.
        </p>
      </Split>

      <Split flip title="Why NEET?" aside={<Photo photo={photos.personal} />}>
        <p>
          NEET was introduced to create a transparent, fair and uniform admission process for medical education across India. It replaced
          multiple entrance exams with a single standardized evaluation system.
        </p>
        <p>
          Clearing NEET opens doors to top government and private medical colleges. With proper guidance and focused preparation,
          students can secure admission to their dream institutions.
        </p>
      </Split>

      <section id="eligibility" className="section bg-paper">
        <div className="container-x">
          <SectionHeading title="NEET Eligibility Criteria" intro="Candidates must meet these requirements to take the NEET exam." />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <article className="reveal card p-8 sm:p-10">
              <p className="text-brand-700 text-8xl leading-none font-display font-semibold tracking-[-0.06em]">17+</p>
              <h3 className="mt-6 text-2xl font-semibold text-navy-900">Age requirement</h3>
              <p className="mt-3 leading-8 text-muted">
                A candidate must be at least 17 years old, or must reach that age by 31 December of the admission year, whichever comes
                first.
              </p>
            </article>
            <article className="reveal card p-8 sm:p-10">
              <p className="text-brand-700 text-8xl leading-none font-display font-semibold tracking-[-0.06em]">50%</p>
              <h3 className="mt-6 text-2xl font-semibold text-navy-900">Academic requirements</h3>
              <p className="mt-3 leading-8 text-muted">
                Candidates must have passed 10+2 or an equivalent examination with Physics, Chemistry, Biology/Biotechnology and English
                as core subjects, with a minimum aggregate of 50% (40% for SC/ST/OBC candidates).
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="pattern" className="">
        <div className="section bg-ink text-white">
          <div className="container-x">
            <SectionHeading
              light
              title="NEET Exam Pattern for 2025–2026"
              intro="The paper-and-pencil test assesses conceptual understanding and application in Physics, Chemistry and Biology."
            />
            <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["180", "multiple-choice questions"],
                ["3 hrs", "exam duration"],
                ["+4", "marks for a correct answer"],
                ["−1", "mark for an incorrect answer"],
              ].map(([value, label]) => (
                <div key={label} className="reveal flex flex-col-reverse justify-end rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
                  <dt className="mt-3 text-sm text-white/60">{label}</dt>
                  <dd className="text-5xl leading-none font-bold tracking-[-0.05em] sm:text-6xl">{value}</dd>
                </div>
              ))}
            </dl>
            <figure className="reveal mt-4 rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
              <div className="flex h-5 gap-1 overflow-hidden rounded-full" aria-hidden>
                {pattern.map((p) => (
                  <span key={p.subject} className={p.bar} style={{ flexGrow: p.questions }} />
                ))}
              </div>
              <figcaption>
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {pattern.map((p) => (
                    <li key={p.subject} className="flex items-start gap-3">
                      <span className={`mt-1.5 size-3 shrink-0 rounded-full ${p.bar}`} aria-hidden />
                      <span>
                        <span className="block text-xl font-semibold">
                          {p.subject}: {p.questions}
                        </span>
                        <span className="text-sm text-white/60">{p.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>
            <p className="mt-8 text-center text-white/60">Negative marking makes accuracy and conceptual clarity extremely important.</p>
          </div>
        </div>
      </section>

      <section id="syllabus" className="section">
        <div className="container-x">
          <SectionHeading
            title="NEET Syllabus"
            intro="Topics from classes 11 and 12 of the CBSE curriculum, designed to check that students are prepared for the medical entrance exam."
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {syllabus.map(({ Icon, name, text }) => (
              <li key={name} className="reveal card card-hover p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-navy-900 text-sun-400">
                  <Icon className="size-7" aria-hidden />
                </span>
                <h3 className="mt-8 text-2xl font-semibold text-navy-900">{name}</h3>
                <p className="mt-3 leading-7 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split tone="paper" title="NEET Preparation" aside={<Photo photo={photos.foundation} />}>
        <p>The best way to prepare for NEET is a well-organized study strategy, thorough study material and consistent practice.</p>
        <CheckList
          items={[
            "Understand the syllabus and exam format clearly.",
            "Use quality books, online resources and study aids.",
            "Solve previous year papers and take mock tests regularly.",
            "Seek proper guidance from experienced mentors or coaching.",
          ]}
        />
      </Split>

      <section id="how" className="section">
        <div className="container-x">
          <SectionHeading
            title="How It Works"
            intro="If you are looking for reliable NEET or IIT-JEE coaching in Vadodara, IITian’s Chinmay Academy is the right place. We combine expert IITian mentorship with a structured learning approach."
          />
          <p className="reveal card mx-auto mt-10 flex max-w-3xl items-start gap-4 p-7 leading-8 text-muted">
            <MessageCircleQuestion className="mt-1 size-7 shrink-0 text-flame-600" aria-hidden />
            Our process is simple, transparent and student-focused. From understanding individual learning needs to providing expert
            guidance and performance tracking, we support students at every step of their IIT-JEE and NEET preparation.
          </p>
        </div>
      </section>

      <CallBox text="Call us to discuss your academic goals, subject requirements and exam preparation needs. Our experts will guide you to the right coaching plan." />
    </>
  );
}
