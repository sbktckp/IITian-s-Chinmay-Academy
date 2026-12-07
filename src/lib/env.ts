import "server-only";

export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    process.env.SUPABASE_SECRET_KEY,
);

/** Trimmed, because values pasted into a dashboard often carry a trailing newline. */
export const razorpayEnv = {
  keyId: process.env.RAZORPAY_KEY_ID?.trim() ?? "",
  keySecret: process.env.RAZORPAY_KEY_SECRET?.trim() ?? "",
  webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET?.trim() ?? "",
};

export const razorpayConfigured = Boolean(razorpayEnv.keyId && razorpayEnv.keySecret);

/**
 * Demo mode gives passwordless login and free "purchases" so the whole flow can be
 * tried locally. It must never be reachable on a deployed site, so it requires the
 * development server AND no real backend.
 */
export const demoMode = process.env.NODE_ENV === "development" && !supabaseConfigured;
