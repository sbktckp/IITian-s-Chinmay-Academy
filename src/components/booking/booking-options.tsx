"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  CreditCard,
  GraduationCap,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Honeypot, Input, Select, phoneProps } from "@/components/forms/fields";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { booking, site, whatsappUrl } from "@/content/site";
import { brandTheme, loadCheckout, postJson, type RazorpayResponse } from "@/lib/checkout-client";

const price = `₹${(booking.consultancy.pricePaise / 100).toLocaleString("en-IN")}`;
const classes = [...Array.from({ length: 7 }, (_, i) => `Class ${i + 6}`), "Dropper / Repeater"];
const goals = ["JEE Main & Advanced", "NEET", "Board exams", "Olympiad", "Foundation (Class 6–10)"];
const PENDING_KEY = "consultation-pending";

type Pending = { orderId: string; token: string; name: string; phone: string };
type Stage = "details" | "slot" | "done";

/** The next `count` days in India, as yyyy-mm-dd plus a short label. */
function upcomingDays(count: number) {
  const ist = new Date(Date.now() + 5.5 * 3600_000);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + i + 1));
    return {
      value: d.toISOString().slice(0, 10),
      weekday: i === 0 ? "Tmrw" : d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
      day: d.getUTCDate(),
      month: d.toLocaleDateString("en-IN", { month: "short", timeZone: "UTC" }),
    };
  });
}

const prettyDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

