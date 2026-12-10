import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

const IST = "Asia/Kolkata";

export const when = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: IST })
    : "–";

export const day = (date: string | null) =>
  date ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) : "–";

export const inr = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;

const tones: Record<string, string> = {
  new: "bg-flame-500 text-white",
  contacted: "bg-sun-100 text-ink",
  confirmed: "bg-brand-100 text-brand-800",
  converted: "bg-[#e4f7ec] text-[#0b5e32]",
  completed: "bg-[#e4f7ec] text-[#0b5e32]",
  paid: "bg-[#e4f7ec] text-[#0b5e32]",
  created: "bg-paper text-muted",
  closed: "bg-paper text-muted",
  cancelled: "bg-paper text-muted",
  refunded: "bg-red-50 text-red-700",
};

export function Pill({ value, label }: { value: string; label?: string }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ${tones[value] ?? "bg-paper text-muted"}`}>
      {label ?? value}
    </span>
  );
}

export function Stat({ label, value, hint, accent = false }: { label: string; value: ReactNode; hint?: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${accent ? "border-flame-500 bg-flame-500 text-white" : "border-line bg-white"}`}>
      <p className={`text-[12px] font-semibold tracking-[0.14em] uppercase ${accent ? "text-white/80" : "text-muted"}`}>{label}</p>
      <p className="mt-2 font-display text-4xl font-semibold tracking-tight">{value}</p>
      {hint && <p className={`mt-1 text-sm ${accent ? "text-white/80" : "text-muted"}`}>{hint}</p>}
    </div>
  );
}

export function Contact({ phone, name }: { phone: string; name: string }) {
  const intl = phone.length === 10 ? `91${phone}` : phone.replace(/\D/g, "");
  return (
    <span className="flex flex-wrap items-center gap-2">
      <a href={`tel:+${intl}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">
        <Phone className="size-3.5" aria-hidden />
        {phone}
      </a>
      <a
        href={`https://wa.me/${intl}?text=${encodeURIComponent(`Hello ${name.split(" ")[0]}, this is IITian's Chinmay Academy.`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 rounded-full bg-[#118446] px-2 py-0.5 text-[11px] font-bold text-white"
      >
        <WhatsAppIcon className="size-3" />
        WhatsApp
      </a>
    </span>
  );
}

/** Plain form posting to a server action: works without JavaScript. */
export function StatusForm({
  action,
  id,
  status,
  note,
  options,
}: {
  action: (form: FormData) => Promise<void>;
  id: string;
  status: string;
  note: string | null;
  options: readonly string[];
}) {
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} aria-label="Status" className="rounded-lg border border-line bg-white px-2 py-1.5 text-sm capitalize">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <input
        name="note"
        defaultValue={note ?? ""}
        maxLength={1000}
        placeholder="Team note"
        aria-label="Team note"
        className="min-w-0 flex-1 rounded-lg border border-line bg-white px-2 py-1.5 text-sm"
      />
      <button type="submit" className="cursor-pointer rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
        Save
      </button>
    </form>
  );
}

export function PageTitle({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {intro && <p className="mt-1 text-muted">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-line bg-white p-10 text-center text-muted">{children}</p>;
}
