import type { Metadata } from "next";
import { Manifesto } from "@/components/home/manifesto";
import { OpenOnScroll } from "@/components/motion/immersive";
import { BookingBand, CoachingHero, ExamChips, ExamKinetics, Faq, Formats, HowItWorks } from "@/components/sections/coaching";
import { StarStudents } from "@/components/sections/people";
import { ResultsGallery } from "@/components/sections/results-gallery";
import { StrateJeetSpotlight } from "@/components/sections/stratejeet-spotlight";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: "1:1 Coaching with Asit Sir | IITian's Chinmay Academy, Vadodara",
  description:
    "One-on-one JEE, NEET, Board and Olympiad coaching with Asit Godbole (B.Tech and M.Tech, IIT Kharagpur) in Vadodara and online. Book a free 15-minute discovery call.",
  alternates: { canonical: "/" },
};

/**
 * Coaching leads in the hero; the StrateJEET band follows it; results close the page.
 * The home page is the immersive one: a pinned hero that shrinks away, sections that open out of a window,
 * a sideways "how it works", a dealt deck of star students and scroll-driven type.
 */
export default function HomePage() {
  return (
    <>
      <CoachingHero />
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
