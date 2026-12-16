import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Privacy policy of IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Policy",
    title: ["Privacy Policy"],
    sub: "How we collect, use and protect personal data",
  });
}
