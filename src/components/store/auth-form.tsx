"use client";

import { ArrowLeft, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useActionState, useState, type FocusEvent } from "react";
import { authenticate, requestPasswordReset, type AuthState } from "@/app/auth/actions";
import { GoogleButton } from "@/components/auth/google-button";
import { StudyOwl } from "@/components/auth/study-owl";

type Mode = "signin" | "signup" | "reset";

function Notice({ state }: { state: AuthState }) {
  if (state.error)
    return (
      <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
        {state.error}
      </p>
    );
  if (state.message)
    return (
      <p role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
        {state.message}
      </p>
    );
  return null;
}

/** A password box with a show/hide eye, so typos on a phone are easy to spot. */
function PasswordField({ creating, visible, onToggle }: { creating: boolean; visible: boolean; onToggle: () => void }) {
  return (
    <label className="block" data-field="password">
      <span className="field-label">{creating ? "Choose a password" : "Password"}</span>
      <span className="relative block">
        <input
          className="field pr-12"
          type={visible ? "text" : "password"}
          name="password"
          autoComplete={creating ? "new-password" : "current-password"}
          required
          minLength={8}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center text-muted hover:text-ink"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </span>
      {creating && <span className="mt-1.5 block text-xs text-muted">At least 8 characters.</span>}
    </label>
  );
}

export function AuthForm({ next, demo, google = false, signUpFirst = false }: { next: string; demo: boolean; google?: boolean; signUpFirst?: boolean }) {
  const [mode, setMode] = useState<Mode>(signUpFirst ? "signup" : "signin");
  const [state, action, pending] = useActionState<AuthState, FormData>(authenticate, {});
  const [resetState, resetAction, resetPending] = useActionState<AuthState, FormData>(requestPasswordReset, {});
  // Kept across tabs, so switching never makes the student type them again.
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  // What the owl is watching: the box with the cursor in it, and whether the password is shown.
  const [field, setField] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const watch = {
    onFocus: (e: FocusEvent) => setField((e.target.closest("[data-field]") as HTMLElement | null)?.dataset.field ?? null),
    onBlur: () => setField(null),
  };
  const typed = field === "email" ? email : field === "name" ? name : null;
  const owl = <StudyOwl look={typed === null ? null : Math.min(typed.length / 28, 1)} cover={field === "password"} peek={visible} />;

  const emailField = (
    <label className="block" data-field="email">
      <span className="field-label">Email address</span>
      <input className="field" type="email" name="email" autoComplete="email" inputMode="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
    </label>
  );

  if (mode === "reset") {
    return (
      <div {...watch}>
      {owl}
      <div className="card relative p-6 sm:p-8">
        <button type="button" onClick={() => setMode("signin")} className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Back to sign in
        </button>
        <h2 className="font-display text-2xl font-semibold">Reset your password</h2>
        <p className="mt-1 mb-6 text-sm text-muted">Enter your email and we will send you a link to choose a new password.</p>
        <form action={resetAction} className="space-y-4">
          {emailField}
          <Notice state={resetState} />
          <button type="submit" className="btn-brand w-full" disabled={resetPending}>
            {resetPending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            Send reset link
          </button>
        </form>
      </div>
      </div>
    );
  }

  const signingUp = mode === "signup";

  return (
    <div {...watch}>
    {owl}
    <div className="card relative p-6 sm:p-8">
      {!demo && google && (
        <>
          <GoogleButton next={next} />
          <p className="mt-2 text-center text-xs text-muted">Fastest: no password to remember.</p>
          <p className="my-6 flex items-center gap-3 text-xs font-semibold tracking-wider text-muted uppercase before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
            or use email
          </p>
        </>
      )}
      {!demo && (
        <div className="mb-6 grid grid-cols-2 rounded-full bg-paper p-1" role="group" aria-label="Account">
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setVisible(false);
              }}
              className="cursor-pointer rounded-full py-2 text-sm font-bold text-muted aria-pressed:bg-white aria-pressed:text-brand-700 aria-pressed:shadow-card"
            >
              {m === "signup" ? "Create account" : "Sign in"}
            </button>
          ))}
        </div>
      )}
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <input type="hidden" name="intent" value={signingUp ? "signup" : "signin"} />
        {signingUp && (
          <label className="block" data-field="name">
            <span className="field-label">Student name</span>
            <input className="field" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        )}
        {emailField}
        {!demo && <PasswordField key={mode} creating={signingUp} visible={visible} onToggle={() => setVisible((v) => !v)} />}
        {!demo && !signingUp && (
          <p className="-mt-1 text-right">
            <button type="button" onClick={() => setMode("reset")} className="cursor-pointer text-sm font-semibold text-brand-700 hover:underline">
              Forgot password?
            </button>
          </p>
        )}
        <Notice state={state} />
        {state.switchTo && state.switchTo !== mode && (
          <button
            type="button"
            onClick={() => setMode(state.switchTo!)}
            className="w-full cursor-pointer rounded-full border border-brand-700/30 py-2.5 text-sm font-bold text-brand-700 hover:bg-brand-50"
          >
            {state.switchTo === "reset" ? "Reset my password" : state.switchTo === "signin" ? "Go to sign in" : "Create an account"}
          </button>
        )}
        <button type="submit" className="btn-brand w-full" disabled={pending}>
          {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          {demo ? "Continue as demo student" : signingUp ? "Create account" : "Sign in"}
        </button>
      </form>
      {!demo && (
        <p className="mt-5 text-center text-sm text-muted">
          {signingUp ? "Already have an account? " : "New here? "}
          <button type="button" onClick={() => setMode(signingUp ? "signin" : "signup")} className="cursor-pointer font-semibold text-brand-700 hover:underline">
            {signingUp ? "Sign in" : "Create a free account"}
          </button>
        </p>
      )}
    </div>
    </div>
  );
}
