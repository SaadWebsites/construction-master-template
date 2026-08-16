"use client";

import { useState } from "react";
import { contactProjectTypes } from "@/data/site";
import { Icon } from "./Icon";

type Errors = Record<string, string>;

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  message: string;
}

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validate(): Errors {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!form.email.trim()) errs.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Enter a valid email address.";
    if (!form.phone.trim()) errs.phone = "Please enter your phone number.";
    if (!form.projectType) errs.projectType = "Select a project type.";
    if (form.message.trim().length < 10)
      errs.message = "Please add a few details about your project (min 10 characters).";
    return errs;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-white p-10 text-center shadow-[0_30px_60px_-40px_rgba(23,24,26,0.4)] sm:p-14">
        <span className="animate-ping-accent flex h-16 w-16 items-center justify-center rounded-full bg-accent text-coal">
          <Icon name="check" size={32} />
        </span>
        <h2 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tight text-charcoal">
          Message Received
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thank you, {form.name.split(" ")[0] || "friend"}. Our team will
          contact you within one business day. (Demo — no message was actually
          sent.)
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-accent hover:text-charcoal"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-smoke px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
  const errorText = (key: string) =>
    errors[key] ? (
      <p className="mt-1.5 text-xs font-semibold text-red-600">{errors[key]}</p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(23,24,26,0.4)] sm:p-8">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-charcoal">
        Send Us a Message
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass}
            placeholder="Your name"
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Phone <span className="text-accent">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass}
            placeholder="(555) 000-0000"
          />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="cf-company" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            className={inputClass}
            placeholder="Company (optional)"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-type" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Project Type <span className="text-accent">*</span>
          </label>
          <select
            id="cf-type"
            value={form.projectType}
            onChange={(e) => set("projectType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select a project type</option>
            {contactProjectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errorText("projectType")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="cf-message"
            rows={5}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={inputClass}
            placeholder="Tell us about your project…"
          />
          {errorText("message")}
        </div>
      </div>
      <button
        type="submit"
        className="btn-shine mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-coal shadow-[0_10px_24px_-12px_rgba(217,154,43,0.8)] transition-colors hover:bg-charcoal hover:text-white sm:w-auto"
      >
        Request a Quote
        <Icon name="arrowRight" size={18} />
      </button>
    </form>
  );
}
