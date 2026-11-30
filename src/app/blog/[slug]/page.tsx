import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCover } from "@/components/blog/cover";
import { RichText } from "@/components/blog/rich-text";
import { ContactForm } from "@/components/forms/contact-form";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/section";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { getPost, posts, type Block } from "@/lib/blog";
import { slugify } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.seoTitle, description: post.description, url, images: [photos.doubtSolving.src] },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.description, images: [photos.doubtSolving.src] },
  };
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugify(block.text)} className="pt-6 text-2xl leading-snug font-semibold text-navy-900 sm:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="pt-2 text-xl font-semibold text-navy-900">{block.text}</h3>;
    case "p":
      return (
        <p>
          <RichText html={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`space-y-2 pl-6 marker:font-bold marker:text-flame-600 ${block.type === "ul" ? "list-disc" : "list-decimal"}`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <RichText html={item} />
            </li>
          ))}
        </List>
      );
    }
  }
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const headings = post.blocks.flatMap((b) => (b.type === "h2" ? [b.text] : []));
  const recent = posts.filter((p) => p.slug !== post.slug).slice(0, 5);

  return (
    <>
      {/* Fills as the article is read. */}
      <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-[55] h-1 origin-left scale-x-0 bg-flame-500" />
      <PageHero title={post.title} intro={`${post.date} · ${post.readingMinutes} min read`} crumbs={[{ label: "Blog", href: "/blog" }, { label: "Article" }]} />
      <div className="container-x grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
          <PostCover slug={post.slug} index={posts.indexOf(post)} className="aspect-[16/9] rounded-2xl" />

          {headings.length > 2 && (
            <details className="card mt-8 p-5" open>
              <summary className="cursor-pointer text-lg font-semibold text-navy-900">In this article</summary>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
                {headings.map((h, i) => (
                  <li key={i}>
                    <a href={`#${slugify(h)}`} className="text-brand-700 hover:underline">
                      {h}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <div className="prose-body mt-8">
            {post.blocks.map((block, i) => (
              <ArticleBlock key={i} block={block} />
            ))}
          </div>

          {post.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-3xl font-semibold text-navy-900">Frequently Asked Questions</h2>
              <div className="mt-6 space-y-3">
                {post.faqs.map((f) => (
                  <details key={f.q} className="card group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                      {f.q}
                      <Plus className="size-5 shrink-0 text-flame-600 transition group-open:rotate-45" aria-hidden />
                    </summary>
                    <p className="mt-3 leading-7 text-muted">
                      <RichText html={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6">
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-navy-900">Recent posts</h2>
            <ul className="mt-4 space-y-4">
              {recent.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex gap-3">
                    <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-lg bg-paper font-display text-lg font-bold text-brand-700">
                      {String(posts.indexOf(p) + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="line-clamp-2 text-sm font-bold group-hover:text-brand-700">{p.title}</span>
                      <span className="mt-1 block text-xs text-muted">{p.date}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-24">
            <ContactForm heading="Need guidance?" />
          </div>
        </aside>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${site.url}${photos.doubtSolving.src}`,
          datePublished: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
          author: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
        }}
      />
      {post.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a.replace(/<[^>]+>/g, "") },
            })),
          }}
        />
      )}
    </>
  );
}
