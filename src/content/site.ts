export const site = {
  name: "IITian's Chinmay Academy",
  tagline: "Excellence in Education",
  founded: 2017,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.iitianschinmayacademy.in",
  description:
    "IITian's Chinmay Academy offers JEE Main, JEE Advanced, NEET, BITSAT and Olympiad coaching in Vadodara with experienced faculty, regular tests and personalized guidance.",
  phone: "+918849189845",
  phoneDisplay: "+91 88491 89845",
  phoneAlt: "+917227802444",
  phoneAltDisplay: "+91 72278 02444",
  email: "asitgodbole@gmail.com",
  addressShort: "SF-9 & 10, Shivalay 2, Vasna Rd, Tandalja, Vadodara – 390007",
  address:
    "SF-9 & 10, Shivalay 2, Vasna Rd, above Kheteshwar, opposite HP petrol pump, Ashwamegh Nagar, Tandalja, Vadodara, Gujarat 390007",
  locality: "Vasna Road",
  maps: {
    topbar: "https://maps.app.goo.gl/zzcNYPC3EBMPBHsj8",
    footer: "https://maps.app.goo.gl/bwLXLqYeSKrNx5iQ6",
    contact: "https://maps.app.goo.gl/QCX8LamQiFbAer9J8",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5645653778297!2d73.1512974!3d22.294478500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc627466c6f6f%3A0x14618268b3ad7ac0!2sIITians%20Chinmay%20Academy%20%E2%80%93%20IIT%20JEE%20Coaching%20in%20Vadodara!5e0!3m2!1sen!2sin!4v1772173229214!5m2!1sen!2sin",
  },
  social: {
    instagram: "https://www.instagram.com/iitians.chinmay.academy/",
    facebook: "https://www.facebook.com/p/IITians-Chinmay-Academy-100083395326058/",
    youtube: "https://youtube.com/@iitianschinmayacademy9559",
  },
} as const;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.phone.replace("+", "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The page every "book" button leads to, so the visitor always lands on the two booking options. */
export const bookingHref = "/one-on-one-coaching#book";
export const bookingLabel = "Book a 1:1 session";

/** The two ways to book a one-on-one session. */
export const booking = {
  discovery: {
    minutes: 15,
    /** Google Calendar appointment page: the student picks a slot there. */
    url: "https://calendar.app.google/BQx5yBTxdpB25pKW7",
  },
  consultancy: {
    pricePaise: 149900,
    /** How soon the team promises to confirm the slot after it is sent. */
    replyHours: 12,
    timeWindows: ["Morning (9 am – 12 pm)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)"],
    modes: ["Online (video call)", "At the centre (Vadodara)"],
  },
} as const;

/**
 * Our own Google OAuth client (Google Cloud project "chinmay-academy-website").
 * A client ID is public by design: Google's button sends it from every visitor's
 * browser. The client secret is not here; it lives only in Supabase.
 */
export const googleClientId = "390580056494-9v7khgaenp8287p0af5fpati7ddvlt30.apps.googleusercontent.com";

/** Exams we coach for, offered one-on-one or in a small batch. */
export const courseLinks = [
  { href: "/jee-coaching-in-vadodara", label: "JEE Main & Advanced", note: "IITs, NITs and IIITs" },
  { href: "/neet-coaching-in-vadodara", label: "NEET (Medical)", note: "MBBS, BDS and more" },
  { href: "/foundation-classes-in-vadodara", label: "Boards & Foundation", note: "Class 6 to 12" },
];

/** StrateJEET, the recorded JEE strategy session: the site's main offer for now. */
export const stratejeet = {
  href: "/courses/stratejeet",
  /** For promos on static pages; checkout always charges the price stored with the course. */
  price: "₹149",
  points: ["How to attempt the paper", "How to plan the final days", "A calm, clear mind"],
} as const;

/** The first two sit before the Exams menu in the top bar; `highlight` is shown as the filled pill. */
export const navLinks: { href: string; label: string; highlight?: boolean }[] = [
  { href: "/one-on-one-coaching", label: "1:1 Mentorship", highlight: true },
  { href: stratejeet.href, label: "StrateJEET" },
  { href: "/about-us", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Kept out of the top bar so it stays short; listed in the footer. */
export const moreLinks = [
  { href: "/gallery", label: "Results & Gallery" },
  { href: "/videos", label: "Free Videos" },
  { href: "/blog", label: "Blog" },
];
