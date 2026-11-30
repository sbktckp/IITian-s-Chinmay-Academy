"use client";

import { LoaderCircle, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open(): void;
      on(event: string, handler: (r: { error?: { description?: string } }) => void): void;
    };
  }
}

function loadCheckout() {
  return new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the payment window. Check your connection."));
    };
    document.body.appendChild(script);
  });
}

async function post(url: string, body: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
  return data;
}

export function BuyButton({ courseId, label, loginHref }: { courseId: string; label: string; loginHref: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ error: boolean; text: string } | null>(null);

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
      const order = await post("/api/checkout", { courseId });
      if (order.mode === "demo") return done();

      await loadCheckout();
      const checkout = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "IITian's Chinmay Academy",
        description: order.name,
        prefill: order.prefill,
        theme: { color: "#1a3a9c" },
        handler: async (result: RazorpayResponse) => {
          try {
            const verified = await post("/api/checkout/verify", result);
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
      fail((e as Error).message);
    }
  }

  return (
    <div>
      <button type="button" className="btn-primary w-full py-3.5 text-base" onClick={buy} disabled={busy}>
        {busy ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Lock className="size-4" aria-hidden />}
        {busy ? "Please wait…" : label}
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
