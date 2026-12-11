"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, safeNext } from "@/lib/auth";
import { demoMode, supabaseConfigured } from "@/lib/env";
import { supabaseServer } from "@/lib/supabase/server";

/** `switchTo` lets the form offer a one-tap switch to the right tab after an error. */
export type AuthState = { error?: string; message?: string; switchTo?: "signin" | "signup" | "reset" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function authenticate(_previous: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const signingUp = form.get("intent") === "signup";
  const next = safeNext(form.get("next"));

  if (!EMAIL.test(email)) return { error: "Enter a valid email address." };

  if (supabaseConfigured) {
    if (password.length < 8) return { error: "Password must be at least 8 characters." };
    const supabase = await supabaseServer();
    const confirmLink = `${await siteOrigin()}/auth/callback?next=${encodeURIComponent(next)}`;
    if (signingUp) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name }, emailRedirectTo: confirmLink },
      });
      if (error?.code === "user_already_exists")
        return { error: "You already have an account with this email. Sign in instead, or reset your password.", switchTo: "signin" };
      if (error?.code === "over_email_send_rate_limit")
        return { error: "Too many sign-up emails were sent in the last hour. Please try again a little later, or continue with Google." };
      if (error) return { error: error.message };
      // With email confirmation on, Supabase hides existing accounts: no identities, no session.
      if (data.user && data.user.identities?.length === 0)
        return { error: "You already have an account with this email. Sign in instead, or reset your password.", switchTo: "signin" };
      if (!data.session) return { message: `Almost done: we sent a confirmation link to ${email}. Open it, and you are signed in.` };
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error?.code === "email_not_confirmed") {
        const resent = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: confirmLink } });
        return resent.error
          ? { error: "This email address has not been confirmed yet. Please use the link in the email we sent when you signed up, or continue with Google." }
          : { message: `This email address has not been confirmed yet, so we have sent a new confirmation link to ${email}. Open it to sign in.` };
      }
      if (error)
        return {
          error: "Email or password is incorrect. If you signed up with Google, use Continue with Google. Forgot your password? Reset it below.",
          switchTo: "reset",
        };
    }
  } else if (demoMode) {
    (await cookies()).set(DEMO_COOKIE, email, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 7 * 86400 });
  } else {
    return { error: "Student accounts are not set up yet. Please contact us." };
  }

  redirect(next);
}

/** Sends a password reset link; the link signs the student in on /account/password to choose a new one. */
export async function requestPasswordReset(_previous: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) return { error: "Enter a valid email address." };
  if (!supabaseConfigured) return { error: "Student accounts are not set up yet. Please contact us." };
  const { error } = await (await supabaseServer()).auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=${encodeURIComponent("/account/password")}`,
  });
  if (error?.code === "over_email_send_rate_limit") return { error: "Too many emails were sent in the last hour. Please try again a little later." };
  // The same answer whether or not the account exists, so the form cannot be used to look up who studies here.
  return { message: `If ${email} has an account, a reset link is on its way. Check your inbox and spam folder.` };
}

export async function updatePassword(_previous: AuthState, form: FormData): Promise<AuthState> {
  const password = String(form.get("password") ?? "");
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (!supabaseConfigured) return { error: "Student accounts are not set up yet." };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.updateUser({ password });
  if (error?.code === "same_password") return { error: "That is your current password. Choose a new one." };
  if (error) return { error: "The reset link has expired. Please ask for a new one from the sign-in page." };
  redirect("/dashboard?password=updated");
}

/** `next` keeps a student on the page they signed out from, when it is public. */
export async function signOut(form?: FormData) {
  if (supabaseConfigured) await (await supabaseServer()).auth.signOut();
  (await cookies()).delete(DEMO_COOKIE);
  const next = safeNext(form?.get("next"), "/");
  const privatePage = ["/dashboard", "/learn", "/account", "/admin"].some((p) => next.startsWith(p));
  redirect(privatePage ? "/" : next);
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
