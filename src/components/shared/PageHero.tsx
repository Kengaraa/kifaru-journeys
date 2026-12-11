import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SafariImage } from "@/components/ui/SafariImage";
import type { ImageKey } from "@/data/images";

interface PageHeroProps {
  title: string;
  description?: string;
  image: ImageKey;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}

/** Dark, image-led header used at the top of every inner page. */
export function PageHero({ title, description, image, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 text-ivory">
      <div className="absolute inset-0 -z-10">
        <SafariImage imageKey={image} alt="" sizes="100vw" priority width={2200} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/60 to-transparent" />
      </div>

      <div className="container-page pb-14 pt-36 sm:pb-20 sm:pt-44">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ivory/75">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-gold-400">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ivory">
                      {crumb.label}
                    </span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] font-[350] leading-[1.02] tracking-[-0.025em]">
          {title}
        </h1>
        {description ? (
          <p className="type-lead mt-6 max-w-2xl text-ivory/80">{description}</p>
        ) : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
