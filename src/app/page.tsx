import type { Metadata } from "next";
import { Manifesto } from "@/components/home/manifesto";
import { OpenOnScroll } from "@/components/motion/immersive";
import { BookingBand, CoachingHero, ExamChips, ExamKinetics, Faq, Formats, HowItWorks } from "@/components/sections/coaching";
import { StarStudents } from "@/components/sections/people";
import { ResultsGallery } from "@/components/sections/results-gallery";
import { StrateJeetSpotlight } from "@/components/sections/stratejeet-spotlight";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: "StrateJEET JEE Strategy Session & 1:1 Coaching in Vadodara",
  description:
    "StrateJEET: how to attempt the JEE paper, plan the final days and stay calm, from an IIT Kharagpur alumnus, for ₹149. Plus one-on-one JEE, NEET, Board and Olympiad coaching in Vadodara and online.",
  alternates: { canonical: "/" },
};

/**
 * StrateJEET leads for now: the hero and the band below it sell it; coaching follows; results close the page.
 * The home page is the immersive one: a pinned hero that shrinks away, sections that open out of a window,
 * a sideways "how it works", a dealt deck of star students and scroll-driven type.
 */
export default function HomePage() {
  return (
    <>
      <CoachingHero variant="stratejeet" />
      <OpenOnScroll>
        <StrateJeetSpotlight />
      </OpenOnScroll>
      <Formats />
      <HowItWorks />
      <StarStudents />
      <ExamKinetics />
      <ExamChips />
      <Manifesto />
      <Testimonials />
      <Faq />
      <OpenOnScroll>
        <BookingBand />
      </OpenOnScroll>
      <ResultsGallery />
    </>
  );
}
