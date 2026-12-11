import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { InstagramIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section";
import { instagramResults } from "@/content/results";
import { site } from "@/content/site";

/** Result posters from Instagram, the last thing on the page before the footer. */
export function ResultsGallery() {
  return (
    <section id="results" className="section scroll-mt-20 bg-paper">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Results gallery"
            title="Our students, their results."
            intro="JEE, NEET and Olympiad results, straight from our Instagram. Tap a poster to see it full size."
          />
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0">
            <InstagramIcon />
            Follow on Instagram
          </a>
        </div>
        <div className="mt-14">
          <GalleryGrid images={instagramResults} showFilters={false} dense />
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/gallery" className="link-line inline-flex items-center gap-1.5 font-semibold text-ink/80 hover:text-ink">
            Classrooms, activities and more in the gallery
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
