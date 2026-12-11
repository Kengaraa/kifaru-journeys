"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { Calendar, ChevronDown, Compass, MapPin, Search } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface Option {
  value: string;
  label: string;
}

interface QuickSearchProps {
  destinations: Option[];
  styles: Option[];
  className?: string;
}

const durations: Option[] = [
  { value: "1-3", label: "1 to 3 days" },
  { value: "4-6", label: "4 to 6 days" },
  { value: "7-plus", label: "7 days or more" },
];

function Field({
  id,
  label,
  name,
  icon: Icon,
  anyLabel,
  options,
}: {
  id: string;
  label: string;
  name: string;
  icon: typeof MapPin;
  anyLabel: string;
  options: Option[];
}) {
  return (
    <div className="relative flex flex-col rounded-field px-4 py-2.5 transition-colors focus-within:bg-forest-900/5 focus-within:ring-2 focus-within:ring-gold-500 lg:rounded-none lg:focus-within:rounded-field">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-muted">
        <Icon className="size-4 text-gold-600" aria-hidden="true" />
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue=""
        className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-7 text-base font-medium text-forest-950 focus:outline-none"
      >
        <option value="">{anyLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute bottom-3.5 right-4 size-4 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}

/** Hero search: sends the visitor to /safaris with matching filters applied. */
export function QuickSearch({ destinations, styles, className }: QuickSearchProps) {
  const router = useRouter();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const [key, value] of data.entries()) {
      if (typeof value === "string" && value) params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `/safaris?${query}` : "/safaris");
  }

  return (
    <form
      onSubmit={onSubmit}
      action="/safaris"
      method="get"
      aria-label="Find a safari"
      className={cn(
        "grid gap-1 rounded-card bg-ivory p-2.5 text-forest-950 shadow-panel sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center lg:divide-x lg:divide-forest-900/10",
        className,
      )}
    >
      <Field
        id="qs-destination"
        label="Destination"
        name="destination"
        icon={MapPin}
        anyLabel="All destinations"
        options={destinations}
      />
      <Field
        id="qs-duration"
        label="Trip length"
        name="duration"
        icon={Calendar}
        anyLabel="Any length"
        options={durations}
      />
      <Field
        id="qs-type"
        label="Safari style"
        name="type"
        icon={Compass}
        anyLabel="Any style"
        options={styles}
      />
      <div className="p-1 sm:col-span-2 lg:col-span-1 lg:pl-3">
        <button type="submit" className={cn(buttonClasses("dark", "lg"), "w-full lg:w-auto")}>
          <Search className="size-4" aria-hidden="true" />
          Find safaris
        </button>
      </div>
    </form>
  );
}
