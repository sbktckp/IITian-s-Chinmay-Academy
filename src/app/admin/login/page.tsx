import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { checkAdmin } from "@/lib/admin";
import { googleSignInEnabled } from "@/lib/auth";
import { signInWithGoogle } from "@/app/auth/actions";
import { GoogleMark } from "@/components/ui/brand-icons";
import { signOutAdmin } from "../actions";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const errors: Record<string, string> = {
  google: "Google sign-in did not finish. Please try again.",
  unavailable: "The admin panel is not available on this server.",
};

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const gate = await checkAdmin();
  if (gate.admin) redirect("/admin");
  const [{ error }, google] = await Promise.all([searchParams, googleSignInEnabled()]);
  const signedInElsewhere = !gate.admin && (gate.reason === "not-admin" || gate.reason === "not-google");

  return (
    <section className="grid min-h-svh place-items-center bg-navy-950 px-5 py-16 text-white">
      <div className="w-full max-w-sm text-center">
        <Image src="/media/brand/logo-mark.png" alt="" width={178} height={192} className="mx-auto h-16 w-auto" />
        <h1 className="mt-6 text-3xl font-semibold">Admin panel</h1>
        <p className="mt-2 text-white/65">IITian&apos;s Chinmay Academy team only.</p>

        {error && errors[error] && <p className="mt-6 rounded-xl bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-200">{errors[error]}</p>}

        {signedInElsewhere ? (
          <div className="mt-8 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <p className="text-sm text-white/80">
              {gate.reason === "not-google"
                ? "Admins must sign in with Google. Sign out, then continue with Google."
                : `${gate.email} does not have admin access.`}
            </p>
            <form action={signOutAdmin} className="mt-5">
              <button type="submit" className="btn-ghost-light w-full">
                Sign out and use another account
              </button>
            </form>
          </div>
        ) : !google ? (
          <p className="mt-8 rounded-2xl bg-white/5 p-6 text-sm text-white/80 ring-1 ring-white/10">
            Google sign-in is not switched on yet. Enable the Google provider in Supabase, then reload this page.
          </p>
        ) : (
          <form action={signInWithGoogle} className="mt-8">
            <input type="hidden" name="next" value="/admin" />
            <button
              type="submit"
              className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5"
            >
              <GoogleMark />
              Continue with Google
            </button>
          </form>
        )}
        <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-white/45">
          <ShieldCheck className="size-3.5" aria-hidden />
          Access is limited to approved Google accounts.
        </p>
      </div>
    </section>
  );
}
