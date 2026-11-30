export type LeadInput = {
  source: "contact" | "demo";
  name: string;
  phone: string;
  email?: string;
  studentClass?: string;
  website?: string;
  details?: Record<string, string>;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export async function submitLead(lead: LeadInput) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);

  if (!response?.ok) {
    const data = await response?.json().catch(() => null);
    throw new Error(data?.error ?? "Could not send. Check your connection or call us.");
  }
  // Count a conversion only once the enquiry has actually been accepted.
  window.fbq?.("track", "Lead");
  const conversion = process.env.NEXT_PUBLIC_GTAG_LEAD_CONVERSION;
  if (conversion) window.gtag?.("event", "conversion", { send_to: conversion });
}
