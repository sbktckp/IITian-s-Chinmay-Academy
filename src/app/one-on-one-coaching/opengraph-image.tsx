import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Book a one-on-one session with Asit sir";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "1:1 mentorship",
    title: ["Your own mentor,", "your own plan."],
    accent: 1,
    sub: "JEE, NEET, Boards and Olympiads, one-on-one",
    pill: ["Free", "15-minute discovery call"],
    photo: "one-to-one",
    titleSize: 70,
  });
}
