import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "NEET coaching in Vadodara";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "NEET (Medical)",
    title: ["NEET coaching", "in Vadodara"],
    accent: 0,
    sub: "Personal guidance, doubt solving and regular tests",
    pill: ["Free", "Demo class"],
    photo: "board",
  });
}