/** The two ways to book: a free discovery call, or the paid consultancy. */
export function BookingOptions() {
  const [open, setOpen] = useState(false);
  const [resume, setResume] = useState<Pending | null>(null);

  useEffect(() => {
    // A student who paid but closed the tab before choosing a time can pick up where they left off.
    try {
      const saved = localStorage.getItem(PENDING_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setResume(JSON.parse(saved));
    } catch {}
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Option 1: free discovery call */}
      <article className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white p-7 text-ink shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)] sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Video className="size-7" aria-hidden />
          </span>
          <span className="rounded-full bg-[#e4f7ec] px-3 py-1.5 text-[12px] font-bold tracking-wide text-[#0b5e32] uppercase">Free</span>
        </div>
        <p className="mt-6 text-[13px] font-semibold tracking-[0.18em] text-flame-600 uppercase">Option 1</p>
        <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">Discovery call</h3>
        <p className="mt-2 flex items-center gap-2 font-semibold text-muted">
          <Clock3 className="size-4" aria-hidden />
          {booking.discovery.minutes} minutes · video call
        </p>
        <p className="mt-4 leading-7 text-muted">Meet us, tell us your goal, and find out whether one-on-one coaching is right for you. No payment, no obligation.</p>
        <ul className="mt-6 flex-1 space-y-3 text-[15px]">
          {["Pick any open slot that suits you", "Get the call link on your calendar instantly", "Ask anything about classes, fees and timings"].map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-brand-700" strokeWidth={2.5} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <a
          href={booking.discovery.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brand group/btn mt-8 min-h-14 w-full text-base"
        >
          <CalendarDays className="size-5" aria-hidden />
          Pick a free slot
          <ArrowUpRight className="size-4 transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
        </a>
        <p className="mt-3 text-center text-xs text-muted">Opens our Google Calendar booking page.</p>
      </article>

      {/* Option 2: paid academic consultancy */}
      <article className="relative flex flex-col overflow-hidden rounded-[2rem] bg-ink p-7 text-ivory ring-2 ring-sun-400 sm:p-9">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-flame-500/25 blur-3xl" />
        <div className="relative flex items-start justify-between gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-sun-400 text-ink">
            <GraduationCap className="size-7" aria-hidden />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-400 px-3 py-1.5 text-[12px] font-bold tracking-wide text-ink uppercase">
            <Sparkles className="size-3.5" aria-hidden />
            In-depth
          </span>
        </div>
        <p className="relative mt-6 text-[13px] font-semibold tracking-[0.18em] text-sun-400 uppercase">Option 2</p>
        <h3 className="relative mt-2 text-3xl font-semibold sm:text-4xl">Academic consultancy</h3>
        <p className="relative mt-2 flex items-baseline gap-2">
          <span className="font-display text-4xl font-semibold tracking-tight text-white">{price}</span>
          <span className="text-white/60">one session</span>
        </p>
        <p className="relative mt-4 leading-7 text-white/70">A full one-on-one session on your preparation: where you stand, what is holding you back, and a plan made for you.</p>
        <ul className="relative mt-6 flex-1 space-y-3 text-[15px]">
          {[
            "Your strengths and gaps, looked at closely",
            "A personal study plan for your exam",
            "Choose your date and time right after paying",
            `Our team confirms within ${booking.consultancy.replyHours} hours`,
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-sun-400" strokeWidth={2.5} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        {resume ? (
          <button type="button" onClick={() => setOpen(true)} className="btn-primary relative mt-8 min-h-14 w-full text-base">
            <CalendarCheck className="size-5" aria-hidden />
            Payment done: choose your time
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            onPointerEnter={() => void loadCheckout().catch(() => {})}
            className="btn-primary group/btn relative mt-8 min-h-14 w-full text-base"
          >
            Book consultancy for {price}
            <ArrowRight className="size-4 transition group-hover/btn:translate-x-1" aria-hidden />
          </button>
        )}
        <p className="relative mt-3 flex items-center justify-center gap-1.5 text-xs text-white/55">
          <ShieldCheck className="size-3.5" aria-hidden />
          Secure payment by Razorpay · UPI, cards, netbanking
        </p>
      </article>

      <ConsultancyDialog open={open} onClose={() => setOpen(false)} resume={resume} onPaid={setResume} />
    </div>
  );
}

function Steps({ stage }: { stage: Stage }) {
  const steps: [Stage, string][] = [
    ["details", "Your details"],
    ["slot", "Pick a time"],
    ["done", "Confirmed"],
  ];
  const at = steps.findIndex(([s]) => s === stage);
  return (
    <ol className="flex items-center gap-2" aria-label="Booking progress">
      {steps.map(([s, label], i) => (
        <li key={s} className="flex flex-1 flex-col gap-2" aria-current={i === at ? "step" : undefined}>
          <span className={`h-1.5 rounded-full transition-colors duration-500 ${i <= at ? "bg-flame-500" : "bg-line"}`} />
          <span className={`text-[12px] font-semibold ${i <= at ? "text-ink" : "text-muted"}`}>
            {i + 1}. {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Pills({ name, options, render }: { name: string; options: readonly string[]; render?: (o: string) => ReactNode }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label
          key={o}
          className="cursor-pointer rounded-xl border border-line px-4 py-3 text-sm font-semibold transition hover:border-ink/40 has-checked:border-brand-700 has-checked:bg-brand-700 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-sun-400"
        >
          <input type="radio" name={name} value={o} defaultChecked={i === 0} className="sr-only" required />
          {render ? render(o) : o}
        </label>
      ))}
    </div>
  );
}

function ConsultancyDialog({
  open,
  onClose,
  resume,
  onPaid,
}: {
  open: boolean;
  onClose: () => void;
  resume: Pending | null;
  onPaid: (p: Pending | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  /** True while the dialog is hidden for Razorpay's own window: that close is not the student leaving. */
  const aside = useRef(false);
  const [stage, setStage] = useState<Stage>("details");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<Pending | null>(null);
  const [summary, setSummary] = useState<{ date: string; time: string; mode: string } | null>(null);
  const [days] = useState(() => upcomingDays(14));

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (resume && stage === "details") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPending(resume);
        setStage("slot");
      }
      dialog.showModal();
    } else if (!open && dialog.open) dialog.close();
  }, [open, resume, stage]);

  const close = () => {
    setError("");
    if (stage === "done") {
      setStage("details");
      setSummary(null);
    }
    onClose();
  };

  async function pay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    setBusy(true);
    setError("");
    try {
      const [order] = await Promise.all([
        postJson("/api/consultation", {
          name: get("name"),
          phone: get("phone"),
          email: get("email"),
          studentClass: get("studentClass"),
          goal: get("goal"),
          website: get("website"),
        }),
        loadCheckout(),
      ]);
      const paid = (p: Pending) => {
        localStorage.setItem(PENDING_KEY, JSON.stringify(p));
        setPending(p);
        onPaid(p);
        setStage("slot");
        setBusy(false);
        window.fbq?.("track", "Purchase", { value: booking.consultancy.pricePaise / 100, currency: "INR" });
      };
      const base = { orderId: order.orderId, token: order.token, name: get("name"), phone: get("phone") };
      if (order.mode === "demo") return paid(base);

      // The payment window sits above this dialog, so step aside while it is open.
      aside.current = true;
      ref.current?.close();
      const reopen = () => {
        aside.current = false;
        if (!ref.current?.open) ref.current?.showModal();
      };
      const checkout = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "IITian's Chinmay Academy",
        description: "Academic consultancy (1:1)",
        prefill: order.prefill,
        notes: { type: "consultation" },
        theme: brandTheme,
        handler: async (result: RazorpayResponse) => {
          reopen();
          try {
            await postJson("/api/consultation/verify", { ...result, token: order.token });
            paid(base);
          } catch (e) {
            setError((e as Error).message);
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => {
            reopen();
            setBusy(false);
          },
        },
      });
      checkout.on("payment.failed", (r) => {
        setError(r.error?.description ?? "Payment failed. No money was taken.");
      });
      checkout.open();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  async function sendSlot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!pending) return;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const slot = { date: get("date"), time: get("time"), mode: get("mode") };
    setBusy(true);
    setError("");
    try {
      await postJson("/api/consultation/slot", { orderId: pending.orderId, token: pending.token, ...slot, notes: get("notes") });
      localStorage.removeItem(PENDING_KEY);
      onPaid(null);
      setSummary(slot);
      setStage("done");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={() => !aside.current && close()}
      onClick={(e) => e.target === ref.current && !busy && close()}
      aria-labelledby="consultancy-title"
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(100%-1.5rem,40rem)] overflow-x-hidden overflow-y-auto rounded-[1.75rem] bg-ivory p-0 text-ink shadow-lift backdrop:bg-ink/70 backdrop:backdrop-blur-sm open:animate-enter"
    >
      <div className="sticky top-0 z-10 border-b border-line bg-ivory/95 px-6 pt-6 pb-5 backdrop-blur sm:px-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.18em] text-flame-600 uppercase">Academic consultancy · {price}</p>
            <h2 id="consultancy-title" className="mt-1 text-2xl font-semibold sm:text-3xl">
              {stage === "details" ? "Tell us about the student" : stage === "slot" ? "Payment done. Pick a time." : "You are booked in!"}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:bg-white"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="mt-5">
          <Steps stage={stage} />
        </div>
      </div>

      <div className="px-6 py-6 sm:px-8 sm:py-7">
        {stage === "details" && (
          <form onSubmit={pay} className="relative space-y-4">
            <Honeypot />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Student's name" name="name" autoComplete="name" placeholder="Full name" required minLength={2} />
              <Input label="Mobile number" {...phoneProps} required />
              <Select label="Class" name="studentClass" placeholder="Select class" options={classes} required />
              <Select label="Goal" name="goal" placeholder="Select goal" options={goals} required />
            </div>
            <Input label="Email (for your receipt)" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
            {error && <Alert>{error}</Alert>}
            <button type="submit" className="btn-primary min-h-14 w-full text-base" disabled={busy}>
              {busy ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <CreditCard className="size-5" aria-hidden />}
              {busy ? "Opening secure payment…" : `Pay ${price} and pick a time`}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
              <ShieldCheck className="size-3.5" aria-hidden />
              Paid securely through Razorpay. You choose your date and time on the next step.
            </p>
            <p className="text-center text-xs text-muted">
              By paying you agree to our{" "}
              <a href="/terms" target="_blank" className="underline">
                terms
              </a>{" "}
              and{" "}
              <a href="/refund-policy" target="_blank" className="underline">
                refund policy
              </a>
              , and to calls and WhatsApp messages about this booking.
            </p>
          </form>
        )}

        {stage === "slot" && (
          <form onSubmit={sendSlot} className="space-y-6">
            <p className="flex items-center gap-3 rounded-2xl bg-[#e4f7ec] px-4 py-3 text-sm font-semibold text-[#0b5e32]">
              <CircleCheck className="size-5 shrink-0" aria-hidden />
              {pending?.name ? `Thank you, ${pending.name.split(" ")[0]}! ` : ""}Your payment is received.
            </p>
            <fieldset>
              <legend className="field-label">Preferred date</legend>
              <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
                {days.map((d, i) => (
                  <label
                    key={d.value}
                    className="flex w-[4.5rem] shrink-0 cursor-pointer snap-start flex-col items-center rounded-2xl border border-line bg-white py-3 transition hover:border-ink/40 has-checked:border-brand-700 has-checked:bg-brand-700 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-sun-400"
                  >
                    <input type="radio" name="date" value={d.value} defaultChecked={i === 0} className="sr-only" required />
                    <span className="text-[11px] font-semibold tracking-wide uppercase opacity-70">{d.weekday}</span>
                    <span className="font-display text-2xl font-semibold">{d.day}</span>
                    <span className="text-[11px] font-semibold opacity-70">{d.month}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="field-label">Preferred time</legend>
              <Pills name="time" options={booking.consultancy.timeWindows} />
            </fieldset>
            <fieldset>
              <legend className="field-label">Where</legend>
              <Pills name="mode" options={booking.consultancy.modes} />
            </fieldset>
            <label className="block">
              <span className="field-label">Anything we should know? (optional)</span>
              <textarea name="notes" rows={3} maxLength={500} className="field resize-none" placeholder="Exact time that suits you, subjects to focus on, recent test scores…" />
            </label>
            {error && <Alert>{error}</Alert>}
            <button type="submit" className="btn-primary min-h-14 w-full text-base" disabled={busy}>
              {busy ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <CalendarCheck className="size-5" aria-hidden />}
              {busy ? "Sending…" : "Send my preferred time"}
            </button>
          </form>
        )}

        {stage === "done" && summary && (
          <div className="text-center" role="status">
            <span className="mx-auto grid size-20 animate-[pop_0.6s_var(--ease-out-expo)] place-items-center rounded-full bg-[#e4f7ec] text-[#128c4a]">
              <Check className="size-10" strokeWidth={3} aria-hidden />
            </span>
            <p className="mx-auto mt-5 max-w-md text-lg leading-8 text-muted">
              Our team will call or WhatsApp you within <strong className="text-ink">{booking.consultancy.replyHours} hours</strong> to confirm your session.
            </p>
            <dl className="mx-auto mt-6 grid max-w-md gap-px overflow-hidden rounded-2xl border border-line bg-line text-left text-sm">
              {[
                ["Date", prettyDate(summary.date)],
                ["Time", summary.time],
                ["Where", summary.mode],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 bg-white px-4 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={whatsappUrl(
                `Hello! I have paid for the academic consultancy on your website.\nName: ${pending?.name ?? ""}\nPreferred: ${prettyDate(summary.date)}, ${summary.time}\n${summary.mode}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-7 bg-[#128c4a] text-white hover:-translate-y-0.5"
            >
              <WhatsAppIcon />
              Message us on WhatsApp
            </a>
            <p className="mt-4 text-sm text-muted">
              Or call{" "}
              <a href={`tel:${site.phone}`} className="font-bold text-brand-700">
                {site.phoneDisplay}
              </a>
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}

function Alert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
      {children}
    </p>
  );
}
