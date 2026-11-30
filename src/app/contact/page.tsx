import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero, SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact IITian's Chinmay Academy on Vasna Road, Vadodara for JEE, NEET and foundation coaching admissions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" intro="Tell us about your goals and we will call you back." crumbs={[{ label: "Contact" }]} />

      <section className="section !pt-16">
        <div className="container-x grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
          <figure>
            <PhotoFrame photo={photos.batch} priority className="aspect-[4/3]" />
            <figcaption className="mt-8 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Shaping <span className="text-brand-700">IIT-JEE</span> aspirants with expert guidance
            </figcaption>
          </figure>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading title="Get In Touch" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            <li className="card p-6">
              <Phone className="size-7 text-flame-600" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-navy-900">Call us</h3>
              <a href={`tel:${site.phone}`} className="mt-1 block text-muted hover:text-brand-700">
                {site.phoneDisplay}
              </a>
              <a href={`tel:${site.phoneAlt}`} className="block text-muted hover:text-brand-700">
                {site.phoneAltDisplay}
              </a>
            </li>
            <li className="card p-6">
              <Mail className="size-7 text-flame-600" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-navy-900">Email us</h3>
              <a href={`mailto:${site.email}`} className="mt-1 block break-all text-muted hover:text-brand-700">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.maps.contact} target="_blank" rel="noopener noreferrer" className="card card-hover block h-full p-6">
                <MapPin className="size-7 text-flame-600" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-navy-900">Visit us</h3>
                <p className="mt-1 text-muted">{site.addressShort}</p>
              </a>
            </li>
          </ul>
          <div className="card mt-6 overflow-hidden">
            <iframe
              src={site.maps.embed}
              title="Map showing IITians Chinmay Academy in Vadodara"
              className="block h-[450px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
