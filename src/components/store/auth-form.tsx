"use client";

import { LoaderCircle } from "lucide-react";
import { useActionState, useState } from "react";
import { authenticate, signInWithGoogle, type AuthState } from "@/app/auth/actions";
import { GoogleMark } from "@/components/ui/brand-icons";

export function AuthForm({ next, demo, google = false, signUpFirst = false }: { next: string; demo: boolean; google?: boolean; signUpFirst?: boolean }) {
  const [signingUp, setSigningUp] = useState(signUpFirst);
  const [state, action, pending] = useActionState<AuthState, FormData>(authenticate, {});
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="card p-6 sm:p-8">
      {!demo && google && (
        <>
          <form action={signInWithGoogle}>
            <input type="hidden" name="next" value={next} />
            <button
              type="submit"
              className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-ink/15 bg-white px-6 py-3.5 font-semibold text-ink shadow-card transition hover:-translate-y-0.5 hover:border-ink/40"
            >
              <GoogleMark />
              Continue with Google
            </button>
          </form>
          <p className="my-6 flex items-center gap-3 text-xs font-semibold tracking-wider text-muted uppercase before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
            or use email
          </p>
        </>
      )}
      {!demo && (
        <div className="mb-6 grid grid-cols-2 rounded-full bg-paper p-1" role="group" aria-label="Account">
          {[false, true].map((mode) => (
            <button
              key={String(mode)}
              type="button"
              aria-pressed={signingUp === mode}
              onClick={() => setSigningUp(mode)}
              className="cursor-pointer rounded-full py-2 text-sm font-bold text-muted aria-pressed:bg-white aria-pressed:text-brand-700 aria-pressed:shadow-card"
            >
              {mode ? "Create account" : "Sign in"}
            </button>
          ))}
        </div>
      )}
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <input type="hidden" name="intent" value={signingUp ? "signup" : "signin"} />
        {signingUp && (
          <label className="block">
            <span className="field-label">Student name</span>
            <input className="field" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        )}
        <label className="block">
          <span className="field-label">Email address</span>
          <input className="field" type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {!demo && (
          <label className="block">
            <span className="field-label">Password</span>
            <input
              className="field"
              type="password"
              name="password"
              autoComplete={signingUp ? "new-password" : "current-password"}
              required
              minLength={8}
            />
          </label>
        )}
        {state.error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {state.error}
          </p>
        )}
        {state.message && (
          <p role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
            {state.message}
          </p>
        )}
        <button type="submit" className="btn-brand w-full" disabled={pending}>
          {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          {demo ? "Continue as demo student" : signingUp ? "Create account" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
