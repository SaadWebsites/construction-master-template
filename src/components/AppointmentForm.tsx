"use client";

import { useState } from "react";
import { services } from "@/data/site";
import { Icon } from "./Icon";

const TIME_SLOTS = ["Morning", "Midday", "Afternoon"] as const;
const REQUIRED_FIELDS = ["name", "phone", "service", "date"] as const;

type AppointmentData = {
  name: string;
  phone: string;
  service: string;
  date: string;
  slot: string;
  notes: string;
};

const initial: AppointmentData = {
  name: "",
  phone: "",
  service: "",
  date: "",
  slot: TIME_SLOTS[0],
  notes: "",
};

export function AppointmentForm() {
  const [form, setForm] = useState<AppointmentData>(initial);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [requestNumber, setRequestNumber] = useState("");
  const today = new Date().toISOString().split("T")[0];

  function set<K extends keyof AppointmentData>(key: K, value: AppointmentData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => prev.filter((f) => f !== key));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const missing = REQUIRED_FIELDS.filter((f) => form[f].trim() === "");
    if (missing.length > 0) {
      setErrors(missing);
      return;
    }
    setRequestNumber(`APT-${Math.floor(10000 + Math.random() * 90000)}`);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-white p-8 text-center text-charcoal shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)]">
        <span className="animate-ping-accent flex h-16 w-16 items-center justify-center rounded-full bg-accent text-coal">
          <Icon name="check" size={32} />
        </span>
        <h2 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tight">
          Appointment Requested
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thanks, {form.name.split(" ")[0] || "friend"}. Our team will confirm
          your {form.service.toLowerCase()} visit shortly. (Demo — nothing was
          sent.)
        </p>
        <p className="mt-6 rounded-lg border border-accent/40 bg-accent-soft px-5 py-2 font-display text-lg font-extrabold uppercase tracking-widest text-accent-strong">
          {requestNumber}
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-accent hover:text-charcoal"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-smoke px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
  const labelClass =
    "mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-charcoal";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white text-charcoal shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
      <div className="relative overflow-hidden bg-charcoal px-6 py-5 text-white">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl"
        />
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
          <Icon name="calendar" size={14} />
          Free Consultation
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight">
          Book an Appointment
        </h2>
        <p className="mt-1 text-xs text-white/60">
          Pick a date and we&apos;ll visit your site.
        </p>
      </div>

      <form onSubmit={submit} noValidate className="p-6">
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="apt-name" className={labelClass}>
                Name <span className="text-accent">*</span>
              </label>
              <input
                id="apt-name"
                type="text"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className={inputClass}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="apt-phone" className={labelClass}>
                Phone <span className="text-accent">*</span>
              </label>
              <input
                id="apt-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={inputClass}
                placeholder="(555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label htmlFor="apt-service" className={labelClass}>
              Service <span className="text-accent">*</span>
            </label>
            <select
              id="apt-service"
              value={form.service}
              onChange={(e) => set("service", e.target.value)}
              className={inputClass}
            >
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="apt-date" className={labelClass}>
              Preferred Date <span className="text-accent">*</span>
            </label>
            <input
              id="apt-date"
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              className={inputClass}
            />
          </div>

          <fieldset>
            <legend className={labelClass}>Time of day</legend>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={form.slot === slot}
                  onClick={() => set("slot", slot)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    form.slot === slot
                      ? "border-accent bg-accent text-coal"
                      : "border-line bg-smoke text-charcoal hover:border-accent hover:text-accent"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="apt-notes" className={labelClass}>
              Project Notes
            </label>
            <textarea
              id="apt-notes"
              rows={3}
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              className={inputClass}
              placeholder="Tell us briefly about the project (optional)"
            />
          </div>

          {errors.length > 0 ? (
            <p role="alert" className="text-xs font-semibold text-red-600">
              Please fill in the highlighted fields.
            </p>
          ) : null}

          <button
            type="submit"
            className="btn-shine inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-coal shadow-[0_10px_24px_-12px_rgba(217,154,43,0.8)] transition-colors hover:bg-charcoal hover:text-white"
          >
            <Icon name="calendar" size={18} />
            Book Appointment
          </button>
        </div>
      </form>
    </div>
  );
}
