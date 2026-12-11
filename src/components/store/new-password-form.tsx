"use client";

import { LoaderCircle } from "lucide-react";
import { useActionState } from "react";
import { updatePassword, type AuthState } from "@/app/auth/actions";

export function NewPasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(updatePassword, {});
  return (
    <form action={action} className="card space-y-4 p-6 sm:p-8">
      <label className="block">
        <span className="field-label">New password</span>
        <input className="field" type="password" name="password" autoComplete="new-password" required minLength={8} />
        <span className="mt-1.5 block text-xs text-muted">At least 8 characters.</span>
      </label>
      {state.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" className="btn-brand w-full" disabled={pending}>
        {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
        Save and continue
      </button>
    </form>
  );
}
