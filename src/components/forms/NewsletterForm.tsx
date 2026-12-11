"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleCheck, Loader, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ source = "homepage" }: { source?: string }) {
  const inputId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!emailPattern.test(value)) {
      setStatus("error");
      setMessage("Enter a valid email address, for example name@example.com.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    const honeypot = (event.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source, website: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again in a moment.");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("We could not reach the server. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-4 rounded-card bg-forest-900 p-6 text-ivory">
        <CircleCheck className="mt-0.5 size-6 shrink-0 text-gold-400" aria-hidden="true" />
        <div>
          <p className="font-display text-xl">You are on the list</p>
          <p className="mt-1 text-ivory/75">Thank you. Your first note will arrive soon.</p>
        </div>
      </div>
    );
  }

  const hasError = status === "error";

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={inputId}
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          required
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={cn(
            "h-14 flex-1 rounded-full border bg-paper px-6 text-base text-forest-950 placeholder:text-muted/80",
            hasError ? "border-red-700" : "border-forest-900/20",
          )}
        />
        {/* Honeypot: hidden from people, tempting to bots. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className={buttonClasses("dark", "lg")}
        >
          {status === "submitting" ? (
            <Loader className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {status === "submitting" ? "Subscribing" : "Subscribe"}
        </button>
      </div>

      <p
        id={errorId}
        role="alert"
        className={cn("mt-3 min-h-6 text-sm", hasError ? "text-red-800" : "text-transparent")}
      >
        {hasError ? message : "\u00a0"}
      </p>
    </form>
  );
}
