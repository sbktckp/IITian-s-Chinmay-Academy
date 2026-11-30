import { ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import { courseLinks, site, whatsappUrl } from "@/content/site";

const explore = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/courses", label: "Video Courses" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: whatsappUrl(), label: "WhatsApp", Icon: WhatsAppIcon },
  { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
];

const heading = "mb-6 text-[11px] font-bold tracking-[0.24em] text-white/40 uppercase";

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul className="space-y-3.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-line text-white/80 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-navy-950 pb-24 text-[15px] text-white/70 sm:pb-0">
      <div className="container-x grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.4fr]">
        <div>
          <span className="grid size-20 place-items-center rounded-full bg-ivory">
            <Image src="/media/brand/logo-mark.png" alt="" width={178} height={192} className="h-14 w-auto" />
          </span>
          <p className="mt-6 font-display text-xl font-semibold text-white">{site.name}</p>
          <p className="hand text-2xl text-sun-400">{site.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-7">
            Founded in {site.founded} by an IIT Kharagpur alumnus to make learning a truly fun, fear-free experience.
          </p>
          <ul className="mt-7 flex gap-2.5">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-full border border-white/20 text-white transition duration-500 hover:-translate-y-1 hover:border-flame-500 hover:bg-flame-500"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Column title="Courses" links={courseLinks} />
        <Column title="Explore" links={explore} />
        <div>
          <h2 className={heading}>Visit or call</h2>
          <a href={`tel:${site.phone}`} className="block font-display text-2xl font-semibold text-white hover:text-sun-400">
            {site.phoneDisplay}
          </a>
          <a href={`tel:${site.phoneAlt}`} className="mt-1 block font-display text-2xl font-semibold text-white hover:text-sun-400">
            {site.phoneAltDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="link-line mt-5 inline-block break-all text-white/80 hover:text-white">
            {site.email}
          </a>
          <a href={site.maps.footer} target="_blank" rel="noopener noreferrer" className="mt-4 block leading-7 text-white/65 hover:text-white">
            {site.address}
          </a>
        </div>
      </div>

      <Reveal y={80} className="container-x">
        <p aria-hidden className="border-t border-white/12 pt-6 text-center font-display text-[13.5vw] leading-[0.9] font-bold tracking-[-0.055em] whitespace-nowrap text-ivory select-none xl:text-[11.4rem]">
          Chinmay<span className="text-flame-500">.</span>
        </p>
      </Reveal>

      <div className="container-x flex flex-col gap-4 py-8 text-xs sm:flex-row sm:items-center sm:justify-between sm:pr-28">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <Link href="/terms" className="link-line hover:text-white">
              Terms
            </Link>
          </li>
          <li>
            <Link href="/privacy" className="link-line hover:text-white">
              Privacy
            </Link>
          </li>
          <li>
            <Link href="/refund-policy" className="link-line hover:text-white">
              Refunds
            </Link>
          </li>
          <li>
            <a href="#main" className="flex items-center gap-1.5 font-semibold text-white">
              Back to top <ArrowUp className="size-3.5" aria-hidden />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
