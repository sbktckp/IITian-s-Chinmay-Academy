import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "Refunds and cancellations for recorded courses and the academic consultancy at IITian's Chinmay Academy.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund and Cancellation Policy"
      sections={[
        [
          "Recorded courses (such as StrateJEET)",
          "Recorded courses are digital and unlock immediately after payment, so a purchase cannot be cancelled once it is complete. We give a full refund if you were charged but the course did not unlock, if you were charged more than once for the same course, or if a technical problem on our side stops you from watching and we cannot fix it within 7 days of you telling us.",
        ],
        [
          "Free discovery call",
          "The 15-minute discovery call is free. You can cancel or reschedule it at any time from the calendar invitation, or by calling or messaging us.",
        ],
        [
          "Academic consultancy (₹1,499)",
          "After you pay and send your preferred date and time, our team contacts you within 12 hours to confirm the session. You can reschedule once at no cost if you tell us at least 24 hours before the confirmed time. If you cancel at least 24 hours before the confirmed time, you get a full refund. Cancellations within 24 hours of the session, or not attending it, are not refunded. If we cannot offer you a session within 7 days of your preferred date, or if we cancel, you get a full refund.",
        ],
        [
          "Duplicate or failed payments",
          "If money was taken from your account but the payment failed, it is usually returned automatically by your bank within 5 to 7 working days. If you are charged twice, contact us and we will refund the extra payment.",
        ],
        [
          "How refunds are paid",
          "Approved refunds are made to the original payment method through Razorpay, normally within 5 to 7 working days of approval. The time your bank takes to show the amount may vary.",
        ],
        [
          "Delivery",
          "All our paid products are services or digital content. Courses are delivered online in your student dashboard as soon as payment is confirmed, and consultancy sessions are held online or at our Vadodara centre at the confirmed time. Nothing is shipped.",
        ],
        [
          "How to ask for a refund or cancel",
          "Call or WhatsApp us, or email us, with the student's name, the phone number or account email used, and the Razorpay payment ID from your receipt.",
        ],
      ]}
    />
  );
}
