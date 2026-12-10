"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { signInWithGoogle, signInWithGoogleToken } from "@/app/auth/actions";
import { googleClientId } from "@/content/site";
import { GoogleMark } from "@/components/ui/brand-icons";

type Gis = {
  accounts: {
    id: {
      initialize(config: Record<string, unknown>): void;
      renderButton(parent: HTMLElement, options: Record<string, unknown>): void;
    };
  };
};

declare global {
  interface Window {
    google?: Gis;
  }
}

const SCRIPT = "https://accounts.google.com/gsi/client";
let loading: Promise<Gis> | null = null;

function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google);
  loading ??= new Promise<Gis>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => (window.google ? resolve(window.google) : reject(new Error("gis")));
    script.onerror = () => {
      loading = null;
      reject(new Error("gis"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

async function sha256Hex(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * "Sign in with Google" using Google's own button and our own OAuth client, so the
 * account picker says it is continuing to iitianschinmayacademy.in. The token it
 * returns goes to a server action, which hands it to Supabase. If Google's script
 * cannot load, the older redirect through Supabase is offered instead.
 */
export function GoogleButton({ next, dark = false }: { next: string; dark?: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const gis = await loadGis();
        const raw = crypto.randomUUID();
        const hashed = await sha256Hex(raw);
        if (cancelled || !holder.current) return;
        gis.accounts.id.initialize({
          client_id: googleClientId,
          nonce: hashed,
          context: "signin",
          ux_mode: "popup",
          itp_support: true,
          callback: ({ credential }: { credential?: string }) => {
            if (!credential) return setError("Google sign-in did not finish. Please try again.");
            setError("");
            startTransition(async () => {
              const result = await signInWithGoogleToken(credential, raw, next);
              if (result?.error) setError(result.error);
            });
          },
        });
        const width = Math.min(400, Math.max(200, Math.round(holder.current.getBoundingClientRect().width)));
        gis.accounts.id.renderButton(holder.current, {
          type: "standard",
          theme: dark ? "filled_black" : "outline",
          size: "large",
          shape: "pill",
          text: "continue_with",
          logo_alignment: "center",
          width,
        });
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [next, dark]);

  return (
    // No color-scheme here: Google's button is an iframe, and a scheme that differs
    // from the iframe's own makes the browser paint it an opaque white box.
    <div>
      {status === "failed" ? (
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
      ) : (
        <div className="relative grid min-h-11 place-items-center">
          <div ref={holder} className={`w-full ${pending ? "pointer-events-none opacity-50" : ""}`} aria-busy={status === "loading" || pending} />
          {status === "loading" && <div className="absolute inset-0 animate-pulse rounded-full bg-current/10" aria-hidden />}
        </div>
      )}
      {pending && <p className="mt-3 text-center text-sm opacity-70">Signing you in…</p>}
      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-500/10 px-4 py-3 text-center text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
