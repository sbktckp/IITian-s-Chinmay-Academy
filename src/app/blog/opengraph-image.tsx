import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Blog of IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Blog",
    title: ["Study smarter", "for JEE & NEET"],
    accent: 1,
    sub: "Exam strategy, study habits and staying calm",
    photo: "one-to-one",
    titleSize: 72,
  });
}
