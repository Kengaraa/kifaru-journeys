import Link from "next/link";
import { Clock } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { TextLink } from "@/components/ui/TextLink";
import type { MenuData } from "./menu-data";

export function DestinationsPanel({ menu }: { menu: MenuData }) {
  const { destinationGroups, featuredDestination: featured } = menu;

  return (
    <div className="container-page py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1fr_21rem]">
        {destinationGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-4 border-b border-forest-900/10 pb-3 text-sm font-semibold text-gold-600">
              {group.title}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/destinations/${item.slug}`}
                    className="group -mx-3 block rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-forest-900/5"
                  >
                    <span className="block font-medium text-forest-950">{item.name}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">
                      {item.tagline}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <Link
          href={`/destinations/${featured.slug}`}
          className="group relative block overflow-hidden rounded-card bg-forest-900"
        >
          <div className="relative aspect-[4/3]">
            <SafariImage
              imageKey={featured.image}
              alt=""
              sizes="336px"
              width={900}
              className="transition-transform duration-700 ease-soft group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
            <p className="text-sm text-ivory/75">{featured.country}</p>
            <p className="font-display text-2xl">{featured.name}</p>
            <p className="mt-1 text-sm text-ivory/80">{featured.tagline}</p>
          </div>
        </Link>
      </div>

      <div className="mt-8 border-t border-forest-900/10 pt-5">
        <TextLink href="/destinations">View all destinations</TextLink>
      </div>
    </div>
  );
}

export function GuidesPanel({ menu }: { menu: MenuData }) {
  return (
    <div className="container-page py-10">
      <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
        <div>
          <p className="mb-4 border-b border-forest-900/10 pb-3 text-sm font-semibold text-gold-600">
            Browse by topic
          </p>
          <ul className="space-y-1">
            {menu.guideCategories.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="-mx-3 block rounded-xl px-3 py-2.5 font-medium text-forest-950 transition-colors duration-200 hover:bg-forest-900/5"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 border-b border-forest-900/10 pb-3 text-sm font-semibold text-gold-600">
            Latest articles
          </p>
          <ul className="grid gap-x-10 gap-y-1 md:grid-cols-2">
            {menu.latestGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="group -mx-3 block rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-forest-900/5"
                >
                  <span className="block font-display text-lg leading-snug text-forest-950">
                    {guide.title}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {guide.readingMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-forest-900/10 pt-5">
        <TextLink href="/guides">All travel guides</TextLink>
      </div>
    </div>
  );
}
