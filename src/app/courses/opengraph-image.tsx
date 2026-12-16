import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Recorded courses from IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Recorded courses",
    title: ["Learn at your", "own pace."],
    accent: 1,
    sub: "Strategy sessions by an IIT Kharagpur alumnus",
    photo: "board",
  });
}
