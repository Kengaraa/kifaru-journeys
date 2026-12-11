import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Binoculars, Calendar, Check, MapPin, Sun } from "lucide-react";
import { SafariCard } from "@/components/cards/SafariCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { absoluteUrl } from "@/config/site";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { DestinationMap } from "@/components/shared/DestinationMap";
import { Gallery } from "@/components/shared/Gallery";
import { Reveal } from "@/components/ui/Reveal";
import {
  getDestination,
  getDestinations,
  getRelatedDestinations,
  getSafarisForDestination,
} from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};
  return buildMetadata({
    title: `${destination.name} safaris`,
    description: destination.summary,
    path: `/destinations/${destination.slug}`,
    image: destination.image,
  });
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const safaris = getSafarisForDestination(destination.slug);
  const related = getRelatedDestinations(destination.slug);
  const allDestinations = getDestinations();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: destination.name,
          description: destination.summary,
          url: absoluteUrl(`/destinations/${destination.slug}`),
          touristType: "Safari travellers",
          containedInPlace: { "@type": "Country", name: destination.country },
        }}
      />
      <PageHero
        title={destination.name}
        description={destination.tagline}
        image={destination.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div>
            <div className="max-w-2xl space-y-5">
              {destination.description.map((paragraph) => (
                <p key={paragraph} className="type-lead text-forest-900">
                  {paragraph}
                </p>
              ))}
            </div>

            <Reveal className="mt-12">
              <Gallery images={[destination.image, ...destination.gallery.filter((g) => g !== destination.image)]} label={destination.name} />
            </Reveal>

            <h2 className="type-h3 mt-14 text-forest-950">Destination highlights</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {destination.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-field border border-forest-900/10 bg-paper p-5 text-forest-900"
                >
                  <Check className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              <div className="rounded-card bg-forest-900 p-7 text-ivory">
                <Sun className="size-6 text-gold-400" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl">Best time to visit</h2>
                <p className="mt-3 text-lg text-gold-400">{destination.bestTime}</p>
                <p className="mt-2 text-[0.9375rem] text-ivory/75">{destination.bestTimeNote}</p>
              </div>
              <div className="rounded-card border border-forest-900/10 bg-paper p-7">
                <Binoculars className="size-6 text-gold-600" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl text-forest-950">Popular wildlife experiences</h2>
                <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-forest-900">
                  {destination.wildlife.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-card border border-forest-900/10 bg-paper p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-forest-950">At a glance</h2>
            <dl className="mt-6 space-y-5 text-[0.9375rem]">
              <div className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-forest-950">Location</dt>
                  <dd className="text-muted">{destination.location}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Calendar className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-forest-950">Best time to visit</dt>
                  <dd className="text-muted">
                    {destination.bestTime}. {destination.bestTimeNote}
                  </dd>
                </div>
              </div>
              <div>
                <dt className="font-medium text-forest-950">Wildlife and sights</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {destination.wildlife.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-forest-900/8 px-3 py-1 text-sm text-forest-900"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <Button
              href={`/plan-your-safari?destination=${destination.slug}`}
              variant="dark"
              className="mt-8 w-full"
            >
              Plan a safari here
            </Button>
          </aside>
        </div>
      </section>

      <section className="section-pad pt-0" aria-labelledby="where-heading">
        <div className="container-page">
          <h2 id="where-heading" className="type-h2 text-forest-950">Where it sits</h2>
          <p className="mt-3 max-w-xl text-muted">
            See how {destination.name} connects with the other parks on the circuit.
          </p>
          <div className="mt-10">
            <DestinationMap destinations={allDestinations} activeSlug={destination.slug} />
          </div>
        </div>
      </section>

      {safaris.length > 0 ? (
        <section className="section-pad bg-ivory-deep">
          <div className="container-page">
            <h2 className="type-h2 text-forest-950">Safaris including {destination.name}</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {safaris.map((safari) => (
                <SafariCard key={safari.slug} safari={safari} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="container-page">
          <h2 className="type-h2 text-forest-950">Combine with</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <DestinationCard destination={item} className="h-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
