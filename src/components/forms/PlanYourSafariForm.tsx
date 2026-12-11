"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  Loader,
  MessageCircle,
  Pencil,
  Send,
} from "lucide-react";
import { Button, ButtonAnchor, buttonClasses } from "@/components/ui/Button";
import { whatsappUrl } from "@/config/site";
import {
  NOT_SURE,
  accommodationOptions,
  budgetOptions,
  destinationOptions,
  labelFor,
  safariStyleOptions,
} from "@/data/enquiry-options";
import { postJson } from "@/lib/api-client";
import { cn } from "@/lib/cn";
import { enquiryStepSchemas } from "@/lib/validation";
import {
  CheckboxField,
  ChoiceGroup,
  Honeypot,
  Stepper,
  TextAreaField,
  TextField,
} from "./fields";

export interface EnquiryPrefill {
  destinations?: string[];
  safariType?: string;
  days?: number;
  safariSlug?: string;
  safariTitle?: string;
}

interface Draft {
  fullName: string;
  email: string;
  phone: string;
  destinations: string[];
  safariType: string;
  startDate: string;
  datesFlexible: boolean;
  adults: number;
  children: number;
  days: number;
  accommodation: string;
  budget: string;
  message: string;
  consent: boolean;
  website: string;
}

type Errors = Partial<Record<keyof Draft, string>>;

const steps = [
  { title: "About you", short: "You" },
  { title: "Your safari", short: "Safari" },
  { title: "Dates and group", short: "Dates" },
  { title: "Preferences", short: "Style" },
  { title: "Review and send", short: "Send" },
] as const;

const stepHeadings = [
  "Let us know who we are planning for",
  "Where would you like to go?",
  "When and with whom?",
  "How would you like to travel?",
  "Check your details and send",
] as const;

const fieldsByStep: (keyof Draft)[][] = [
  ["fullName", "email", "phone"],
  ["destinations", "safariType"],
  ["startDate", "datesFlexible", "adults", "children", "days"],
  ["accommodation", "budget"],
  ["message", "consent"],
];

