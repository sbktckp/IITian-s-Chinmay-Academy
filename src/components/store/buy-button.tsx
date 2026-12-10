"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { brandTheme, loadCheckout, postJson, type RazorpayResponse } from "@/lib/checkout-client";

type Props = {
  courseId: string;
  label: string;
  /** Where to send a visitor who is not signed in. After signing in they return and checkout opens by itself. */
  loginHref: string | null;
  /** Open the payment window as soon as the page loads (used on return from sign-in). */
  autoStart?: boolean;
  className?: string;
};

export function BuyButton({ courseId, label, loginHref, autoStart = false, className = "" }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ error: boolean; text: string } | null>(null);
  const started = useRef(false);

  const done = () => {
    router.push("/dashboard?purchased=1");
    router.refresh();
  };
  const fail = (text: string) => {
    setNotice({ error: true, text });
    setBusy(false);
  };

  async function buy() {
    if (loginHref) return router.push(loginHref);
    setBusy(true);
    setNotice(null);
    try {
      const [order] = await Promise.all([postJson("/api/checkout", { courseId }), loadCheckout()]);
      if (order.mode === "demo") return done();

      const checkout = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "IITian's Chinmay Academy",
        description: order.name,
        prefill: order.prefill,
        theme: brandTheme,
        handler: async (result: RazorpayResponse) => {
          try {
            const verified = await postJson("/api/checkout/verify", result);
            if (verified.status === "paid") return done();
            setNotice({ error: false, text: "Payment received. Your course will unlock as soon as the bank confirms it." });
            setBusy(false);
          } catch (e) {
            fail((e as Error).message);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      checkout.on("payment.failed", (r) => fail(r.error?.description ?? "Payment failed."));
      checkout.open();
    } catch (e) {
      // "You already own this course" after returning from sign-in: just go to it.
      if ((e as Error).message.includes("already own")) return done();
      fail((e as Error).message);
    }
  }

  useEffect(() => {
    if (!autoStart || loginHref || started.current) return;
    started.current = true;
    // Drop ?buy=1 so a refresh does not reopen the payment window.
    window.history.replaceState(null, "", window.location.pathname);
    void buy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart, loginHref]);

  return (
    <div>
      <button
        type="button"
        className={`btn-primary group w-full py-4 text-base ${className}`}
        onClick={buy}
        onPointerEnter={() => !loginHref && void loadCheckout().catch(() => {})}
        onFocus={() => !loginHref && void loadCheckout().catch(() => {})}
        disabled={busy}
      >
        {busy && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
        {busy ? "Opening secure checkout…" : label}
        {!busy && <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />}
      </button>
      {notice && (
        <p
          role="alert"
          className={`mt-3 rounded-xl px-4 py-3 text-sm font-semibold ${notice.error ? "bg-red-50 text-red-700" : "bg-brand-50 text-brand-700"}`}
        >
          {notice.text}
        </p>
      )}
    </div>
  );
}
