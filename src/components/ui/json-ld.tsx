import { site } from "@/content/site";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Items without a link (the page you are on) are listed by name only, which Google allows for the last item. */
export function BreadcrumbJsonLd({ trail }: { trail: { name: string; href?: string }[] }) {
  const items = [{ name: "Home", href: "/" }, ...trail];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          ...(item.href ? { item: `${site.url}${item.href === "/" ? "" : item.href}` } : {}),
        })),
      }}
    />
  );
}
