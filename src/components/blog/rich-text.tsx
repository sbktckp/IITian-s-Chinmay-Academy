import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN = /(<a href="[^"]*">|<\/a>|<\/?(?:b|strong|em)>)/;

/**
 * Renders the few inline tags used in blog copy as real elements, so no HTML is
 * ever injected. Only links to pages on this site are kept.
 */
export function RichText({ html }: { html: string }) {
  type Frame = { tag: string; href?: string; children: ReactNode[] };
  const stack: Frame[] = [{ tag: "root", children: [] }];
  let key = 0;

  const close = () => {
    const frame = stack.pop()!;
    const parent = stack[stack.length - 1];
    if (frame.tag === "a") {
      parent.children.push(
        frame.href ? (
          <Link key={key++} href={frame.href} className="font-bold text-brand-700 underline underline-offset-4">
            {frame.children}
          </Link>
        ) : (
          <span key={key++}>{frame.children}</span>
        ),
      );
    } else if (frame.tag === "em") parent.children.push(<em key={key++}>{frame.children}</em>);
    else parent.children.push(<strong key={key++}>{frame.children}</strong>);
  };

  for (const part of html.split(TOKEN)) {
    if (!part) continue;
    const link = part.match(/^<a href="([^"]*)">$/);
    if (link) stack.push({ tag: "a", href: link[1].startsWith("/") ? link[1] : undefined, children: [] });
    else if (/^<(b|strong|em)>$/.test(part)) stack.push({ tag: part.slice(1, -1), children: [] });
    else if (/^<\/(a|b|strong|em)>$/.test(part)) {
      if (stack.length > 1) close();
    } else stack[stack.length - 1].children.push(part);
  }
  while (stack.length > 1) close();
  return <>{stack[0].children}</>;
}
