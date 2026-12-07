"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { site, whatsappUrl } from "@/content/site";
import { Honeypot, Input, Select, phoneProps } from "./fields";
import { submitLead } from "./lead";

const classes = [...Array.from({ length: 7 }, (_, i) => `Class ${i + 6}`), "Dropper / Repeater"];
const goals = ["JEE Main & Advanced", "NEET", "Board exams", "Olympiad", "Foundation (Class 6–10)"];
const formats = ["One-on-one", "Small batch", "Not sure yet"] as const;
const modes = ["At the centre (Vadodara)", "Online"] as const;

/** Pill-style radio group: one tap, no dropdown. */
function Choice({ name, legend, options }: { name: string; legend: string; options: readonly string[] }) {
  return (
    <fieldset>
      <legend className="field-label">
        {legend} <span className="text-flame-600">*</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label
            key={o}
            className="cursor-pointer rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition has-checked:border-brand-700 has-checked:bg-brand-700 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-sun-400"
          >
            <input type="radio" name={name} value={o} defaultChecked={i === 0} className="sr-only" required />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BookingForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    setState("sending");
    setError("");
    try {
      await submitLead({
        source: "demo",
        name: get("name"),
        phone: get("phone"),
        studentClass: get("studentClass"),
        website: get("website"),
        details: { request: "Free 1:1 session", goal: get("goal"), format: get("format"), mode: get("mode") },
      });
      setSummary(
        `Hello! I have booked a free 1:1 session on your website.\nName: ${get("name")}\n${get("studentClass")} · ${get("goal")}\nPreference: ${get("format")}, ${get("mode")}`,
      );
      setState("done");
    } catch (e) {
      setError((e as Error).message);
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="card flex flex-col items-center p-8 text-center text-ink sm:p-10" role="status">
        <CircleCheck className="size-14 text-[#128c4a]" aria-hidden />
        <h2 className="mt-4 text-3xl font-semibold text-navy-900">Your request is in.</h2>
        <p className="mt-2 max-w-sm text-muted">We will call you within 24 hours to fix a time for your free session.</p>
        <a href={whatsappUrl(summary)} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#128c4a] text-white hover:-translate-y-0.5">
          <WhatsAppIcon />
          Get a faster reply on WhatsApp
        </a>
        <p className="mt-4 text-sm text-muted">
          Or call{" "}
          <a href={`tel:${site.phone}`} className="font-bold text-brand-700">
            {site.phoneDisplay}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card relative space-y-5 p-6 text-ink sm:p-9">
      <div>
        <h2 className="text-3xl font-semibold text-navy-900">Book your free 1:1 session</h2>
        <p className="mt-1.5 text-[15px] text-muted">Meet a mentor, find out where you stand and get a plan. Free, no obligation.</p>
      </div>
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Student's name" name="name" autoComplete="name" placeholder="Full name" required minLength={2} />
        <Input label="Mobile number" {...phoneProps} required />
        <Select label="Class" name="studentClass" placeholder="Select class" options={classes} required />
        <Select label="Goal" name="goal" placeholder="Select goal" options={goals} required />
      </div>
      <Choice name="format" legend="I am interested in" options={formats} />
      <Choice name="mode" legend="Where" options={modes} />
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary min-h-14 w-full text-base" disabled={state === "sending"}>
        {state === "sending" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
        {state === "sending" ? "Booking…" : "Book my free session"}
      </button>
      <p className="text-center text-xs text-muted">Seats in each batch are limited. We use your details only to arrange this session.</p>
    </form>
  );
}
