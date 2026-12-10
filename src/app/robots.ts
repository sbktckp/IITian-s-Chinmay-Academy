import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const privatePaths = ["/api/", "/admin", "/auth/", "/dashboard", "/learn/", "/login"];

/** Search and AI answer engines may read the public pages; they are named so the intent is explicit. */
const crawlers = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      ...crawlers.map((userAgent) => ({ userAgent, allow: "/", disallow: privatePaths })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
