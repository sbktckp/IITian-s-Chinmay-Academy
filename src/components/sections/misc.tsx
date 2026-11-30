import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { LogoOutline } from "@/components/mark/logo-outline";
import { Scribble } from "@/components/motion/extras";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { CourseCard } from "@/components/store/course-card";
import { WhatsAppIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section";
import { YouTube } from "@/components/ui/youtube";
import { documentary, studentReviews } from "@/content/media";
import { photos } from "@/content/photos";
import { site, whatsappUrl } from "@/content/site";
import { getCourses } from "@/lib/courses";

export function Documentary() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="The documentary"
            title="A Class Apart"
            intro="Step inside IITian's Chinmay Academy and see how our students learn, play and grow together."
          />
          <a href={`https://www.youtube.com/watch?v=${documentary.id}`} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0">
            <YouTubeIcon />
            Watch on YouTube
          </a>
        </div>
        <Reveal y={60} className="mt-14">
          <YouTube id={documentary.id} title={documentary.title} poster={photos.outdoor.src} large />
        </Reveal>
      </div>
    </section>
  );
}

export function StudentReviews() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Student Reviews" title="Hear it from the students" />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {studentReviews.map((v, i) => (
            <Reveal as="li" key={v.id} delay={i * 0.12} className={i === 1 ? "lg:mt-14" : ""}>
              <YouTube id={v.id} title={v.title} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function FeaturedVideoCourses() {
  const courses = await getCourses();
  if (!courses.length) return null;
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading align="left" eyebrow="Video courses" title="Learn at your own pace" intro="Buy a course once and watch the lessons from your student dashboard." />
          <Link href="/courses" className="btn-brand shrink-0">
            All video courses
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.12}>
              <CourseCard course={c} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EnquiryBand() {
  return (
    <section className="section relative overflow-hidden bg-brand-700 text-white">
      {/* Ruled-paper lines, like a notebook page. */}
      <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_43px,rgb(255_255_255/0.09)_43px_44px)]" />
      <LogoOutline className="absolute -bottom-24 left-[28%] hidden h-[44rem] w-auto text-white/15 lg:block" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow !text-sun-400">Admissions</p>
          <h2 className="mt-7 text-5xl leading-[0.98] font-semibold sm:text-7xl lg:text-[5.6rem]">
            <SplitText text="Come with your doubts." />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-lg text-lg leading-8 text-white/75">
              Share your details and our team will reach out. You can also call or message us directly.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`tel:${site.phone}`} className="btn-ghost-light">
                <Phone className="size-4" aria-hidden />
                {site.phoneDisplay}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <WhatsAppIcon />
                WhatsApp us
              </a>
            </div>
          </Reveal>
        </div>
        <div className="relative">
          <p aria-hidden className="hand absolute -top-14 right-4 -rotate-3 text-4xl text-sun-400">
            ask about a free demo class
            <Scribble shape="arrow" className="absolute top-8 -right-6 h-10 w-12 text-sun-400" delay={0.8} />
          </p>
          <Reveal delay={0.15} y={50}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
