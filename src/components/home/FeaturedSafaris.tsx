import Link from "next/link";
import { SafariCard } from "@/components/cards/SafariCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedSafaris, getSafariTypes } from "@/lib/content";

export function FeaturedSafaris() {
  const safaris = getFeaturedSafaris().slice(0, 3);
  const types = getSafariTypes();

  return (
    <section className="section-pad bg-ivory-deep">
      <div className="container-page">
        <SectionHeading
          title="Featured safaris"
          description="Itineraries we plan most often, each one adjustable to your dates, pace and budget."
          action={
            <Button href="/safaris" variant="dark">
              Browse all safaris
            </Button>
          }
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {safaris.map((safari) => (
            <SafariCard key={safari.slug} safari={safari} />
          ))}
        </div>

        <div className="mt-14 border-t border-forest-900/10 pt-8">
          <p className="mb-4 font-display text-xl text-forest-950">Browse by style</p>
          <ul className="flex flex-wrap gap-3">
            {types.map((type) => (
              <li key={type.slug}>
                <Link
                  href={`/safaris?type=${type.slug}`}
                  className="inline-flex h-11 items-center rounded-full border border-forest-900/20 px-5 text-[0.9375rem] font-medium text-forest-900 transition-colors duration-300 hover:border-forest-900 hover:bg-forest-900 hover:text-ivory"
                >
                  {type.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
