import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about-us",
    "/jee-coaching-in-vadodara",
    "/neet-coaching-in-vadodara",
    "/foundation-classes-in-vadodara",
    "/courses",
    "/gallery",
    "/blog",
    "/videos",
    "/contact",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(`${p.date} UTC`),
    })),
  ];
}
