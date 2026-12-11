import type { Metadata, Viewport } from "next";
import { Caveat, Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/analytics";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteMotion } from "@/components/motion/immersive";
import { BookingNudge } from "@/components/motion/interactive";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PublicOnly } from "@/components/layout/public-only";
import { MotionProvider } from "@/components/motion/provider";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/content/site";
import "./globals.css";

const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const script = Caveat({ subsets: ["latin"], variable: "--font-script", display: "swap" });

export const viewport: Viewport = { themeColor: "#f4efe6" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "JEE, NEET & BITSAT Coaching in Vadodara | IITian's Chinmay Academy",
    template: "%s | IITian's Chinmay Academy",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: ["/media/photos/doubt-solving.webp"] },
  verification: { other: { "wc-blog-verification": "ca55ddb3a04893e23db53864d673f042dc289ca2aecdf499" } },
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "IITians Chinmay Academy",
  url: site.url,
  logo: `${site.url}/media/brand/logo.png`,
  image: `${site.url}/media/photos/doubt-solving.webp`,
  description: site.description,
  foundingDate: String(site.founded),
  telephone: site.phone,
  email: site.email,
  slogan: site.tagline,
  areaServed: { "@type": "City", name: "Vadodara" },
  hasMap: site.maps.contact,
  geo: { "@type": "GeoCoordinates", latitude: 22.2944785, longitude: 73.1512974 },
  knowsAbout: ["IIT-JEE coaching", "NEET coaching", "BITSAT preparation", "Olympiad preparation", "Class 6 to 12 foundation courses"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "SF-9 & 10, Shivalay 2, Vasna Rd, Tandalja",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    postalCode: "390007",
    addressCountry: "IN",
  },
  sameAs: Object.values(site.social),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#organization` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable} ${script.variable}`}>
      <body>
        <a href="#main" className="btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        {/* Without JavaScript nothing animates in, so show everything. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <PublicOnly>
            <Header />
          </PublicOnly>
          <main id="main">{children}</main>
          <PublicOnly>
            <Footer />
            <FloatingActions />
            <BookingNudge />
          </PublicOnly>
          <SiteMotion />
        </MotionProvider>
        <JsonLd data={organisation} />
        <JsonLd data={website} />
        <Analytics />
      </body>
    </html>
  );
}
