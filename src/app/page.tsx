import type { Metadata } from "next";
import { Manifesto } from "@/components/home/manifesto";
import { BookingBand, CoachingHero, ExamChips, Faq, Formats, HowItWorks } from "@/components/sections/coaching";
import { StarStudents } from "@/components/sections/people";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: "One-on-One JEE, NEET & Board Coaching in Vadodara",
  description:
    "Personal one-on-one coaching and small, limited batches for JEE, NEET, Boards and Olympiads in Vadodara and online. Founded by an IIT Kharagpur alumnus. Book a free discovery call.",
  alternates: { canonical: "/" },
};

/** One story, one action: personal coaching, and a free discovery call to try it. */
export default function HomePage() {
  return (
    <>
      <CoachingHero />
      <Formats />
      <HowItWorks />
      <StarStudents />
      <ExamChips />
      <Manifesto />
      <Testimonials />
      <Faq />
      <BookingBand />
    </>
  );
}
