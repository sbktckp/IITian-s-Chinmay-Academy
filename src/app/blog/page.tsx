import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostCover } from "@/components/blog/cover";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/ui/section";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: JEE, NEET and Study Tips",
  description: "Study strategies and exam guidance for JEE, NEET, BITSAT and board students from IITian's Chinmay Academy.",
  alternates: { canonical: "/blog" },
};

const Meta = ({ date, minutes }: { date: string; minutes: number }) => (
  <p className="text-[11px] font-bold tracking-[0.2em] text-flame-600 uppercase">
    {date} · {minutes} min read
  </p>
);

export default function BlogPage() {
  const [latest, ...rest] = posts;
  return (
    <>
      <PageHero title="Our Blogs" intro="Practical advice on exam preparation, study habits and choosing the right path." crumbs={[{ label: "Blog" }]} />
      <section className="section !pt-16">
        <div className="container-x">
          <Reveal>
            <Link href={`/blog/${latest.slug}`} className="group grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
              <PostCover slug={latest.slug} index={0} className="aspect-[4/3] rounded-2xl sm:aspect-[16/10]" />
              <div>
                <Meta date={latest.date} minutes={latest.readingMinutes} />
                <h2 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl">{latest.title}</h2>
                <p className="mt-5 text-lg leading-8 text-muted">{latest.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                  <span className="link-line">Read article</span>
                  <ArrowRight className="size-4 transition duration-500 group-hover:translate-x-2" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>

          <ul className="mt-20 grid gap-x-6 gap-y-14 border-t border-ink/20 pt-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.1}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col">
                  <PostCover slug={p.slug} index={i + 1} className="aspect-[4/3] rounded-2xl transition duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:shadow-lift" />
                  <div className="mt-6">
                    <Meta date={p.date} minutes={p.readingMinutes} />
                    <h2 className="mt-3 text-2xl leading-snug font-semibold">
                      <span className="link-line">{p.title}</span>
                    </h2>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-muted">{p.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
