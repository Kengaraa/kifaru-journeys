import { AccommodationCard } from "@/components/cards/AccommodationCard";
import { FilterPills } from "@/components/shared/FilterPills";
import { PageHero } from "@/components/shared/PageHero";
import { getAccommodation } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import type { AccommodationCategory } from "@/types";

export const metadata = buildMetadata({
  title: "Safari lodges and tented camps",
  description:
    "Luxury lodges, tented camps, mid-range lodges and budget camps in the Masai Mara, Serengeti, Ngorongoro, Tsavo and Zanzibar.",
  path: "/accommodation",
  image: "tent",
});

const categories: AccommodationCategory[] = [
  "Luxury lodge",
  "Tented camp",
  "Mid-range lodge",
  "Budget camp",
];

export default async function AccommodationPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = categories.find((c) => c === category);
  const items = getAccommodation().filter((a) => !active || a.category === active);

  return (
    <>
      <PageHero
        title="Where you will stay"
        description="From canvas tents on the plains to rim-top lodges and beachfront villas. Listings below are illustrative until your partner properties are confirmed."
        image="tent"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Accommodation" }]}
      />
      <section className="section-pad">
        <div className="container-page">
          <FilterPills
            label="Filter accommodation by type"
            items={[
              { label: "All types", href: "/accommodation", active: !active },
              ...categories.map((c) => ({
                label: c,
                href: `/accommodation?category=${encodeURIComponent(c)}`,
                active: c === active,
              })),
            ]}
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.slug}>
                <AccommodationCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
