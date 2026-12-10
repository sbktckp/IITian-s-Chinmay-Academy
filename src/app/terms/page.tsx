import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the IITian's Chinmay Academy website, buying recorded courses and booking sessions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      sections={[
        [
          "Using this website",
          "By using this website, booking a session or buying a course you agree to these terms. If you are under 18, a parent or guardian must agree to them and make any payment.",
        ],
        [
          "Recorded courses",
          "A purchase gives one student a personal, non-transferable right to watch the course online. Sharing your login, recording, downloading or redistributing lessons is not allowed and may end access without a refund.",
        ],
        [
          "Discovery call",
          "The 15-minute discovery call is free and carries no obligation. It is booked through our Google Calendar booking page.",
        ],
        [
          "Academic consultancy",
          "The academic consultancy is a paid one-on-one session costing ₹1,499. After payment you send a preferred date and time; the session is confirmed only when our team contacts you, which we aim to do within 12 hours. Rescheduling and refunds follow our Refund and Cancellation Policy. Advice given in the session is guidance only.",
        ],
        [
          "Payments",
          "Prices are in Indian rupees and include any applicable taxes. Payments are processed securely by Razorpay; we do not store card, UPI or bank details.",
        ],
        [
          "Results",
          "Examination results depend on many factors, including the student's own effort. Past student results are not a guarantee of future performance.",
        ],
        [
          "Changes",
          "We may update these terms, our prices or our services. The version on this page when you pay is the one that applies to your purchase.",
        ],
        ["Governing law", "These terms are governed by the laws of India, with the courts of Vadodara, Gujarat having jurisdiction."],
      ]}
    />
  );
}
