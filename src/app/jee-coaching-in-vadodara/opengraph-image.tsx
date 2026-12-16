import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "JEE Main and Advanced coaching in Vadodara";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "JEE Main & Advanced",
    title: ["IIT-JEE coaching", "in Vadodara"],
    accent: 0,
    sub: "One-to-one mentorship, mock tests and doubt solving",
    pill: ["1:1", "Mentored by IITians"],
    photo: "doubt",
    titleSize: 70,
  });
}
