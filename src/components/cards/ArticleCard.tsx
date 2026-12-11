import Link from "next/link";
import { Clock } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { cn } from "@/lib/cn";
import type { Guide } from "@/types";

interface ArticleCardProps {
  guide: Guide;
  variant?: "feature" | "compact" | "default";
  className?: string;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function ArticleCard({ guide, variant = "default", className }: ArticleCardProps) {
  const meta = (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span className="font-medium text-gold-600">{guide.category}</span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="size-3.5" aria-hidden="true" />
        {guide.readingMinutes} min read
      </span>
    </p>
  );

  if (variant === "compact") {
    return (
      <article className={cn("group relative flex gap-5", className)}>
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-image bg-forest-900 sm:w-40">
          <SafariImage
            imageKey={guide.image}
            alt=""
            sizes="160px"
            width={600}
            className="transition-transform duration-700 ease-soft group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center gap-2">
          {meta}
          <h3 className="font-display text-xl leading-snug text-forest-950 sm:text-2xl">
            <Link href={`/guides/${guide.slug}`} className="after:absolute after:inset-0">
              {guide.title}
            </Link>
          </h3>
        </div>
      </article>
    );
  }

  const isFeature = variant === "feature";
  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-card bg-forest-900",
          isFeature ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[3/2]",
        )}
      >
        <SafariImage
          imageKey={guide.image}
          alt=""
          sizes={isFeature ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28rem, 50vw"}
          className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-6 flex flex-1 flex-col gap-3">
        {meta}
        <h3 className={cn("text-forest-950", isFeature ? "type-h3 lg:text-[2.25rem]" : "type-h3")}>
          <Link href={`/guides/${guide.slug}`} className="after:absolute after:inset-0">
            {guide.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{guide.excerpt}</p>
      </div>
    </article>
  );
}
