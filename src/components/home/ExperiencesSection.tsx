import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences, wildlifeList } from "@/data/home";

export function ExperiencesSection() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            title="Ways to experience the bush"
            description="Game drives are the heart of a safari, and the right extras change how a trip feels."
          />

          <div className="mt-12">
            <h3 className="font-display text-xl text-forest-950">Wildlife you may encounter</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {wildlifeList.map((animal) => (
                <li
                  key={animal}
                  className="rounded-full border border-forest-900/15 px-3.5 py-1.5 text-sm text-forest-900"
                >
                  {animal}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Sightings depend on the park, the season and a good amount of luck.
            </p>
          </div>
        </div>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:pl-10">
          {experiences.map((experience) => (
            <li key={experience.title} className="border-t border-forest-900/15 pt-6">
              <experience.icon
                className="size-7 text-gold-600"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3 className="type-h3 mt-5 text-forest-950">{experience.title}</h3>
              <p className="mt-3 text-muted">{experience.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
