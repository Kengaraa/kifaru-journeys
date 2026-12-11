import { DestinationCard } from "@/components/cards/DestinationCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { getDestination } from "@/lib/content";
import type { Destination } from "@/types";

const order = ["masai-mara", "serengeti", "amboseli", "ngorongoro", "zanzibar"];
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

export function DestinationsSection() {
  const featured = order
    .map((slug) => getDestination(slug))
    .filter((d): d is Destination => Boolean(d));

  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeading
          title="Where will you go?"
          description="From the open plains of the Mara to the rim of Ngorongoro Crater and the beaches of Zanzibar, start with the places that shape the trip."
          action={<TextLink href="/destinations">All destinations</TextLink>}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {featured.map((destination, index) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              size={index < 2 ? "feature" : "default"}
              className={spans[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
