import type { Metadata } from "next";
import { GalleryGrid, type GalleryItem } from "@/components/gallery/gallery-grid";
import { PageHero } from "@/components/ui/section";
import { olympiadPoster, photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from classes, activities and student results at IITian's Chinmay Academy, Vadodara.",
  alternates: { canonical: "/gallery" },
};

const poster = (file: string, width: number, height: number, alt: string, caption: string): GalleryItem => ({
  src: `/media/results/${file}`,
  width,
  height,
  alt,
  caption,
  kind: "Results",
});

const moment = (p: (typeof photos)[keyof typeof photos]): GalleryItem => ({ ...p, kind: "Moments" });

const images: GalleryItem[] = [
  moment(photos.doubtSolving),
  poster("soham.webp", 510, 510, "Result poster: Soham Wad, AIR 3023 in JEE Advanced", "Soham, AIR 3023"),
  moment(photos.classroom),
  moment(photos.outdoor),
  poster("shaila.webp", 510, 510, "Result poster: Shailaja, 99.82 percentile in JEE Mains", "Shailaja, 99.82 percentile"),
  moment(photos.personal),
  moment(photos.celebration),
  poster("veera.webp", 510, 510, "Result poster: Veera Thipse, 92% in Maths and Science", "Veera, 92%"),
  moment(photos.foundation),
  moment(photos.proudMoment),
  poster("maithili.webp", 510, 510, "Result poster: Maithili, 91% in CBSE Class 10 Maths and Science", "Maithili, 91%"),
  moment(photos.batch),
  { ...olympiadPoster, kind: "Results" },
  moment(photos.online),
];

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" intro="Classrooms, activities and the results we are proud of." crumbs={[{ label: "Gallery" }]} />
      <section className="section !pt-16">
        <div className="container-x">
          <GalleryGrid images={images} />
        </div>
      </section>
    </>
  );
}
