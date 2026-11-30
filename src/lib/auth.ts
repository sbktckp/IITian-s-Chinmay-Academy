import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { demoMode, supabaseConfigured } from "./env";
import { supabaseServer } from "./supabase/server";
import type { SessionUser } from "./types";

export const DEMO_COOKIE = "ica_demo_user";

export const getUser = cache(async (): Promise<SessionUser | null> => {
  if (supabaseConfigured) {
    const supabase = await supabaseServer();
    // Checks the token's signature: no network call when the project uses asymmetric
    // signing keys. Course access is still looked up in the database on each request.
    const { data } = await supabase.auth.getClaims();
    const claims = data?.claims;
    if (!claims?.sub || !claims.email) return null;
    const name = claims.user_metadata?.full_name as string | undefined;
    return { id: claims.sub, email: claims.email, name: name || claims.email };
  }
  if (demoMode) {
    const email = (await cookies()).get(DEMO_COOKIE)?.value;
    if (email) return { id: `demo:${email}`, email, name: email.split("@")[0] };
  }
  return null;
});

/** Only allow redirects that stay on this site. */
export function safeNext(value: unknown, fallback = "/dashboard") {
  if (typeof value !== "string") return fallback;
  return /^\/(?![/\\])[\w\-./?=&%]*$/.test(value) ? value : fallback;
}
