import { ArticleCard } from "@/components/cards/ArticleCard";
import { FilterPills } from "@/components/shared/FilterPills";
import { PageHero } from "@/components/shared/PageHero";
import { getGuideCategories, getGuides } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import type { GuideCategory } from "@/types";

export const metadata = buildMetadata({
  title: "Safari travel guides",
  description:
    "Practical safari planning advice: when to go, what to pack, what a safari costs, visa basics and how to see the Great Migration.",
  path: "/guides",
  image: "giraffe",
});

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const categories = getGuideCategories();
  const active = categories.find((c) => c === category) as GuideCategory | undefined;
  const guides = getGuides(active);

  return (
    <>
      <PageHero
        title="Travel guides"
        description="Planning advice written for first-time and returning safari travellers."
        image="giraffe"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Travel guides" }]}
      />
      <section className="section-pad">
        <div className="container-page">
          <FilterPills
            label="Filter guides by topic"
            items={[
              { label: "All topics", href: "/guides", active: !active },
              ...categories.map((c) => ({
                label: c,
                href: `/guides?category=${encodeURIComponent(c)}`,
                active: c === active,
              })),
            ]}
          />

          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <ArticleCard guide={guide} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
