import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { checkAdmin } from "@/lib/admin";
import { signInWithGoogle, signOutAdmin } from "../actions";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const errors: Record<string, string> = {
  google: "Google sign-in did not finish. Please try again.",
  unavailable: "The admin panel is not available on this server.",
};

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const gate = await checkAdmin();
  if (gate.admin) redirect("/admin");
  const { error } = await searchParams;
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
        ) : (
          <form action={signInWithGoogle} className="mt-8">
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
