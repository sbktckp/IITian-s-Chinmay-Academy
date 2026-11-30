import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = { title: "Refund and Cancellation Policy", robots: { index: false } };

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund and Cancellation Policy"
      sections={[
        ["Video courses", "[To be decided by the academy.] For example: a full refund within 7 days of purchase if no paid lesson has been watched."],
        ["Duplicate or failed payments", "If you are charged twice, or charged without receiving access, contact us. Verified amounts are returned to the original payment method."],
        ["Delivery", "Courses are digital. Access is given online in your student dashboard once payment is confirmed; nothing is shipped."],
        ["How to ask for a refund", "Email or call us with your name, account email and Razorpay payment ID."],
      ]}
    />
  );
}
