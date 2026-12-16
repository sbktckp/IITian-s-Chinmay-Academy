import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Free videos from IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Free videos",
    title: ["Watch, learn,", "revise."],
    accent: 1,
    sub: "Videos from the academy, free to watch",
    photo: "online",
  });
}
