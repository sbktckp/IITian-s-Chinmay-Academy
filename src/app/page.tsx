import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ExamBand, Manifesto } from "@/components/home/manifesto";
import { MarkSection } from "@/components/mark/mark-section";
import { CoursesOffered } from "@/components/sections/courses-offered";
import { ExamIndex } from "@/components/sections/exam-index";
import { LifeReel } from "@/components/sections/life";
import { Documentary, EnquiryBand, FeaturedVideoCourses, StudentReviews } from "@/components/sections/misc";
import { StarStudents, Teachers } from "@/components/sections/people";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyChoose } from "@/components/sections/why-choose";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export const revalidate = 300; // picks up new video courses

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExamBand />
      <Manifesto />
      <MarkSection />
      <CoursesOffered />
      <ExamIndex />
      <Documentary />
      <WhyChoose />
      <StarStudents />
      <Teachers />
      <LifeReel />
      <FeaturedVideoCourses />
      <StudentReviews />
      <Testimonials />
      <EnquiryBand />
    </>
  );
}
