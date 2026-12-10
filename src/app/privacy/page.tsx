import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How IITian's Chinmay Academy collects, uses and protects personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        [
          "What we collect",
          "The details you give us: the student's name, mobile number, class and goal, and, if you provide it, an email address. For a student account we keep the account email and purchases. For the academic consultancy we also keep your preferred date, time, mode and any note you add. We do not see or store card, UPI or bank details; Razorpay handles those.",
        ],
        [
          "Why we use it",
          "To reply to enquiries, arrange discovery calls and consultancy sessions, run your student account, deliver courses you buy, handle refunds, and meet our accounting and legal obligations. We contact you only about your enquiry, booking or purchase unless you ask to hear about our programmes.",
        ],
        [
          "Calls and WhatsApp messages",
          "When you book or enquire, we may call you or send you WhatsApp messages about that booking, such as a confirmation or a reminder. You can ask us to stop at any time.",
        ],
        [
          "Who processes it for us",
          "Vercel (website hosting), Supabase (database and accounts, hosted in Mumbai), Razorpay (payments), Bunny (video streaming), Google Calendar (discovery call bookings) and WhatsApp (messages). They process data only to provide their service to us. The website may use Google and Meta advertising tools to measure how many people enquire.",
        ],
        [
          "How long we keep it",
          "Enquiries and bookings are kept for up to 2 years, then deleted. Payment and invoice records are kept for as long as Indian tax law requires. Account data is kept while your account is open.",
        ],
        [
          "Students under 18",
          "A parent or guardian should submit details and make payments on behalf of a child, and can ask us to see, correct or delete the child's data.",
        ],
        [
          "Your rights",
          "You can ask us to show you, correct or delete your personal data, or to stop contacting you. Contact us using the details below and we will respond within 30 days.",
        ],
      ]}
    />
  );
}
