"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The public site's header, footer and floating buttons stay out of the admin panel. */
export function PublicOnly({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
