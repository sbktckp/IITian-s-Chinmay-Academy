import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Results and gallery of IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Results & gallery",
    title: ["Real students.", "Real moments."],
    accent: 1,
    sub: "Classes, activities and student results in Vadodara",
    photo: "outdoor",
  });
}
