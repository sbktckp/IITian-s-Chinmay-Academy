import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { posts } from "@/lib/blog";
import { getCourses } from "@/lib/courses";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "",
    "/one-on-one-coaching",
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
  const courses = (await getCourses().catch(() => [])).filter((c) => !c.isSample);
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...courses.map((c) => ({ url: `${site.url}/courses/${c.slug}` })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(`${p.date} UTC`),
    })),
  ];
}
