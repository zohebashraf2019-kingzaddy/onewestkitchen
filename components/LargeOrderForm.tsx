"use client";

import { useState } from "react";
import { Building2, CalendarDays, Mail, Receipt, Send, Users } from "lucide-react";
import Reveal from "./Reveal";
import { restaurant } from "@/lib/data";

const ORDER_TYPES = ["Corporate / office lunch", "Catering for an event", "Large pickup order", "Other"];

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "mt-2 w-full rounded-2xl border border-offwhite/15 bg-offwhite/[0.04] px-4 py-3.5 text-offwhite placeholder:text-offwhite/35 outline-none transition focus:border-flame focus:bg-offwhite/[0.07]";
const label = "text-xs font-bold uppercase tracking-[0.18em] text-offwhite/60";

function buildEmail(d: Record<string, string>) {
  const lines = [
    `Name: ${d.name}`,
    d.company && `Company / organization: ${d.company}`,
    `Email: ${d.email}`,
    d.phone && `Phone: ${d.phone}`,
    `Type of order: ${d.orderType}`,
    d.date && `Date needed: ${d.date}${d.time ? ` at ${d.time}` : ""}`,
    d.headcount && `Number of people: ${d.headcount}`,
    "",
    "What we'd like to order:",
    d.details,
  ].filter((l) => l !== undefined && l !== "") as string[];
  return {
    subject: `Large order inquiry — ${d.company || d.name}${d.date ? ` (${d.date})` : ""}`,
    body: lines.join("\n"),
  };
}

export default function LargeOrderForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (d.website) return; // spam trap
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status === 501) {
        // No email service configured yet: hand the inquiry to the customer's email app, ready to send.
        const { subject, body } = buildEmail(d);
        window.location.href = `mailto:${restaurant.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
        return;
      }
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Something went wrong. Please email us directly.");
      setStatus("error");
    } catch {
      setError("Something went wrong. Please email us directly.");
      setStatus("error");
    }
  }

  const steps = [
    { icon: Mail, title: "Send your request", text: "Tell us the date, headcount and what you'd like." },
    { icon: CalendarDays, title: "We reply by email", text: "Walter confirms the menu, timing and pickup details." },
    { icon: Receipt, title: "Get your invoice", text: "We send the total and an invoice, then start cooking." },
  ];

  return (
    <section id="large-orders" className="relative isolate scroll-mt-28 overflow-hidden py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(198,77,29,0.35),transparent_45%),radial-gradient(circle_at_90%_80%,rgba(116,31,31,0.45),transparent_50%)]" />
      <Reveal className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="rv eyebrow text-flame">Large orders & catering</p>
          <h2 className="display mt-5 text-6xl leading-[0.9] md:text-7xl">
            <span className="block overflow-hidden"><span className="rv-line block">Feeding</span></span>
            <span className="block overflow-hidden"><span className="rv-line block">the whole</span></span>
            <span className="block overflow-hidden"><span className="rv-line block text-flame">crew?</span></span>
          </h2>
          <p className="rv mt-6 max-w-md text-lg text-offwhite/75">
            Office lunches, team meetings, parties and big family orders. Send us the details and we&apos;ll set it all up with you by email, then invoice you for the order.
          </p>

          <ol className="mt-10 space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="rv flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-flame text-char">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="display text-2xl">
                    <span className="text-flame">0{i + 1}</span> {s.title}
                  </p>
                  <p className="text-offwhite/65">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="rv mt-10 text-sm text-offwhite/60">
            Prefer to write yourself? Email{" "}
            <a href={`mailto:${restaurant.email}?subject=${encodeURIComponent("Large order inquiry")}`} className="font-bold text-gold hover:underline">
              {restaurant.email}
            </a>
          </p>
        </div>

        <div className="rv lg:col-span-7">
          <div className="rounded-[2rem] border border-offwhite/10 bg-[#1b1b1b]/90 p-6 shadow-[0_60px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur md:p-10">
            {status === "sent" ? (
              <div className="py-16 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-flame text-char">
                  <Send className="h-7 w-7" />
                </span>
                <h3 className="display mt-6 text-5xl">Request sent!</h3>
                <p className="mx-auto mt-3 max-w-sm text-offwhite/70">Thanks! We&apos;ll email you back to confirm the details and send your invoice.</p>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-8 text-offwhite">
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2 flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-flame" />
                  <h3 className="display text-3xl">Large order request</h3>
                </div>

                <label className="block">
                  <span className={label}>Your name *</span>
                  <input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" />
                </label>
                <label className="block">
                  <span className={label}>Company / organization</span>
                  <input name="company" autoComplete="organization" className={field} placeholder="Optional" />
                </label>
                <label className="block">
                  <span className={label}>Email *</span>
                  <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
                </label>
                <label className="block">
                  <span className={label}>Phone</span>
                  <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="(775) 555-0123" />
                </label>

                <fieldset className="md:col-span-2">
                  <legend className={label}>Type of order *</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ORDER_TYPES.map((t, i) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="orderType" value={t} defaultChecked={i === 0} className="peer sr-only" required />
                        <span className="inline-block rounded-full border border-offwhite/15 px-4 py-2 text-sm font-semibold text-offwhite/75 transition peer-checked:border-flame peer-checked:bg-flame peer-checked:text-char peer-focus-visible:ring-2 peer-focus-visible:ring-gold hover:border-offwhite/40">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className={label}>Date needed</span>
                  <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
                </label>
                <label className="block">
                  <span className={label}>Pickup time</span>
                  <input name="time" type="time" className={`${field} [color-scheme:dark]`} />
                </label>
                <label className="block md:col-span-2">
                  <span className={`${label} inline-flex items-center gap-2`}>
                    <Users className="h-3.5 w-3.5" /> How many people?
                  </span>
                  <input name="headcount" type="number" min={1} inputMode="numeric" className={field} placeholder="e.g. 25" />
                </label>
                <label className="block md:col-span-2">
                  <span className={label}>What would you like to order? *</span>
                  <textarea
                    name="details"
                    required
                    rows={5}
                    className={`${field} resize-y`}
                    placeholder="e.g. 10 Beef Saltados, 8 Philly Cheesesteaks, 7 Umami Bowls, plus fries. Any allergies or special requests?"
                  />
                </label>

                {/* spam trap: hidden from people */}
                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div className="md:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-offwhite/50">We reply by email to confirm and send an invoice. Nothing is charged until you approve it.</p>
                  <button type="submit" disabled={status === "sending"} className="btn btn-flame shrink-0 disabled:opacity-60">
                    <Send className="h-4 w-4" /> {status === "sending" ? "Sending…" : "Send request"}
                  </button>
                </div>

                {status === "mailto" && (
                  <p className="md:col-span-2 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm text-cream" role="status">
                    Your email app should now be open with your request filled in. Just press <b>Send</b>. If nothing opened, email us at{" "}
                    <a href={`mailto:${restaurant.email}`} className="font-bold underline">{restaurant.email}</a>.
                  </p>
                )}
                {status === "error" && (
                  <p className="md:col-span-2 rounded-2xl border border-burnt/50 bg-burnt/15 p-4 text-sm text-cream" role="alert">
                    {error}{" "}
                    <a href={`mailto:${restaurant.email}`} className="font-bold underline">{restaurant.email}</a>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
