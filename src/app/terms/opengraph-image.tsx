import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Terms and conditions of IITian's Chinmay Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "Policy",
    title: ["Terms and", "Conditions"],
    sub: "The terms for using this website and its courses",
  });
}
