import type { NextConfig } from "next";
import { cityRedirects } from "./legacy-redirects";

const MISSING_BLOG_SLUGS = [
  "how-personalized-mentorship-helps-students",
  "why-concept-based-learning-matters",
  "vision-iitians-chinmay-academy",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    // Optimised copies are kept for 31 days.
    minimumCacheTTL: 2_678_400,
  },
  async redirects() {
    return [
      ...cityRedirects,
      // URLs listed in the old sitemap that never resolved to a page.
      { source: "/iit-jee", destination: "/jee-coaching-in-vadodara", permanent: true },
      { source: "/neet", destination: "/neet-coaching-in-vadodara", permanent: true },
      { source: "/FoundationHero", destination: "/foundation-classes-in-vadodara", permanent: true },
      ...MISSING_BLOG_SLUGS.map((slug) => ({ source: `/blog/${slug}`, destination: "/blog", permanent: false })),
    ];
  },
  async headers() {
    return [
      {
        // Photos are cached for a day, then refreshed in the background for a week.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
