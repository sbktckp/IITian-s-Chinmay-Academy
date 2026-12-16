import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Refund and cancellation policy of IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Policy",
    title: ["Refunds and", "cancellations"],
    sub: "For recorded courses and the academic consultancy",
  });
}
