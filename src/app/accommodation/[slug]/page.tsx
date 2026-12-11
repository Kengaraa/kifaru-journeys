import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { getAccommodation, getAccommodationItem, getDestination } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAccommodation().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getAccommodationItem(slug);
  if (!item) return {};
  return buildMetadata({
    title: item.name,
    description: item.summary,
    path: `/accommodation/${item.slug}`,
    image: item.image,
  });
}

export default async function AccommodationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getAccommodationItem(slug);
  if (!item) notFound();
  const destination = getDestination(item.destination);

  return (
    <>
      <PageHero
        title={item.name}
        description={item.summary}
        image={item.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Accommodation", href: "/accommodation" },
          { label: item.name },
        ]}
      />
      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div className="max-w-2xl">
            {item.isSample ? (
              <p className="mb-8 rounded-field border border-gold-500/40 bg-gold-400/10 px-5 py-4 text-sm text-earth-700">
                Illustrative listing. Replace with a confirmed property before launch.
              </p>
            ) : null}
            <div className="space-y-5">
              {item.description.map((paragraph) => (
                <p key={paragraph} className="type-lead text-forest-900">
                  {paragraph}
                </p>
              ))}
            </div>
            <h2 className="type-h3 mt-14 text-forest-950">Amenities</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {item.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-3 text-forest-900">
                  <Check className="size-4 text-gold-600" aria-hidden="true" />
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-card border border-forest-900/10 bg-paper p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-forest-950">{item.category}</h2>
            <p className="mt-4 flex items-start gap-3 text-muted">
              <MapPin className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
              <span>
                {destination ? (
                  <Link
                    href={`/destinations/${destination.slug}`}
                    className="underline decoration-forest-900/30 underline-offset-4 hover:decoration-gold-500"
                  >
                    {destination.name}
                  </Link>
                ) : null}
                , {item.locationNote}
              </span>
            </p>
            <Button href="/plan-your-safari" variant="dark" className="mt-8 w-full">
              Plan a safari
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
