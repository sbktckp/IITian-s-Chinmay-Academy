"use client";

import { Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { site, whatsappUrl } from "@/content/site";
import { Honeypot, Input, Select, phoneProps } from "./fields";
import { submitLead } from "./lead";

const courses = ["NEET", "IIT-JEE", "11th-12th", "6th-9th", "Pre-Primary"];

export function DemoForm() {
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const picked = data.getAll("courses").map(String);
    if (!picked.length) return setError("Choose at least one course.");
    setError("");

    const message = [
      "📚 *IITians Chinmay Academy Demo Booking Request*",
      "",
      `👤 Name: ${get("firstName")} ${get("lastName")}`,
      `📧 Email: ${get("email")}`,
      `📞 Mobile: ${get("phone")}`,
      `👥 You are: ${get("userType")}`,
      `🌐 Language: ${get("language")}`,
      "",
      "🏠 Address:",
      get("address"),
      `${get("city")}, ${get("state")} - ${get("pin")}`,
      "",
      "🎯 Courses:",
      picked.join(", "),
    ].join("\n");

    // Open WhatsApp inside the click so the browser does not block the new tab.
    window.open(whatsappUrl(message), "_blank", "noopener");
    // Also keep a record, in case the visitor never presses send in WhatsApp.
    submitLead({
      source: "demo",
      name: `${get("firstName")} ${get("lastName")}`,
      phone: get("phone"),
      email: get("email"),
      website: get("website"),
      details: {
        userType: get("userType"),
        language: get("language"),
        address: `${get("address")}, ${get("city")}, ${get("state")} - ${get("pin")}`,
        courses: picked.join(", "),
      },
    }).catch((e) => console.warn("Demo request not recorded:", e.message));
  }

  return (
    <form onSubmit={onSubmit} className="card relative mx-auto max-w-3xl space-y-4 p-6 text-ink sm:p-10">
      <div className="mb-2 text-center">
        <h2 className="text-3xl font-semibold text-navy-900">Book Your Free Demo</h2>
        <p className="mt-2 text-muted">Get expert home tuition tailored to your child’s needs</p>
      </div>
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="First name" name="firstName" autoComplete="given-name" placeholder="Enter first name" required />
        <Input label="Last name" name="lastName" autoComplete="family-name" placeholder="Enter last name" required />
        <Input label="Email address" name="email" type="email" autoComplete="email" placeholder="example@email.com" required />
        <Input label="Mobile number" {...phoneProps} required />
        <Select label="You are" name="userType" placeholder="Select" options={["Student", "Parent"]} required />
        <Select label="Preferred language" name="language" placeholder="Select" options={["English", "Hindi"]} required />
      </div>
      <Input label="Address" name="address" autoComplete="street-address" placeholder="House no, Street, Area" required />
      <div className="grid gap-4 sm:grid-cols-3">
        <Input label="City" name="city" autoComplete="address-level2" placeholder="City" required />
        <Input label="State" name="state" autoComplete="address-level1" placeholder="State" required />
        <Input
          label="Pin code"
          name="pin"
          autoComplete="postal-code"
          inputMode="numeric"
          pattern="[0-9]{6}"
          title="6-digit pin code"
          placeholder="6-digit pin code"
          required
        />
      </div>
      <fieldset>
        <legend className="field-label">
          Course preference <span className="text-flame-600">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {courses.map((c) => (
            <label
              key={c}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm font-semibold transition has-checked:border-brand-700 has-checked:bg-brand-700 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-sun-400"
            >
              <input type="checkbox" name="courses" value={c} className="sr-only" />
              {c}
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button type="submit" className="btn flex-1 bg-[#128c4a] text-white hover:-translate-y-0.5">
          <WhatsAppIcon />
          Submit on WhatsApp
        </button>
        <a href={`tel:${site.phone}`} className="btn-outline flex-1">
          <Phone className="size-4" aria-hidden />
          Call Now
        </a>
      </div>
    </form>
  );
}
