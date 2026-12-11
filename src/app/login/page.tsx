import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PhotoFrame } from "@/components/motion/media";
import { AuthForm } from "@/components/store/auth-form";
import { photos } from "@/content/photos";
import { getUser, googleSignInEnabled, safeNext } from "@/lib/auth";
import { demoMode, supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const query = await searchParams;
  const next = safeNext(query.next);
  if (await getUser()) redirect(next);
  const google = await googleSignInEnabled();
  // Arriving from a "Buy" button: say so, and checkout opens by itself after signing in.
  const buying = next.startsWith("/courses/") && next.includes("buy=1");

  return (
    <section className="bg-paper pt-28 pb-20 sm:pt-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <PhotoFrame photo={photos.personal} priority className="hidden h-[40rem] lg:block" />
        <div className="mx-auto w-full max-w-md">
          <p className="eyebrow">{buying ? "One quick step" : "Your classroom, online"}</p>
          <h1 className="mt-5 text-5xl font-semibold sm:text-6xl">{buying ? "Sign in to buy" : "Sign in"}</h1>
          <p className="mt-4 mb-8 text-lg text-muted">
            {buying
              ? `${google ? "Continue with Google, or create an account with your email." : "New here? Create a free account in seconds."} Payment opens right after, and your course unlocks the moment you pay.`
              : "Sign in or create a free account to buy StrateJEET and watch it any time."}
          </p>
        {demoMode && (
          <p className="mb-5 rounded-2xl border border-sun-400 bg-sun-100 px-5 py-4 text-sm">
            <strong>Demo mode:</strong> enter any email, no password needed. Real accounts start once Supabase is connected.
          </p>
        )}
        {query.error === "google" && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            Google sign-in did not finish. Please try again.
          </p>
        )}
        {(query.error === "confirm" || query.error === "reset") && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            That link is invalid or has expired. Please sign in, or use Forgot password to get a new one.
          </p>
        )}
        {demoMode || supabaseConfigured ? (
          <AuthForm next={next} demo={demoMode} google={google} signUpFirst={buying} />
        ) : (
          <p className="card p-8 text-center text-muted">Student accounts are not set up yet. Please contact the academy.</p>
        )}
        </div>
      </div>
    </section>
  );
}
