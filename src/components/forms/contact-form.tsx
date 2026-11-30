"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, whatsappUrl } from "@/content/site";
import { Honeypot, Input, Select, phoneProps } from "./fields";
import { submitLead } from "./lead";

const classes = Array.from({ length: 7 }, (_, i) => `Class ${i + 6}`);

export function ContactForm({ heading = "Request a call back" }: { heading?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    setState("sending");
    setError("");
    try {
      await submitLead({
        source: "contact",
        name: get("name"),
        phone: get("phone"),
        studentClass: get("studentClass"),
        website: get("website"),
      });
      setState("done");
    } catch (e) {
      setError((e as Error).message);
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="card flex flex-col items-center p-8 text-center text-ink" role="status">
        <CircleCheck className="size-14 text-[#128c4a]" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold text-navy-900">Thank you for reaching out!</h2>
        <p className="mt-2 text-muted">Our team will contact you within 24 hours.</p>
        <p className="mt-5 text-sm text-muted">
          Need help right away? Call{" "}
          <a href={`tel:${site.phone}`} className="font-bold text-brand-700">
            {site.phoneDisplay}
          </a>{" "}
          or{" "}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-700">
            chat on WhatsApp
          </a>
          .
        </p>
        <button type="button" className="btn-outline mt-6" onClick={() => setState("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card relative space-y-4 p-6 text-ink sm:p-8">
      <h2 className="text-2xl font-semibold text-navy-900">{heading}</h2>
      <Honeypot />
      <Input label="Full name" name="name" autoComplete="name" placeholder="Enter full name" required minLength={2} />
      <Input label="Mobile number" {...phoneProps} required />
      <Select label="Class" name="studentClass" placeholder="Select class" options={classes} required />
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary w-full" disabled={state === "sending"}>
        {state === "sending" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
        {state === "sending" ? "Submitting…" : "Submit"}
      </button>
      <p className="text-xs text-muted">We use your details only to respond to this enquiry.</p>
    </form>
  );
}
