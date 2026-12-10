import { Check, Lock, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { StrateJeetPage } from "@/components/course-page/stratejeet";
import { BuyButton } from "@/components/store/buy-button";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/section";
import { site } from "@/content/site";
import { getUser } from "@/lib/auth";
import { getCourse, getEnrolledCourseIds } from "@/lib/courses";
import { rupees } from "@/lib/format";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ buy?: string }> };

/** A course's share image, if one has been made: public/media/courses/<slug>-og.jpg (1200×630). */
const shareImage = (slug: string) => {
  const path = `/media/courses/${slug}-og.jpg`;
  return existsSync(join(process.cwd(), "public", path)) ? path : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug);
  if (!course) return {};
  const og = shareImage(course.slug);
  const title = course.slug === "stratejeet" ? `StrateJEET: JEE Exam Strategy Session for ${rupees(course.pricePaise)}` : course.title;
  return {
    title,
    description: course.subtitle,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title,
      description: course.subtitle,
      url: `/courses/${course.slug}`,
      images: [og ? { url: og, width: 1200, height: 630, alt: course.title } : course.thumbnail],
    },
    twitter: { card: "summary_large_image", title, description: course.subtitle, images: [og ?? course.thumbnail] },
    robots: course.isSample ? { index: false } : undefined,
  };
}

export default async function CoursePage({ params, searchParams }: Props) {
  const [course, user, query] = await Promise.all([params.then((p) => getCourse(p.slug)), getUser(), searchParams]);
  if (!course) notFound();
  const owned = user ? (await getEnrolledCourseIds(user.id)).has(course.id) : false;
  const modules = Map.groupBy(course.lessons, (l) => l.module);
  const autoBuy = query.buy === "1" && Boolean(user) && !owned;

  return (
    <>
      {!course.isSample && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: course.title,
            description: course.description || course.subtitle,
            url: `${site.url}/courses/${course.slug}`,
            image: `${site.url}${shareImage(course.slug) ?? course.thumbnail}`,
            inLanguage: "en-IN",
            provider: { "@type": "EducationalOrganization", name: site.name, url: site.url },
            offers: {
              "@type": "Offer",
              price: (course.pricePaise / 100).toFixed(2),
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: `${site.url}/courses/${course.slug}`,
            },
            hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
          }}
        />
      )}
      {course.slug === "stratejeet" ? (
        <StrateJeetPage course={course} owned={owned} signedIn={Boolean(user)} autoBuy={autoBuy} />
      ) : (
      <>
      <PageHero
        title={course.title}
        intro={course.subtitle}
        crumbs={[{ label: "Video Courses", href: "/courses" }, { label: course.category }]}
      />
      <div className="bg-paper py-12">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          <aside className="card overflow-hidden lg:sticky lg:top-24 lg:order-2">
            <div className="relative aspect-video bg-brand-50">
              <Image src={course.thumbnail} alt="" fill loading="eager" fetchPriority="high" sizes="(min-width:1024px) 360px, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              {owned ? (
                <>
                  <p className="mb-4 font-bold text-[#0f7a40]">You own this course.</p>
                  <Link href={`/learn/${course.slug}/${course.lessons[0]?.slug}`} className="btn-primary w-full">
                    Start learning
                  </Link>
                </>
              ) : (
                <>
                  <p className="mb-4 text-4xl font-semibold text-navy-900">{rupees(course.pricePaise)}</p>
                  <BuyButton
                    courseId={course.id}
                    autoStart={autoBuy}
                    label={user ? "Buy course" : "Sign in to buy"}
                    loginHref={user ? null : `/login?next=${encodeURIComponent(`/courses/${course.slug}?buy=1`)}`}
                  />
                  {course.isSample && <p className="mt-3 text-center text-xs text-muted">Sample listing with a placeholder price.</p>}
                </>
              )}
              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm">
                {course.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-flame-600" strokeWidth={3} aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted">
                By buying you accept our{" "}
                <Link href="/terms" className="underline">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="/refund-policy" className="underline">
                  refund policy
                </Link>
                .
              </p>
            </div>
          </aside>

          <div className="space-y-8">
            <section className="card p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-navy-900">About this course</h2>
              <p className="mt-4 text-[17px] leading-8 text-muted">{course.description}</p>
            </section>
            <section className="card p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-navy-900">Course content</h2>
              <p className="mt-1 text-sm text-muted">{course.lessons.length} lessons</p>
              {[...modules].map(([module, lessons]) => (
                <div key={module} className="mt-6">
                  <h3 className="font-semibold text-navy-900">{module}</h3>
                  <ul className="mt-2 divide-y divide-line rounded-2xl border border-line">
                    {lessons!.map((l) => {
                      const open = owned || l.isPreview;
                      const row = (
                        <>
                          {open ? (
                            <PlayCircle className="size-5 shrink-0 text-flame-600" aria-hidden />
                          ) : (
                            <Lock className="size-5 shrink-0 text-muted" aria-hidden />
                          )}
                          <span className="flex-1">{l.title}</span>
                          {!owned && l.isPreview && (
                            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">Free preview</span>
                          )}
                          {!open && <span className="sr-only">Locked</span>}
                        </>
                      );
                      return (
                        <li key={l.id}>
                          {open ? (
                            <Link href={`/learn/${course.slug}/${l.slug}`} className="flex items-center gap-3 p-4 hover:bg-paper">
                              {row}
                            </Link>
                          ) : (
                            <div className="flex items-center gap-3 p-4 text-muted">{row}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
      </>
      )}
    </>
  );
}
