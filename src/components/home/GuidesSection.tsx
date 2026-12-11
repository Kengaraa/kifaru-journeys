import { ArticleCard } from "@/components/cards/ArticleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { getGuides } from "@/lib/content";

export function GuidesSection() {
  const [lead, ...rest] = getGuides().slice(0, 4);

  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeading
          title="Travel inspiration and guides"
          description="Practical advice for choosing when to go, what to pack and how to get the most from each park."
          action={<TextLink href="/guides">All travel guides</TextLink>}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ArticleCard guide={lead} variant="feature" />
          </div>
          <div className="flex flex-col divide-y divide-forest-900/10 lg:col-span-5">
            {rest.map((guide) => (
              <ArticleCard key={guide.slug} guide={guide} variant="compact" className="py-7 first:pt-0 last:pb-0" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
