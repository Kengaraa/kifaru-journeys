"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { CircleAlert, Minus, Plus } from "lucide-react";
import type { ChoiceOption } from "@/data/enquiry-options";
import { cn } from "@/lib/cn";

/* Shared look for every text control. */
export const controlClass =
  "w-full rounded-field border bg-paper px-4 text-base text-forest-950 placeholder:text-muted/70 transition-colors duration-200 hover:border-forest-900/40";

export function controlBorder(hasError: boolean) {
  return hasError ? "border-red-700" : "border-forest-900/20";
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm text-red-800">
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

interface FieldShellProps {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

function FieldShell({ id, label, optional, hint, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-medium text-forest-950">
        {label}
        {optional ? <span className="ml-2 font-normal text-muted">Optional</span> : null}
      </label>
      {hint ? <p className="mb-2 text-sm text-muted">{hint}</p> : null}
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type InputProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  name: string;
};

export function TextField({ label, optional, hint, error, className, ...props }: InputProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error}>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass, controlBorder(Boolean(error)), "h-14", className)}
        {...props}
      />
    </FieldShell>
  );
}

type AreaProps = Omit<ComponentProps<"textarea">, "id"> & {
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  name: string;
};

export function TextAreaField({ label, optional, hint, error, className, ...props }: AreaProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} optional={optional} hint={hint} error={error}>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass, controlBorder(Boolean(error)), "min-h-36 resize-y py-3.5", className)}
        {...props}
      />
    </FieldShell>
  );
}

type SelectProps = Omit<ComponentProps<"select">, "id"> & {
  label: string;
  options: ChoiceOption[];
  placeholder: string;
  error?: string;
  name: string;
};

export function SelectField({ label, options, placeholder, error, className, ...props }: SelectProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass, controlBorder(Boolean(error)), "h-14 cursor-pointer", className)}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

/* ---------------------------------------------------------------- */
/* Choice cards: native radios or checkboxes with a card appearance. */
/* ---------------------------------------------------------------- */

interface ChoiceGroupProps {
  legend: string;
  hint?: string;
  name: string;
  type: "radio" | "checkbox";
  options: ChoiceOption[];
  value: string | string[];
  onChange: (next: string | string[]) => void;
  error?: string;
  columns?: "two" | "three";
}

export function ChoiceGroup({
  legend,
  hint,
  name,
  type,
  options,
  value,
  onChange,
  error,
  columns = "two",
}: ChoiceGroupProps) {
  const errorId = useId();
  const selected = Array.isArray(value) ? value : [value];

  function toggle(optionValue: string) {
    if (type === "radio") {
      onChange(optionValue);
      return;
    }
    const exists = selected.includes(optionValue);
    onChange(exists ? selected.filter((v) => v !== optionValue) : [...selected, optionValue]);
  }

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1.5 text-[0.9375rem] font-medium text-forest-950">{legend}</legend>
      {hint ? <p className="mb-3 text-sm text-muted">{hint}</p> : null}
      <div
        className={cn(
          "mt-2 grid gap-3",
          columns === "three" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
        )}
      >
        {options.map((option) => {
          const checked = selected.includes(option.value);
          return (
            <label key={option.value} className="relative block cursor-pointer">
              <input
                type={type}
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => toggle(option.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex h-full min-h-[4.25rem] flex-col justify-center rounded-field border bg-paper px-4 py-3 transition-colors duration-200",
                  "hover:border-forest-900/40 peer-checked:border-forest-900 peer-checked:bg-forest-900 peer-checked:text-ivory",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-500",
                  error ? "border-red-700/60" : "border-forest-900/20",
                )}
              >
                <span className="font-medium leading-snug">{option.label}</span>
                {option.description ? (
                  <span
                    className={cn(
                      "mt-0.5 text-sm leading-snug",
                      checked ? "text-ivory/75" : "text-muted",
                    )}
                  >
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

/* ---------------------------------------------------------------- */
/* Stepper: for small whole numbers (adults, children, days).       */
/* ---------------------------------------------------------------- */

interface StepperProps {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  error?: string;
}

export function Stepper({ label, hint, value, min, max, onChange, error }: StepperProps) {
  const id = useId();
  const buttonClass =
    "flex size-11 items-center justify-center rounded-full border border-forest-900/25 text-forest-900 transition-colors hover:bg-forest-900 hover:text-ivory disabled:pointer-events-none disabled:opacity-40";

  return (
    <div role="group" aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className="text-[0.9375rem] font-medium text-forest-950">
        {label}
      </p>
      {hint ? <p className="text-sm text-muted">{hint}</p> : null}
      <div className="mt-2.5 flex items-center gap-4">
        <button
          type="button"
          className={buttonClass}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <output
          aria-live="polite"
          className="min-w-10 text-center font-display text-3xl text-forest-950"
        >
          {value}
        </output>
        <button
          type="button"
          className={buttonClass}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Checkbox                                                          */
/* ---------------------------------------------------------------- */

interface CheckboxProps {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export function CheckboxField({ label, checked, onChange, error }: CheckboxProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 shrink-0 cursor-pointer accent-forest-900"
        />
        <span className="text-[0.9375rem] text-forest-900">{label}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/** Hidden trap for bots. People never see or reach it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}
