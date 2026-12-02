import { BookOpen, CircleHelp, Layers, Map, NotebookPen, Target, TrendingUp, Waypoints } from "lucide-react";
import type { Metadata } from "next";
import { CallBox, FeatureCards, Photo, ProgrammeHero, Split, Steps } from "@/components/course-page/blocks";
import { BreadcrumbJsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "Class 11 & 12 Science Foundation Classes in Vadodara",
  description:
    "Class 11 and 12 Science coaching in Vadodara for Boards, JEE, NEET and GUJCET with personalised guidance, doubt solving and regular tests.",
  alternates: { canonical: "/foundation-classes-in-vadodara" },
};

export default function FoundationPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Foundation Classes in Vadodara" }]} />
      <ProgrammeHero
        tag="Strong concepts · Class 11 & 12 Science"
        title="Class 11 & 12 Science Foundation"
        accent={["Science", "Foundation"]}
        images={[photos.celebration, photos.foundation]}
        sections={[
          ["landscape", "12th Science"],
          ["highlights", "Highlights"],
          ["guide", "Guide"],
          ["how", "How it works"],
        ]}
      >
        <p>
          Class <strong>11th and 12th Science</strong> are the most crucial years for students preparing for{" "}
          <strong>Boards, JEE and NEET</strong>. <strong>IITian’s Chinmay Academy</strong> provides a strong foundation programme focused
          on deep concept clarity and exam readiness.
        </p>
        <p>
          Our expert faculty offers <strong>personalized one-to-one guidance</strong> in{" "}
          <strong>Physics, Chemistry, Mathematics / Biology</strong>, ensuring NCERT mastery, numerical practice and strategic
          preparation for competitive exams.
        </p>
      </ProgrammeHero>

      <section id="landscape" className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Academic year 2025–2026"
            title="12th Science Coaching in Vadodara"
            intro="The 12th grade is the final and most crucial year for Science students, determining success in Board Exams and entrance tests such as JEE, NEET and GUJCET. We provide a structured, result-oriented coaching approach."
          />
          <h3 className="mt-14 text-center text-2xl font-semibold text-navy-900">Understanding the competitive landscape</h3>
          <FeatureCards
            items={[
              { Icon: TrendingUp, title: "Rising number of aspirants", text: "Increased interest in Science has significantly raised competition at board and entrance level." },
              { Icon: Layers, title: "Multiple exam formats", text: "Students prepare for boards while handling JEE, NEET and GUJCET." },
              { Icon: Waypoints, title: "Concept-based learning", text: "Exams focus on application-based questions, so strong understanding is essential." },
              { Icon: Map, title: "State and national challenges", text: "State tests such as GUJCET need targeted preparation alongside national exams." },
            ]}
          />
          <p className="reveal mx-auto mt-10 max-w-3xl text-center text-lg leading-8 text-muted">
            Our <strong className="text-ink">12th Science coaching programme</strong> combines IITian-led mentorship, personalized
            guidance, regular assessments and exam-focused strategies.
          </p>
        </div>
      </section>

      <section id="highlights">
        <div className="section bg-ink">
          <div className="container-x">
            <SectionHeading light title="Course Highlights" />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  Icon: BookOpen,
                  title: "Comprehensive Subject Coverage",
                  text: "In-depth coverage of Physics, Chemistry and Mathematics aligned with the CBSE / GSEB curriculum for strong fundamentals and board readiness.",
                },
                { Icon: Target, title: "Competitive Exam Modules", text: "Intensive preparation modules for JEE Main, JEE Advanced, BITSAT and other engineering entrance examinations." },
                { Icon: CircleHelp, title: "Doubt Clearing Sessions", text: "Regular doubt-solving and revision sessions to strengthen conceptual clarity and boost confidence." },
                { Icon: NotebookPen, title: "Frequent Testing", text: "Chapter-wise tests, periodic assessments and mock exams to track performance and improve results." },
              ].map(({ Icon, title, text }) => (
                <li key={title} className="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-flame-500 to-sun-400 text-navy-950">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-white/60">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Split id="guide" title="A Complete Guide to Class 11 & 12 Science Preparation" aside={<Photo photo={photos.doubtSolving} />}>
        <p>
          <strong>Class 11 and Class 12 Science</strong> form the foundation for success in <strong>Board Exams</strong> as well as{" "}
          <strong>JEE, NEET and GUJCET</strong>. These two years demand conceptual clarity, disciplined study habits and a structured
          preparation strategy.
        </p>
        <p>
          We help students and parents manage the vast syllabus, balance school academics with competitive exam preparation, and develop
          the problem-solving skills essential for high performance in both.
        </p>
      </Split>

      <Steps intro="In three easy steps your child gets access to expert IITian mentors and personalised learning." />
      <CallBox text="Speak directly with our academic experts to discuss your child’s preparation needs." />
    </>
  );
}
