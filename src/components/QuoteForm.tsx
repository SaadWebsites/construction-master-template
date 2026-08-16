"use client";

import Link from "next/link";
import { useState } from "react";
import { quoteOptions } from "@/data/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { FileUpload } from "./FileUpload";

interface QuoteData {
  projectType: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  projectSize: string;
  budget: string;
  timeline: string;
  description: string;
  name: string;
  email: string;
  phone: string;
  company: string;
}

const initialData: QuoteData = {
  projectType: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  projectSize: "",
  budget: "",
  timeline: "",
  description: "",
  name: "",
  email: "",
  phone: "",
  company: "",
};

const stepTitles = [
  "Project Type",
  "Project Location",
  "Project Size",
  "Estimated Budget",
  "Timeline",
  "Project Description",
  "Contact Information",
  "Review & Submit",
];

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  columns = 2,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  columns?: number;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal">
        {label} <span className="text-accent">*</span>
      </legend>
      <div
        className={cn("mt-3 grid gap-2", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-all duration-200",
              value === option
                ? "border-accent bg-accent text-coal shadow-[0_8px_20px_-10px_rgba(217,154,43,0.8)]"
                : "border-line bg-white text-charcoal hover:-translate-y-0.5 hover:border-charcoal",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function QuoteForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuoteData>(initialData);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [requestNumber, setRequestNumber] = useState("");

  function set<K extends keyof QuoteData>(key: K, value: QuoteData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  function stepValid(): boolean {
    switch (step) {
      case 1:
        return data.projectType !== "";
      case 2:
        return Boolean(data.address && data.city && data.state && data.zip);
      case 3:
        return data.projectSize !== "";
      case 4:
        return data.budget !== "";
      case 5:
        return data.timeline !== "";
      case 6:
        return data.description.trim().length >= 20;
      case 7:
        return (
          data.name.trim() !== "" &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) &&
          data.phone.trim() !== ""
        );
      default:
        return true;
    }
  }

  function next() {
    if (!stepValid()) {
      setError("Please complete this step before continuing.");
      return;
    }
    setStep((s) => Math.min(s + 1, 8));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
    setError("");
  }

  function submit() {
    setRequestNumber(`REQ-${Math.floor(10000 + Math.random() * 90000)}`);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-white p-10 text-center shadow-[0_30px_60px_-40px_rgba(23,24,26,0.4)] sm:p-14">
        <span className="animate-ping-accent flex h-20 w-20 items-center justify-center rounded-full bg-accent text-coal">
          <Icon name="check" size={40} />
        </span>
        <h2 className="mt-8 font-display text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
          Project Request Received
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
          Thank you. Our team will review your project information and contact
          you shortly. (Demo — no real quote request was sent.)
        </p>
        <p className="mt-8 rounded-lg border border-accent/40 bg-accent-soft px-6 py-3 font-display text-lg font-extrabold uppercase tracking-widest text-accent-strong">
          {requestNumber}
        </p>
        <p className="mt-2 text-xs uppercase tracking-widest text-muted">
          Demo request number
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-charcoal px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-accent hover:text-coal"
          >
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => {
              setData(initialData);
              setStep(1);
              setSubmitted(false);
            }}
            className="inline-flex items-center justify-center rounded-lg border border-charcoal px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-charcoal transition-colors hover:border-accent hover:text-accent"
          >
            Start Another Request
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-smoke px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
  const labelClass =
    "mb-1.5 block text-xs font-bold uppercase tracking-widest text-charcoal";
  const required = <span className="text-accent">*</span>;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(23,24,26,0.4)]">
      {/* Progress header */}
      <div className="border-b border-line bg-smoke px-6 py-5 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
            <span className="text-accent">Step {step} of 8</span> — {stepTitles[step - 1]}
          </p>
          <p className="hidden font-display text-sm font-extrabold uppercase tracking-widest text-muted sm:block">
            {Math.round((step / 8) * 100)}%
          </p>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-strong transition-all duration-500 ease-out"
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {step === 1 ? (
          <ChoiceGroup
            label="What type of project are you planning?"
            options={quoteOptions.projectTypes}
            value={data.projectType}
            onChange={(v) => set("projectType", v)}
            columns={2}
          />
        ) : null}

        {step === 2 ? (
          <fieldset>
            <legend className={labelClass}>
              Where is the project located? {required}
            </legend>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="q-address" className={labelClass}>Street Address {required}</label>
                <input
                  id="q-address"
                  type="text"
                  value={data.address}
                  onChange={(e) => set("address", e.target.value)}
                  className={inputClass}
                  placeholder="123 Main Street"
                />
              </div>
              <div>
                <label htmlFor="q-city" className={labelClass}>City {required}</label>
                <input
                  id="q-city"
                  type="text"
                  value={data.city}
                  onChange={(e) => set("city", e.target.value)}
                  className={inputClass}
                  placeholder="Springfield"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-state" className={labelClass}>State {required}</label>
                  <input
                    id="q-state"
                    type="text"
                    value={data.state}
                    onChange={(e) => set("state", e.target.value)}
                    className={inputClass}
                    placeholder="IL"
                  />
                </div>
                <div>
                  <label htmlFor="q-zip" className={labelClass}>ZIP {required}</label>
                  <input
                    id="q-zip"
                    type="text"
                    inputMode="numeric"
                    value={data.zip}
                    onChange={(e) => set("zip", e.target.value)}
                    className={inputClass}
                    placeholder="62704"
                  />
                </div>
              </div>
            </div>
          </fieldset>
        ) : null}

        {step === 3 ? (
          <ChoiceGroup
            label="Approximate project size"
            options={quoteOptions.projectSizes}
            value={data.projectSize}
            onChange={(v) => set("projectSize", v)}
            columns={2}
          />
        ) : null}

        {step === 4 ? (
          <ChoiceGroup
            label="Estimated budget"
            options={quoteOptions.budgets}
            value={data.budget}
            onChange={(v) => set("budget", v)}
            columns={2}
          />
        ) : null}

        {step === 5 ? (
          <ChoiceGroup
            label="When would you like to start?"
            options={quoteOptions.timelines}
            value={data.timeline}
            onChange={(v) => set("timeline", v)}
            columns={2}
          />
        ) : null}

        {step === 6 ? (
          <fieldset>
            <legend className={labelClass}>
              Describe your project {required}
            </legend>
            <p className="text-xs text-muted">
              Tell us about scope, finishes, constraints, or anything else we
              should know (min 20 characters).
            </p>
            <textarea
              rows={5}
              value={data.description}
              onChange={(e) => set("description", e.target.value)}
              className={cn(inputClass, "mt-3")}
              placeholder="e.g. We're renovating a 2,500 sq ft office suite — new layout, ceilings, and finishes, with work done after hours…"
            />
            <p className="mt-1.5 text-xs text-muted">
              {data.description.trim().length} / 20 characters minimum
            </p>
            <div className="mt-7">
              <FileUpload />
            </div>
          </fieldset>
        ) : null}

        {step === 7 ? (
          <fieldset>
            <legend className={labelClass}>Who should we contact? {required}</legend>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className={labelClass}>Full Name {required}</label>
                <input
                  id="q-name"
                  type="text"
                  value={data.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputClass}
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label htmlFor="q-company" className={labelClass}>Company</label>
                <input
                  id="q-company"
                  type="text"
                  value={data.company}
                  onChange={(e) => set("company", e.target.value)}
                  className={inputClass}
                  placeholder="Company (optional)"
                />
              </div>
              <div>
                <label htmlFor="q-email" className={labelClass}>Email {required}</label>
                <input
                  id="q-email"
                  type="email"
                  value={data.email}
                  onChange={(e) => set("email", e.target.value)}
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="q-phone" className={labelClass}>Phone {required}</label>
                <input
                  id="q-phone"
                  type="tel"
                  value={data.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputClass}
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>
          </fieldset>
        ) : null}

        {step === 8 ? (
          <div>
            <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-charcoal">
              Review Your Request
            </h2>
            <dl className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
              {[
                { label: "Project Type", value: data.projectType },
                { label: "Location", value: `${data.address}, ${data.city}, ${data.state} ${data.zip}` },
                { label: "Project Size", value: data.projectSize },
                { label: "Budget", value: data.budget },
                { label: "Timeline", value: data.timeline },
                { label: "Contact", value: `${data.name}${data.company ? ` (${data.company})` : ""}` },
                { label: "Email", value: data.email },
                { label: "Phone", value: data.phone },
              ].map((item) => (
                <div key={item.label} className="bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-widest text-accent">
                    {item.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-semibold text-charcoal">
                    {item.value || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border border-line bg-smoke p-4">
              <dt className="text-xs font-bold uppercase tracking-widest text-accent">
                Project Description
              </dt>
              <dd className="mt-1 break-words text-sm leading-relaxed text-charcoal">
                {data.description}
              </dd>
            </div>
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="mt-6 text-sm font-semibold text-red-600">
            {error}
          </p>
        ) : null}

        {/* Nav buttons */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={back}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-charcoal px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-charcoal transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="chevronRight" size={18} className="rotate-180" />
              Back
            </button>
          ) : (
            <span />
          )}
          {step < 8 ? (
            <button
              type="button"
              onClick={next}
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-lg bg-charcoal px-8 py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-accent hover:text-coal"
            >
              Continue
              <Icon name="arrowRight" size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-coal shadow-[0_10px_24px_-12px_rgba(217,154,43,0.8)] transition-colors hover:bg-charcoal hover:text-white"
            >
              Submit Request
              <Icon name="check" size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
