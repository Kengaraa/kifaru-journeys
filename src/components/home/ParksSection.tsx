import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDestination } from "@/lib/content";
import { ParksExplorer, type ParkSummary } from "./ParksExplorer";

const parkSlugs = ["masai-mara", "serengeti", "amboseli", "ngorongoro", "tarangire", "tsavo"];

export function ParksSection() {
  const parks: ParkSummary[] = parkSlugs.flatMap((slug) => {
    const d = getDestination(slug);
    if (!d) return [];
    return [
      {
        slug: d.slug,
        name: d.name,
        country: d.country,
        tagline: d.tagline,
        bestTime: d.bestTime,
        highlights: d.highlights.slice(0, 3),
        wildlife: d.wildlife,
        image: d.image,
      },
    ];
  });

  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeading
          title="Parks and what they are known for"
          description="Each park has its own landscape, seasons and strengths. Compare them side by side before choosing a route."
        />
        <div className="mt-14">
          <ParksExplorer parks={parks} />
        </div>
      </div>
    </section>
  );
}