function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function formatDate(iso: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function PlanYourSafariForm({ prefill }: { prefill?: EnquiryPrefill }) {
  const [draft, setDraft] = useState<Draft>({
    fullName: "",
    email: "",
    phone: "",
    destinations: prefill?.destinations ?? [],
    safariType: prefill?.safariType ?? "",
    startDate: "",
    datesFlexible: false,
    adults: 2,
    children: 0,
    days: prefill?.days ?? 5,
    accommodation: "",
    budget: "",
    message: "",
    consent: false,
    website: "",
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasMoved = useRef(false);

  const min = useMemo(() => todayIso(), []);
  const isLast = step === steps.length - 1;

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  // Move focus to the step heading after navigating, so keyboard and
  // screen-reader users land at the top of the new step.
  useEffect(() => {
    if (!hasMoved.current) return;
    headingRef.current?.focus();
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, status]);

  function validateStep(index: number): boolean {
    const result = enquiryStepSchemas[index].safeParse(draft);
    if (result.success) {
      setErrors((current) => {
        const next = { ...current };
        for (const key of fieldsByStep[index]) delete next[key];
        return next;
      });
      return true;
    }
    const next: Errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof Draft | undefined;
      if (key && !next[key]) next[key] = issue.message;
    }
    setErrors((current) => ({ ...current, ...next }));

    // Focus the first invalid control.
    requestAnimationFrame(() => {
      const first = Object.keys(next)[0];
      const target =
        document.querySelector<HTMLElement>(`[name="${first}"]`) ??
        document.querySelector<HTMLElement>('[aria-invalid="true"]');
      target?.focus();
    });
    return false;
  }

  function goNext() {
    if (!validateStep(step)) return;
    hasMoved.current = true;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function goBack() {
    hasMoved.current = true;
    setStep((current) => Math.max(current - 1, 0));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isLast) {
      goNext();
      return;
    }

    // Re-check every step so nothing skipped slips through.
    for (let index = 0; index < steps.length; index += 1) {
      if (!validateStep(index)) {
        hasMoved.current = true;
        setStep(index);
        return;
      }
    }

    setStatus("submitting");
    setServerError("");

    const result = await postJson("/api/enquiry", {
      ...draft,
      message: draft.message.trim(),
      safariSlug: prefill?.safariSlug,
    });

    hasMoved.current = true;
    if (result.ok) {
      setReference(result.reference);
      setStatus("success");
      return;
    }

    setStatus("error");
    setServerError(result.error);

    if (result.fieldErrors) {
      const next: Errors = {};
      for (const [key, messages] of Object.entries(result.fieldErrors)) {
        next[key as keyof Draft] = messages[0];
      }
      setErrors(next);
      const firstKey = Object.keys(next)[0] as keyof Draft | undefined;
      const stepWithError = fieldsByStep.findIndex((fields) => firstKey && fields.includes(firstKey));
      if (stepWithError >= 0) setStep(stepWithError);
    }
  }

  /* ----------------------------- Success ----------------------------- */
  if (status === "success") {
    return (
      <div
        ref={cardRef}
        className="rounded-card border border-forest-900/10 bg-paper p-8 sm:p-12"
      >
        <CircleCheck className="size-12 text-gold-600" strokeWidth={1.3} aria-hidden="true" />
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="type-h2 mt-6 text-forest-950 focus:outline-none"
        >
          Thank you, {draft.fullName.split(" ")[0]}. Your enquiry is in.
        </h2>
        <p className="type-lead mt-5 max-w-xl text-muted">
          We have your details and will reply to {draft.email} with a written itinerary idea.
        </p>
        <p className="mt-6 inline-flex rounded-full bg-forest-900/8 px-5 py-2 text-[0.9375rem] text-forest-900">
          Your reference: <span className="ml-2 font-semibold tracking-wide">{reference}</span>
        </p>

        <ol className="mt-10 space-y-4 border-t border-forest-900/10 pt-8">
          {[
            "We read your enquiry and check availability for your dates.",
            "We send a day-by-day itinerary with accommodation options and what is included.",
            "You adjust anything you like before deciding.",
          ].map((item, index) => (
            <li key={item} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-900 text-sm text-ivory">
                {index + 1}
              </span>
              <span className="pt-0.5 text-forest-900">{item}</span>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/safaris" variant="dark">
            Browse safaris while you wait
          </Button>
          <ButtonAnchor
            href={whatsappUrl(`Hello, I just sent a safari enquiry (${reference}).`)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-dark"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message us on WhatsApp
          </ButtonAnchor>
        </div>
      </div>
    );
  }

  /* ------------------------------ Form ------------------------------- */
  return (
    <div ref={cardRef} className="scroll-mt-28 rounded-card border border-forest-900/10 bg-paper">
      {/* Progress */}
      <div className="border-b border-forest-900/10 p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-xl text-forest-950">{steps[step].title}</p>
          <p className="text-sm text-muted">
            Step {step + 1} of {steps.length}
          </p>
        </div>
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-forest-900/10"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={step + 1}
          aria-label="Enquiry progress"
        >
          <div
            className="h-full rounded-full bg-gold-500 transition-[width] duration-500 ease-soft"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <ol className="mt-4 hidden justify-between sm:flex">
          {steps.map((item, index) => {
            const state = index < step ? "done" : index === step ? "current" : "todo";
            return (
              <li
                key={item.title}
                aria-current={state === "current" ? "step" : undefined}
                className="flex items-center gap-2 text-sm"
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-xs",
                    state === "todo" && "border border-forest-900/25 text-muted",
                    state === "current" && "bg-forest-900 text-ivory",
                    state === "done" && "bg-gold-500 text-forest-950",
                  )}
                >
                  {state === "done" ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}
                </span>
                <span className={state === "todo" ? "text-muted" : "font-medium text-forest-950"}>
                  {item.short}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <form onSubmit={onSubmit} noValidate className="relative p-6 sm:p-8">
        <Honeypot value={draft.website} onChange={(v) => update("website", v)} />

        {prefill?.safariTitle ? (
          <p className="mb-6 rounded-field bg-gold-400/15 px-5 py-3.5 text-[0.9375rem] text-earth-700">
            Enquiring about <strong className="font-semibold">{prefill.safariTitle}</strong>. We have
            filled in what we can; change anything below.
          </p>
        ) : null}

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="type-h3 mb-8 text-forest-950 focus:outline-none"
        >
          {stepHeadings[step]}
        </h2>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-8"
        >
            {step === 0 && (
              <div className="grid gap-6">
                <TextField
                  label="Full name"
                  name="fullName"
                  autoComplete="name"
                  value={draft.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  error={errors.fullName}
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={draft.email}
                    onChange={(e) => update("email", e.target.value)}
                    error={errors.email}
                  />
                  <TextField
                    label="Phone or WhatsApp"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+44 7700 900000"
                    value={draft.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    error={errors.phone}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <ChoiceGroup
                  legend="Preferred destinations"
                  hint="Choose as many as you like."
                  name="destinations"
                  type="checkbox"
                  columns="three"
                  options={destinationOptions}
                  value={draft.destinations}
                  onChange={(next) => {
                    const list = next as string[];
                    // "Not sure" is exclusive: choosing it clears the others, and vice versa.
                    const added = list.find((v) => !draft.destinations.includes(v));
                    update(
                      "destinations",
                      added === NOT_SURE ? [NOT_SURE] : list.filter((v) => v !== NOT_SURE),
                    );
                  }}
                  error={errors.destinations}
                />
                <ChoiceGroup
                  legend="Safari style"
                  name="safariType"
                  type="radio"
                  columns="three"
                  options={safariStyleOptions}
                  value={draft.safariType}
                  onChange={(next) => update("safariType", next as string)}
                  error={errors.safariType}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
                  <TextField
                    label="Preferred start date"
                    name="startDate"
                    type="date"
                    min={min}
                    value={draft.startDate}
                    onChange={(e) => update("startDate", e.target.value)}
                    error={errors.startDate}
                  />
                  <div className="sm:pt-8">
                    <CheckboxField
                      label="My dates are flexible"
                      checked={draft.datesFlexible}
                      onChange={(v) => update("datesFlexible", v)}
                    />
                  </div>
                </div>
                <div className="grid gap-8 sm:grid-cols-3">
                  <Stepper
                    label="Adults"
                    hint="18 and over"
                    value={draft.adults}
                    min={1}
                    max={20}
                    onChange={(v) => update("adults", v)}
                    error={errors.adults}
                  />
                  <Stepper
                    label="Children"
                    hint="Under 18"
                    value={draft.children}
                    min={0}
                    max={10}
                    onChange={(v) => update("children", v)}
                    error={errors.children}
                  />
                  <Stepper
                    label="Days"
                    hint="Trip length"
                    value={draft.days}
                    min={2}
                    max={30}
                    onChange={(v) => update("days", v)}
                    error={errors.days}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <ChoiceGroup
                  legend="Accommodation preference"
                  name="accommodation"
                  type="radio"
                  columns="three"
                  options={accommodationOptions}
                  value={draft.accommodation}
                  onChange={(next) => update("accommodation", next as string)}
                  error={errors.accommodation}
                />
                <ChoiceGroup
                  legend="Estimated budget per person"
                  hint="Excluding international flights. A rough range is fine."
                  name="budget"
                  type="radio"
                  columns="three"
                  options={budgetOptions}
                  value={draft.budget}
                  onChange={(next) => update("budget", next as string)}
                  error={errors.budget}
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <dl className="divide-y divide-forest-900/10 rounded-field border border-forest-900/10">
                  {[
                    {
                      label: "Contact",
                      value: `${draft.fullName}, ${draft.email}, ${draft.phone}`,
                      step: 0,
                    },
                    {
                      label: "Safari",
                      value: `${draft.destinations
                        .map((v) => labelFor(destinationOptions, v))
                        .join(", ")}. ${labelFor(safariStyleOptions, draft.safariType)}`,
                      step: 1,
                    },
                    {
                      label: "Dates and group",
                      value: `From ${formatDate(draft.startDate)}${
                        draft.datesFlexible ? " (flexible)" : ""
                      }. ${draft.adults} adult${draft.adults === 1 ? "" : "s"}${
                        draft.children
                          ? `, ${draft.children} child${draft.children === 1 ? "" : "ren"}`
                          : ""
                      }. ${draft.days} days`,
                      step: 2,
                    },
                    {
                      label: "Preferences",
                      value: `${labelFor(accommodationOptions, draft.accommodation)}. Budget: ${labelFor(
                        budgetOptions,
                        draft.budget,
                      )}`,
                      step: 3,
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-4 p-4 sm:px-5">
                      <div>
                        <dt className="text-sm text-muted">{row.label}</dt>
                        <dd className="mt-0.5 text-forest-950">{row.value}</dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          hasMoved.current = true;
                          setStep(row.step);
                        }}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-forest-900 hover:bg-forest-900/8"
                        aria-label={`Edit ${row.label.toLowerCase()}`}
                      >
                        <Pencil className="size-3.5" aria-hidden="true" />
                        Edit
                      </button>
                    </div>
                  ))}
                </dl>

                <TextAreaField
                  label="Anything else we should know?"
                  optional
                  name="message"
                  hint="Special occasions, mobility needs, interests, animals you most want to see."
                  value={draft.message}
                  onChange={(e) => update("message", e.target.value)}
                  error={errors.message}
                  maxLength={2000}
                />

                <CheckboxField
                  label="I agree that Kifaru Journeys may contact me about this enquiry."
                  checked={draft.consent}
                  onChange={(v) => update("consent", v)}
                  error={errors.consent}
                />

                {status === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-field border border-red-700/40 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p>{serverError}</p>
                      <a
                        href={whatsappUrl("Hello, I tried to send a safari enquiry on your website.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-medium underline underline-offset-4"
                      >
                        Message us on WhatsApp instead
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
        </motion.div>

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-forest-900/10 pt-6 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0 || status === "submitting"}
            className={cn(
              buttonClasses("outline-dark", "lg"),
              step === 0 && "invisible",
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </button>

          {isLast ? (
            <button
              type="submit"
              disabled={status === "submitting"}
              className={buttonClasses("primary", "lg")}
            >
              {status === "submitting" ? (
                <Loader className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              {status === "submitting" ? "Sending your enquiry" : "Send enquiry"}
            </button>
          ) : (
            <button type="submit" className={buttonClasses("dark", "lg")}>
              Continue
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
