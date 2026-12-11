import Link from "next/link";
import { MapPin } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { getDestination } from "@/lib/content";
import type { Accommodation } from "@/types";

export function AccommodationCard({ item }: { item: Accommodation }) {
  const destination = getDestination(item.destination);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-forest-900/10 bg-paper transition-colors duration-300 hover:border-forest-900/25">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
        <SafariImage
          imageKey={item.image}
          alt=""
          sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3.5 py-1.5 text-sm font-medium text-forest-950">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="type-h3 text-forest-950">
          <Link href={`/accommodation/${item.slug}`} className="after:absolute after:inset-0">
            {item.name}
          </Link>
        </h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <MapPin className="size-4 text-gold-600" aria-hidden="true" />
          {destination?.name}, {item.locationNote}
        </p>
        <p className="mt-4 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{item.summary}</p>
      </div>
    </article>
  );
}
