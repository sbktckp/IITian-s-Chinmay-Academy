import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Contact IITian's Chinmay Academy, Vadodara";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Contact us",
    title: ["Come and", "say hello."],
    accent: 1,
    sub: "Vasna Road, Tandalja, Vadodara",
    pill: ["Call", "+91 88491 89845"],
    photo: "celebration",
  });
}
