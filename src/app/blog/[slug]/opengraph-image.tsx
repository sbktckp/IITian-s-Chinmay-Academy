import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/blog";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "An article from the IITian's Chinmay Academy blog";
export const size = ogSize;
export const contentType = ogContentType;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  // Some titles end with the academy's name; the card already shows it.
  const title = post.title.split(/ \| | by IITian's/)[0];
  return ogImage({
    badge: "From the blog",
    title: [title],
    sub: `${post.readingMinutes} min read`,
    photo: "doubt",
    titleSize: title.length > 55 ? 50 : 60,
  });
}
