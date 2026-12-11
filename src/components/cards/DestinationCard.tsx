import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { cn } from "@/lib/cn";
import type { Destination } from "@/types";

interface DestinationCardProps {
  destination: Destination;
  /** Layout emphasis: "feature" cards are taller and use a larger title. */
  size?: "feature" | "default";
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function DestinationCard({
  destination,
  size = "default",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
}: DestinationCardProps) {
  const isFeature = size === "feature";

  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={cn(
        "group relative isolate block overflow-hidden rounded-card bg-forest-900",
        isFeature ? "min-h-[26rem] lg:min-h-[34rem]" : "min-h-[22rem]",
        className,
      )}
    >
      <SafariImage
        imageKey={destination.image}
        alt={`${destination.name}, ${destination.country}`}
        sizes={sizes}
        priority={priority}
        className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.045]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-forest-950/5" />

      <div className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-ivory/90 text-forest-950 opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
        <ArrowUpRight className="size-5" aria-hidden="true" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8">
        <p className="flex items-center gap-1.5 text-sm text-ivory/80">
          <MapPin className="size-3.5 text-gold-400" aria-hidden="true" />
          {destination.country}
        </p>
        <h3 className={cn("mt-2", isFeature ? "type-h2" : "type-h3")}>{destination.name}</h3>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-snug text-ivory/80">
          {destination.tagline}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Wildlife">
          {destination.wildlife.slice(0, isFeature ? 4 : 3).map((w) => (
            <li key={w} className="rounded-full border border-ivory/25 bg-forest-950/40 px-2.5 py-0.5 text-xs text-ivory/90 backdrop-blur-sm">
              {w}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-sm text-ivory/90">
          <Calendar className="size-4 text-gold-400" aria-hidden="true" />
          Best time: {destination.bestTime}
        </p>
      </div>
    </Link>
  );
}
