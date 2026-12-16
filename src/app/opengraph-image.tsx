import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "One-on-one coaching with Asit sir at IITian's Chinmay Academy, Vadodara";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    badge: "1:1 coaching · Vadodara & online",
    title: ["One student.", "One mentor.", "Asit sir."],
    accent: 2,
    sub: "IIT Kharagpur · B.Tech + M.Tech",
    pill: ["Free", "15-minute discovery call"],
    photo: "asit",
    titleSize: 72,
  });
}
