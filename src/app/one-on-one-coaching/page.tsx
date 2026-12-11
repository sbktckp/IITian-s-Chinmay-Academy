import type { Metadata } from "next";
import { OpenOnScroll } from "@/components/motion/immersive";
import { BookingBand, CoachingHero, Faq, Formats, HowItWorks, coachingFaqs } from "@/components/sections/coaching";
import { StarStudents } from "@/components/sections/people";
import { Testimonials } from "@/components/sections/testimonials";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: "One-on-One Coaching for JEE, NEET & Boards | Free Discovery Call",
  description:
    "Personal one-on-one coaching in Vadodara and online for JEE, NEET, board exams and Olympiads. Your own mentor, your own plan, flexible timings. Book a free 15-minute discovery call or a full academic consultancy.",
  alternates: { canonical: "/one-on-one-coaching" },
};

/** The page ads and every "book" button point to: the form is one tap away. */
export default function OneOnOnePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: coachingFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
      <CoachingHero onPage />
      <OpenOnScroll>
        <BookingBand />
      </OpenOnScroll>
      <Formats />
      <HowItWorks />
      <StarStudents />
      <Testimonials />
      <Faq />
    </>
  );
}
