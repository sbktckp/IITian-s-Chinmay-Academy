import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Class 11 and 12 Science foundation classes in Vadodara";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Boards & Foundation",
    title: ["Strong basics,", "calm exams."],
    accent: 1,
    sub: "Class 11 & 12 Science for Boards, JEE, NEET and GUJCET",
    photo: "foundation",
  });
}
