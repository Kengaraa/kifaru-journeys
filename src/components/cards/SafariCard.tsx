import Link from "next/link";
import { ArrowRight, Bed, Clock, MapPin } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { getDestination } from "@/lib/content";
import { getSafariType } from "@/data/safari-types";
import type { Safari } from "@/types";

export function formatPrice(safari: Safari) {
  if (safari.priceFrom === undefined) return "Price on request";
  return `From $${safari.priceFrom.toLocaleString("en-US")}`;
}

export function SafariCard({ safari }: { safari: Safari }) {
  const places = safari.destinations
    .map((slug) => getDestination(slug)?.name)
    .filter((name): name is string => Boolean(name));
  const primaryType = getSafariType(safari.types[0]);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-forest-900/10 bg-paper transition-[color,border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-forest-900/25 hover:shadow-soft">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
          <SafariImage
            imageKey={safari.image}
            alt=""
            sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.04]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3.5 py-1.5 text-sm font-medium text-forest-950">
            {safari.durationDays} days
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {primaryType ? (
          <p className="text-sm font-medium text-gold-600">{primaryType.label}</p>
        ) : null}
        <h3 className="type-h3 mt-2 text-forest-950">
          <Link href={`/safaris/${safari.slug}`} className="after:absolute after:inset-0">
            {safari.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">
          {safari.summary}
        </p>

        <dl className="mt-5 space-y-2 text-sm text-forest-900">
          <div className="flex items-center gap-2.5">
            <dt className="sr-only">Duration</dt>
            <Clock className="size-4 shrink-0 text-gold-600" aria-hidden="true" />
            <dd>
              {safari.durationDays} days, {safari.durationDays - 1} nights
            </dd>
          </div>
          <div className="flex items-center gap-2.5">
            <dt className="sr-only">Accommodation</dt>
            <Bed className="size-4 shrink-0 text-gold-600" aria-hidden="true" />
            <dd>{safari.accommodationLevel}</dd>
          </div>
          <div className="flex items-start gap-2.5">
            <dt className="sr-only">Destinations</dt>
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden="true" />
            <dd>{places.join(", ")}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <p className="font-display text-lg text-forest-950">{formatPrice(safari)}</p>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-forest-900"
          >
            <span className="border-b border-current/30 pb-0.5 transition-colors duration-300 group-hover:border-gold-500">
              View details
            </span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
