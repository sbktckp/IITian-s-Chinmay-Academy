import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About IITian's Chinmay Academy and founder Asit Godbole";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "About the academy",
    title: ["Learning that", "feels personal."],
    accent: 1,
    sub: "Founded in 2017 by Asit Godbole, IIT Kharagpur",
    photo: "asit",
  });
}
