"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, safeNext } from "@/lib/auth";
import { demoMode, supabaseConfigured } from "@/lib/env";
import { supabaseServer } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string };

export async function authenticate(_previous: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const signingUp = form.get("intent") === "signup";
  const next = safeNext(form.get("next"));

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };

  if (supabaseConfigured) {
    if (password.length < 8) return { error: "Password must be at least 8 characters." };
    const supabase = await supabaseServer();
    if (signingUp) {
      const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: `${site}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) return { error: error.message };
      if (!data.session) return { message: "Check your email to confirm your account, then sign in." };
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: "Email or password is incorrect." };
    }
  } else if (demoMode) {
    (await cookies()).set(DEMO_COOKIE, email, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 7 * 86400 });
  } else {
    return { error: "Student accounts are not set up yet. Please contact us." };
  }

  redirect(next);
}

export async function signOut() {
  if (supabaseConfigured) await (await supabaseServer()).auth.signOut();
  (await cookies()).delete(DEMO_COOKIE);
  redirect("/");
}

async function siteOrigin() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  const h = await headers();
  return `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
}

/**
 * Finishes "Sign in with Google" from Google's own button. The browser gets a
 * signed ID token straight from Google (so the account picker names our domain,
 * not the Supabase project), and Supabase checks its signature, its audience
 * (our client ID) and the nonce before it opens a session. The nonce ties the
 * token to this one attempt, so a replayed token is refused. Who may open the
 * admin panel is still decided on every request by checkAdmin, not here.
 */
export async function signInWithGoogleToken(credential: string, nonce: string, nextPath: string): Promise<AuthState> {
  if (!supabaseConfigured) return { error: "Google sign-in is not available here." };
  if (typeof credential !== "string" || credential.length > 4096 || credential.split(".").length !== 3)
    return { error: "Google sign-in did not finish. Please try again." };
  if (typeof nonce !== "string" || !/^[0-9a-f-]{36}$/.test(nonce)) return { error: "Google sign-in did not finish. Please try again." };

  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithIdToken({ provider: "google", token: credential, nonce });
  if (error) return { error: "Google sign-in did not finish. Please try again." };
  redirect(safeNext(nextPath));
}

/**
 * Fallback for "Continue with Google" when Google's button cannot load (a
 * blocker, say). Google sends the person to Supabase, Supabase to
 * /auth/callback, and that page on to `next`.
 */
export async function signInWithGoogle(form: FormData) {
  const next = safeNext(form.get("next"));
  const failed = next.startsWith("/admin") ? "/admin/login?error=google" : `/login?error=google&next=${encodeURIComponent(next)}`;
  if (!supabaseConfigured) redirect(failed);
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${await siteOrigin()}/auth/callback?next=${encodeURIComponent(next)}`,
      queryParams: { prompt: "select_account" },
    },
  });
  if (error || !data.url) redirect(failed);
  redirect(data.url);
}
