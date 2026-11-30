import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = { title: "Terms and Conditions", robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      sections={[
        ["Using this website", "By using this website or buying a course you agree to these terms. If you are under 18, a parent or guardian must agree and make the purchase."],
        ["Video courses", "A purchase gives one student a personal, non-transferable right to watch the course. Sharing logins, recording, downloading or redistributing lessons is not allowed and may end access without a refund."],
        ["Payments", "Prices are shown in Indian rupees. Payments are processed by Razorpay; we do not store card or bank details."],
        ["Results", "Examination results depend on many factors. Past student results are not a guarantee of future performance."],
        ["Governing law", "These terms are governed by the laws of India, with the courts of Vadodara, Gujarat having jurisdiction."],
      ]}
    />
  );
}
