import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";

const reasons = [
  ["Qualified & Experienced Faculty", "Highly qualified tutors with years of teaching experience to guide students effectively."],
  ["Personal Coaching", "Guidance and academic support provided for better comfort and focus."],
  ["Making Your Child a Champion", "Focused learning approach to help your child achieve academic excellence."],
  ["Personalized Tutor for Your Child", "One-to-one attention with customized teaching based on student needs."],
  ["Overall Development of Your Child", "We focus on confidence, concepts, discipline and academic growth."],
];

export function WhyChoose() {
  return (
    <section className="section bg-ink text-ivory">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading light align="left" eyebrow="The Chinmay difference" title="Why IITian's Chinmay Academy?" />
          <PhotoFrame photo={photos.celebration} className="mt-10 aspect-[4/3] !bg-navy-800 lg:aspect-auto lg:h-[clamp(12rem,calc(100vh-24rem),28rem)]" />
          <p className="hand mt-4 -rotate-2 text-3xl text-sun-400">learning that is truly fun</p>
        </div>
        <ol>
          {reasons.map(([title, text], i) => (
            <Reveal as="li" key={title} className="group border-t border-white/15 py-12 first:border-t-0 first:pt-0 lg:py-16">
              <span className="block font-display text-7xl leading-none font-semibold text-transparent transition-colors duration-700 [-webkit-text-stroke:1.5px_var(--color-sun-400)] group-hover:text-sun-400 sm:text-8xl">
                {i + 1}
              </span>
              <h3 className="mt-8 text-3xl font-semibold sm:text-4xl">{title}</h3>
              <p className="mt-4 max-w-md text-lg leading-8 text-white/60">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
