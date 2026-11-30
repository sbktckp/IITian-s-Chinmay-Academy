import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

export function Input({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="field-label">
        {label}
        {props.required && <span className="text-flame-600"> *</span>}
      </span>
      <input className="field" {...props} />
    </label>
  );
}

export function Select({
  label,
  placeholder,
  options,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; placeholder: string; options: readonly string[] }) {
  return (
    <label className="block">
      <span className="field-label">
        {label}
        {props.required && <span className="text-flame-600"> *</span>}
      </span>
      <select className="field" defaultValue="" {...props}>
        <option value="" disabled={props.required}>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

/** Hidden from people; bots tend to fill it in. */
export function Honeypot() {
  return (
    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
  );
}

export const phoneProps = {
  name: "phone",
  type: "tel",
  inputMode: "numeric",
  autoComplete: "tel-national",
  pattern: "(\\+?91[\\s\\-]?)?[6-9][0-9]{4}[\\s\\-]?[0-9]{5}",
  title: "Enter a 10-digit Indian mobile number",
  placeholder: "10-digit mobile number",
} as const;
