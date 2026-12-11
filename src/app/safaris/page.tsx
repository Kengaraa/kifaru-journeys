import Link from "next/link";
import { Search, X } from "lucide-react";
import { SafariCard } from "@/components/cards/SafariCard";
import { PageHero } from "@/components/shared/PageHero";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  accommodationLevels,
  filterSafaris,
  getDestination,
  getDestinations,
  getSafariTypes,
} from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Safari packages in Kenya and Tanzania",
  description:
    "Private, group, luxury, budget, family and photography safaris across Kenya and Tanzania, with day-by-day itineraries and flexible dates.",
  path: "/safaris",
  image: "vehicle",
});

type SearchParams = Promise<{
  destination?: string;
  duration?: string;
  type?: string;
  accommodation?: string;
  q?: string;
}>;

const durationOptions = [
  { value: "1-3", label: "1 to 3 days" },
  { value: "4-6", label: "4 to 6 days" },
  { value: "7-plus", label: "7 days or more" },
];

const selectClass =
  "h-12 w-full rounded-field border border-forest-900/20 bg-paper px-4 text-base text-forest-950";

export default async function SafarisPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const destination = params.destination ?? "";
  const duration = params.duration ?? "";
  const type = params.type ?? "";
  const accommodation = params.accommodation ?? "";
  const q = (params.q ?? "").slice(0, 80);

  const types = getSafariTypes();
  const results = filterSafaris({ destination, duration, type, accommodation, q });
  const hasFilters = Boolean(destination || duration || type || accommodation || q);
  const durationLabel = durationOptions.find((o) => o.value === duration)?.label;
  const chips = [
    q && { label: `Search: ${q}`, drop: "q" },
    destination && getDestination(destination) && { label: getDestination(destination)!.name, drop: "destination" },
    durationLabel && { label: durationLabel, drop: "duration" },
    type && types.find((t) => t.slug === type) && { label: types.find((t) => t.slug === type)!.label, drop: "type" },
    accommodation && { label: accommodation, drop: "accommodation" },
  ].filter((c): c is { label: string; drop: string } => Boolean(c));
  const without = (drop: string) => {
    const next = new URLSearchParams();
    const all: Record<string, string> = { q, destination, duration, type, accommodation };
    for (const [key, value] of Object.entries(all)) if (value && key !== drop) next.set(key, value);
    const qs = next.toString();
    return qs ? `/safaris?${qs}` : "/safaris";
  };
  const activeType = types.find((t) => t.slug === type);

  return (
    <>
      <PageHero
        title="Safari packages"
        description="Ready-made itineraries you can use as they are or reshape. Every trip is quoted individually, so the dates, pace and accommodation are yours to set."
        image="vehicle"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Safaris" }]}
      />

      <section className="section-pad">
        <div className="container-page">
          <form
            method="get"
            action="/safaris"
            aria-label="Filter safaris"
            className="grid gap-4 rounded-card border border-forest-900/10 bg-paper p-5 sm:grid-cols-2 lg:grid-cols-4 lg:p-7"
          >
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="f-q" className="mb-1.5 block text-sm font-medium text-forest-950">
                Search safaris
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input id="f-q" name="q" type="search" defaultValue={q} placeholder="Try Mara, family, luxury or balloon" className={cn(selectClass, "pl-11")} />
              </div>
            </div>
            <div>
              <label htmlFor="f-destination" className="mb-1.5 block text-sm font-medium text-forest-950">
                Destination
              </label>
              <select id="f-destination" name="destination" defaultValue={destination} className={selectClass}>
                <option value="">All destinations</option>
                {getDestinations().map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-duration" className="mb-1.5 block text-sm font-medium text-forest-950">
                Trip length
              </label>
              <select id="f-duration" name="duration" defaultValue={duration} className={selectClass}>
                <option value="">Any length</option>
                {durationOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-type" className="mb-1.5 block text-sm font-medium text-forest-950">
                Safari style
              </label>
              <select id="f-type" name="type" defaultValue={type} className={selectClass}>
                <option value="">Any style</option>
                {types.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-accommodation" className="mb-1.5 block text-sm font-medium text-forest-950">
                Accommodation level
              </label>
              <select id="f-accommodation" name="accommodation" defaultValue={accommodation} className={selectClass}>
                <option value="">Any level</option>
                {accommodationLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 sm:col-span-2 lg:col-span-4 lg:justify-end">
              <button type="submit" className={cn(buttonClasses("dark", "md"), "h-12 flex-1 lg:flex-none lg:px-10")}>
                Apply filters
              </button>
              {hasFilters ? (
                <Link href="/safaris" className={cn(buttonClasses("outline-dark", "md"), "h-12")}>
                  Clear
                </Link>
              ) : null}
            </div>
          </form>

          {chips.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Active filters">
              {chips.map((chip) => (
                <li key={chip.drop}>
                  <Link href={without(chip.drop)} aria-label={`Remove filter: ${chip.label}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-forest-900 pl-4 pr-3 text-sm text-ivory hover:bg-forest-800">
                    {chip.label}
                    <X className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          {activeType ? (
            <p className="mt-6 max-w-2xl text-muted">{activeType.description}</p>
          ) : null}

          <p className="mt-8 text-sm text-muted" role="status">
            {results.length} {results.length === 1 ? "safari" : "safaris"}
            {destination && getDestination(destination)
              ? ` including ${getDestination(destination)?.name}`
              : ""}
          </p>

          {results.length > 0 ? (
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((safari) => (
                <li key={safari.slug}>
                  <SafariCard safari={safari} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-card border border-dashed border-forest-900/25 p-10 text-center">
              <h2 className="type-h3 text-forest-950">No safaris match those filters</h2>
              <p className="mx-auto mt-3 max-w-md text-muted">
                Try a different destination or length, or clear the filters. We can also build a
                custom itinerary for any combination.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/safaris" className={buttonClasses("dark")}>
                  Clear filters
                </Link>
                <Link href="/plan-your-safari" className={buttonClasses("outline-dark")}>
                  Plan a custom safari
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
