import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section";
import { VideoLibrary } from "@/components/videos/video-library";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Educational Videos",
  description: "Free physics, chemistry, maths and exam strategy videos from IITian's Chinmay Academy.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <>
      <PageHero title="Educational Videos" intro="Free lessons and exam advice from our faculty." crumbs={[{ label: "Videos" }]} />
      <section className="section !pt-16">
        <div className="container-x">
          <VideoLibrary />
          <div className="mt-12 text-center">
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn-brand">
              <YouTubeIcon />
              More on our YouTube channel
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
