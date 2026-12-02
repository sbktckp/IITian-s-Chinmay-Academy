import { site } from "@/content/site";
import { posts } from "@/lib/blog";
import { getCourses } from "@/lib/courses";

export const revalidate = 3600;

/** A plain-text summary for AI assistants and answer engines (https://llmstxt.org). */
export async function GET() {
  const courses = (await getCourses().catch(() => [])).filter((c) => !c.isSample);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a coaching institute in Vadodara, Gujarat, founded in ${site.founded}. It prepares students for IIT-JEE (Main and Advanced), NEET, BITSAT and Olympiads, and runs foundation classes for school students.`,
    "",
    "## Key facts",
    "",
    `- Name: ${site.name}`,
    `- Location: ${site.address}`,
    `- Phone: ${site.phoneDisplay}`,
    `- Website: ${site.url}`,
    "- Language: English (India)",
    "",
    "## Programmes",
    "",
    `- [JEE coaching in Vadodara](${site.url}/jee-coaching-in-vadodara): IIT-JEE Main and Advanced preparation guided by IITians.`,
    `- [NEET coaching in Vadodara](${site.url}/neet-coaching-in-vadodara): NEET preparation for medical entrance.`,
    `- [Foundation classes in Vadodara](${site.url}/foundation-classes-in-vadodara): foundation courses for school students.`,
    "",
    "## Online video courses",
    "",
    `- [Video courses](${site.url}/courses): recorded courses students buy once and watch from a dashboard.`,
    ...courses.map((c) => `- [${c.title}](${site.url}/courses/${c.slug}): ${c.subtitle}`),
    "",
    "## Learn more",
    "",
    `- [About us](${site.url}/about-us)`,
    `- [Contact and enquiries](${site.url}/contact)`,
    `- [Gallery](${site.url}/gallery)`,
    `- [Videos](${site.url}/videos)`,
    `- [Blog](${site.url}/blog)`,
    "",
    "## Blog articles",
    "",
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
