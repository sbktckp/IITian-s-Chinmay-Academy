import Link from "next/link";
import type { ReactNode } from "react";
import { Aurora, GhostWord, WidenOnScroll } from "@/components/motion/immersive";
import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { BreadcrumbJsonLd } from "@/components/ui/json-ld";
import type { Photo } from "@/content/photos";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={`eyebrow mb-6 ${light ? "!text-sun-400" : ""}`}>{eyebrow}</p>}
      <h2 className={`text-[2.6rem] leading-[1.02] font-semibold sm:text-6xl ${light ? "text-ivory" : "text-ink"}`}>
        <SplitText text={title} />
      </h2>
      {intro && (
        <Reveal delay={0.15} y={18}>
          <p className={`mt-6 max-w-2xl text-lg leading-8 ${center ? "mx-auto" : ""} ${light ? "text-white/65" : "text-muted"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({
  title,
  intro,
  crumbs = [],
  photo,
  children,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  photo?: Photo;
  children?: ReactNode;
}) {
  const long = title.length > 34;
  return (
    <section className="relative isolate overflow-clip bg-paper pt-32 sm:pt-44">
      <Aurora />
      {/* Short titles echo behind themselves as a giant outline that drifts with the scroll. */}
      {title.length <= 24 && <GhostWord word={title} className="top-20 sm:top-24" />}
      <div className="container-x">
        {crumbs.length > 0 && <BreadcrumbJsonLd trail={crumbs.map((c) => ({ name: c.label, href: c.href }))} />}
        <nav aria-label="Breadcrumb" className="animate-enter">
          <ol className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold tracking-[0.18em] text-muted uppercase">
            <li>
              <Link href="/" className="link-line hover:text-ink">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2.5">
                <span aria-hidden className="text-flame-600">
                  /
                </span>
                {c.href ? (
                  <Link href={c.href} className="link-line hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid items-end gap-8 pt-8 pb-14 sm:pb-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <h1
            className={`leading-[0.98] font-semibold text-ink ${long ? "text-4xl sm:text-6xl" : "text-6xl sm:text-8xl lg:text-[7.5rem]"}`}
          >
            <SplitText text={title} />
          </h1>
          <div className="animate-enter [animation-delay:250ms]">
            {intro && <p className="max-w-md text-lg leading-8 text-muted lg:pb-2">{intro}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>
        </div>

      </div>

      {/* The photo starts inset and widens to the screen edges as it scrolls up. */}
      {photo && (
        <WidenOnScroll>
          <PhotoFrame photo={photo} priority drift={8} sizes="100vw" className="aspect-[4/3] !rounded-none sm:aspect-[21/9]" />
        </WidenOnScroll>
      )}
    </section>
  );
}
