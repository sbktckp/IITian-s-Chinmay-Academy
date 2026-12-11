import type { Metadata } from "next";
import { Manifesto } from "@/components/home/manifesto";
import { BookingBand, CoachingHero, ExamChips, Faq, Formats, HowItWorks } from "@/components/sections/coaching";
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

/** StrateJEET leads for now: the hero and the band below it sell it; coaching follows; results close the page. */
export default function HomePage() {
  return (
    <>
      <CoachingHero variant="stratejeet" />
      <StrateJeetSpotlight />
      <Formats />
      <HowItWorks />
      <StarStudents />
      <ExamChips />
      <Manifesto />
      <Testimonials />
      <Faq />
      <BookingBand />
      <ResultsGallery />
    </>
  );
}
