import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = { title: "Privacy Policy", robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["What we collect", "Details you give us in enquiry forms (name, mobile number, class and, for demo bookings, email and address), your account email, and your purchase records."],
        ["Why we collect it", "To answer enquiries, run your student account, deliver purchased courses, meet accounting obligations and, if you agree, send updates about our programmes."],
        ["Who processes it", "Our hosting, database, payment (Razorpay) and video providers process data for us. The website may use Google and Meta advertising tools to measure enquiries."],
        ["Students under 18", "Parents or guardians should submit details on behalf of children and can ask us to delete them."],
        ["Your choices", "Contact us to see, correct or delete your personal data, or to stop receiving messages."],
      ]}
    />
  );
}
