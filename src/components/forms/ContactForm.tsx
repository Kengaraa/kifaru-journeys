"use client";

import { useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, Loader, MessageCircle, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { whatsappUrl } from "@/config/site";
import { contactTopics } from "@/data/enquiry-options";
import { postJson } from "@/lib/api-client";
import { contactSchema } from "@/lib/validation";
import { Honeypot, SelectField, TextAreaField, TextField } from "./fields";

interface Values {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  website: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { fullName: "", email: "", phone: "", topic: "", message: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      requestAnimationFrame(() => {
        const first = Object.keys(next)[0];
        document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      });
      return;
    }

    setStatus("submitting");
    setServerError("");
    const result = await postJson("/api/contact", values);

    if (result.ok) {
      setReference(result.reference);
      setStatus("success");
      setValues(empty);
      return;
    }

    setStatus("error");
    setServerError(result.error);
    if (result.fieldErrors) {
      const next: Errors = {};
      for (const [key, messages] of Object.entries(result.fieldErrors)) {
        next[key as keyof Values] = messages[0];
      }
      setErrors(next);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-card border border-forest-900/10 bg-paper p-8 sm:p-10">
        <CircleCheck className="size-11 text-gold-600" strokeWidth={1.3} aria-hidden="true" />
        <h2 className="type-h3 mt-5 text-forest-950">Message sent</h2>
        <p className="mt-3 max-w-md text-muted">
          Thank you for getting in touch. We will reply by email. Your reference is{" "}
          <span className="font-semibold text-forest-950">{reference}</span>.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`${buttonClasses("outline-dark")} mt-8`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="relative rounded-card border border-forest-900/10 bg-paper p-6 sm:p-10"
    >
      <Honeypot value={values.website} onChange={(v) => update("website", v)} />
      <h2 className="type-h3 text-forest-950">Send us a message</h2>
      <p className="mt-2 text-muted">We read every message and reply by email.</p>

      <div className="mt-8 grid gap-6">
        <TextField
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          error={errors.fullName}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            error={errors.email}
          />
          <TextField
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            optional
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            error={errors.phone}
          />
        </div>
        <SelectField
          label="What is your message about?"
          name="topic"
          options={contactTopics}
          placeholder="Choose a topic"
          value={values.topic}
          onChange={(e) => update("topic", e.target.value)}
          error={errors.topic}
        />
        <TextAreaField
          label="Your message"
          name="message"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          error={errors.message}
          maxLength={3000}
        />
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-field border border-red-700/40 bg-red-50 p-4 text-sm text-red-900"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p>{serverError}</p>
            <a
              href={whatsappUrl("Hello, I tried to send a message on your website.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-medium underline underline-offset-4"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Message us on WhatsApp instead
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`${buttonClasses("dark", "lg")} mt-8 w-full sm:w-auto`}
      >
        {status === "submitting" ? (
          <Loader className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {status === "submitting" ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
