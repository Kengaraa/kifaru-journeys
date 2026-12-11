import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bed, Calendar, Check, Clock, MapPin, Minus, Plus } from "lucide-react";
import { formatPrice } from "@/components/cards/SafariCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { absoluteUrl, whatsappUrl } from "@/config/site";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { SafariCard } from "@/components/cards/SafariCard";
import { Gallery } from "@/components/shared/Gallery";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { getDestination, getRelatedSafaris, getSafari, getSafaris } from "@/lib/content";
import type { ImageKey } from "@/data/images";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSafaris().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const safari = getSafari(slug);
  if (!safari) return {};
  return buildMetadata({
    title: safari.title,
    description: safari.summary,
    path: `/safaris/${safari.slug}`,
    image: safari.image,
  });
}

export default async function SafariPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const safari = getSafari(slug);
  if (!safari) notFound();

  const places = safari.destinations.flatMap((s) => {
    const d = getDestination(s);
    return d ? [d] : [];
  });

  const galleryImages = Array.from(
    new Set<ImageKey>([safari.image, ...places.flatMap((p) => [p.image, ...p.gallery])]),
  ).slice(0, 6);
  const relatedSafaris = getRelatedSafaris(safari.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: safari.title,
          description: safari.summary,
          url: absoluteUrl(`/safaris/${safari.slug}`),
          touristType: "Safari travellers",
          itinerary: safari.itinerary.map((day, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: day.title,
          })),
        }}
      />
      <PageHero
        title={safari.title}
        description={safari.tagline}
        image={safari.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Safaris", href: "/safaris" },
          { label: safari.title },
        ]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div className="min-w-0">
            <div className="max-w-2xl space-y-5">
              {safari.overview.map((paragraph) => (
                <p key={paragraph} className="type-lead text-forest-900">
                  {paragraph}
                </p>
              ))}
            </div>

            <Reveal className="mt-12">
              <Gallery images={galleryImages} label={safari.title} />
            </Reveal>

            <h2 className="type-h2 mt-16 text-forest-950">Day-by-day itinerary</h2>
            <p className="mt-3 text-muted">
              {safari.durationDays} days across {places.map((p) => p.name).join(", ")}.
            </p>
            <ol className="relative mt-10 space-y-0">
              {safari.itinerary.map((day) => (
                <li key={day.day} className="relative grid grid-cols-[3.25rem_1fr] gap-5 py-8 sm:gap-8">
                  <span aria-hidden="true" className="absolute left-6 top-14 bottom-0 w-px bg-forest-900/15 [li:last-child_&]:hidden" />
                  <span className="relative flex size-12 flex-col items-center justify-center rounded-full bg-forest-900 text-ivory">
                    <span className="text-[0.625rem] uppercase leading-none tracking-wider text-gold-400">Day</span>
                    <span className="font-display text-lg leading-none">{day.day}</span>
                  </span>
                  <div>
                    <h3 className="type-h3 text-forest-950">{day.title}</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                      <MapPin className="size-3.5 text-gold-600" aria-hidden="true" />
                      {day.location}
                    </p>
                    <p className="mt-4 max-w-2xl text-forest-900">{day.description}</p>
                    {day.overnight ? (
                      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sand-light/60 px-4 py-2 text-sm text-earth-700">
                        <Bed className="size-4 text-gold-600" aria-hidden="true" />
                        Overnight: {day.overnight}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-10 border-t border-forest-900/10 pt-12 md:grid-cols-2">
              <div>
                <h2 className="type-h3 text-forest-950">What is included</h2>
                <ul className="mt-5 space-y-3">
                  {safari.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-forest-900">
                      <Plus className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="type-h3 text-forest-950">What is not included</h2>
                <ul className="mt-5 space-y-3">
                  {safari.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-forest-900">
                      <Minus className="mt-1 size-4 shrink-0 text-earth-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="type-h2 mt-16 text-forest-950">Frequently asked questions</h2>
            <div className="mt-8 divide-y divide-forest-900/10 border-y border-forest-900/10">
              {safari.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-forest-950 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus
                      className="size-5 shrink-0 text-gold-600 transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 max-w-2xl text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-card border border-forest-900/10 bg-paper p-7 lg:sticky lg:top-28">
            <p className="font-display text-3xl text-forest-950">{formatPrice(safari)}</p>
            {safari.priceNote ? <p className="mt-2 text-sm text-muted">{safari.priceNote}</p> : null}

            <dl className="mt-7 space-y-4 border-t border-forest-900/10 pt-6 text-[0.9375rem]">
              <div className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Duration</dt>
                  <dd>{safari.durationDays} days, {safari.durationDays - 1} nights</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Destinations</dt>
                  <dd>
                    {places.map((place, index) => (
                      <span key={place.slug}>
                        <Link href={`/destinations/${place.slug}`} className="underline decoration-forest-900/30 underline-offset-4 hover:decoration-gold-500">
                          {place.name}
                        </Link>
                        {index < places.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Bed className="size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Accommodation</dt>
                  <dd>{safari.accommodationLevel} accommodation</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="size-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Best time</dt>
                  <dd>Best time: {safari.bestTime}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 space-y-3">
              <Button href={`/plan-your-safari?safari=${safari.slug}`} variant="dark" className="w-full">
                Enquire about this safari
              </Button>
              <ButtonAnchor
                href={whatsappUrl(`Hello, I would like to ask about the ${safari.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-dark"
                className="w-full"
              >
                <WhatsAppIcon className="size-4" />
                Ask on WhatsApp
              </ButtonAnchor>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-muted">
              <Check className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden="true" />
              Dates, accommodation and route can all be adjusted.
            </p>
          </aside>
        </div>
      </section>

      {relatedSafaris.length > 0 ? (
        <section className="section-pad bg-ivory-deep">
          <div className="container-page">
            <h2 className="type-h2 text-forest-950">Related safaris</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedSafaris.map((item) => (
                <li key={item.slug}>
                  <SafariCard safari={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="container-page">
          <h2 className="type-h2 text-forest-950">Places on this safari</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((place) => (
              <li key={place.slug}>
                <DestinationCard destination={place} className="h-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/10 bg-paper/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <Button href={`/plan-your-safari?safari=${safari.slug}`} variant="dark" className="w-full">
          Enquire about this safari
        </Button>
      </div>
      <div aria-hidden="true" className="h-20 lg:hidden" />
    </>
  );
}
