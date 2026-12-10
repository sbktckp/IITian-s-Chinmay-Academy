import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { supabaseConfigured } from "./env";
import { supabaseAdmin, supabaseServer } from "./supabase/server";

export type Admin = { id: string; email: string; name: string };

type Gate = { admin: Admin } | { admin: null; reason: "signed-out" | "not-google" | "not-admin" | "unavailable"; email?: string };

/**
 * Who may open the admin panel. All three must hold, checked on every request:
 * 1. a session that Supabase itself confirms (getUser asks the auth server, so a
 *    revoked or forged session fails);
 * 2. this session was started by signing in with Google (not a password);
 * 3. the account's profile has role 'admin', which only the database owner can set.
 * Admin email addresses live only in the database, never in this public repo.
 */
export const checkAdmin = cache(async (): Promise<Gate> => {
  if (!supabaseConfigured) return { admin: null, reason: "unavailable" };
  const supabase = await supabaseServer();

  const { data: userData, error } = await supabase.auth.getUser();
  const user = userData?.user;
  if (error || !user?.email) return { admin: null, reason: "signed-out" };

  const { data: claimData } = await supabase.auth.getClaims();
  const methods = ((claimData?.claims?.amr ?? []) as { method?: string }[]).map((a) => a.method);
  const google = user.identities?.some((i) => i.provider === "google");
  // "oauth" for the redirect flow; Google's own button (ID token) is recorded the same way or as "id_token".
  if (!google || !methods.some((m) => m === "oauth" || m === "id_token")) return { admin: null, reason: "not-google", email: user.email };

  const { data: profile } = await supabaseAdmin().from("profiles").select("role, full_name").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") return { admin: null, reason: "not-admin", email: user.email };

  const name = (profile.full_name as string) || (user.user_metadata?.full_name as string) || user.email;
  return { admin: { id: user.id, email: user.email, name } };
});

/** Use at the top of every admin page and server action. */
export async function requireAdmin(): Promise<Admin> {
  const gate = await checkAdmin();
  if (!gate.admin) redirect("/admin/login");
  return gate.admin;
}
