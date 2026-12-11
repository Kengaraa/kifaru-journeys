import { DestinationCard } from "@/components/cards/DestinationCard";
import { DestinationMap } from "@/components/shared/DestinationMap";
import { PageHero } from "@/components/shared/PageHero";
import { getDestinations } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Safari destinations in Kenya, Tanzania and Zanzibar",
  description:
    "Explore the Masai Mara, Amboseli, Serengeti, Ngorongoro, Tarangire, Lake Manyara, Tsavo and Zanzibar, with best times to visit and main attractions.",
  path: "/destinations",
  image: "savanna",
});

export default function DestinationsPage() {
  const destinations = getDestinations();

  return (
    <>
      <PageHero
        title="Safari destinations"
        description="Eight places across Kenya, Tanzania and the Zanzibar coast. Each one offers something different, and many trips combine two or three."
        image="savanna"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />
      <section className="section-pad">
        <div className="container-page">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <li key={destination.slug}>
                <DestinationCard destination={destination} className="h-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-ivory-deep pt-[clamp(3rem,6vw,5rem)]" aria-labelledby="map-heading">
        <div className="container-page">
          <h2 id="map-heading" className="type-h2 text-forest-950">The safari circuit</h2>
          <p className="mt-3 max-w-xl text-muted">
            Hover or tap a pin to see each park and how far apart they sit.
          </p>
          <div className="mt-10">
            <DestinationMap destinations={destinations} />
          </div>
        </div>
      </section>
    </>
  );
}
