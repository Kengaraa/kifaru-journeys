import { Check } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { SafariImage } from "@/components/ui/SafariImage";
import { absoluteUrl, siteConfig } from "@/config/site";
import {
  mission,
  nameNote,
  reasons,
  responsibleAims,
  storyParagraphs,
  teamIsPlaceholder,
  teamRoles,
  values,
} from "@/data/about";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About us",
  description:
    "How we plan tailor-made safaris across Kenya, Tanzania and Zanzibar: our story, mission, values and approach to responsible tourism.",
  path: "/about",
  image: "lionPride",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${siteConfig.name}`,
          url: absoluteUrl("/about"),
          mainEntity: { "@type": "TravelAgency", name: siteConfig.name },
        }}
      />

      <PageHero
        title={`About ${siteConfig.name}`}
        description="Safaris planned around time in the bush, a sensible pace and plain, honest advice."
        image="lionPride"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
      />

      {/* Brand story */}
      <section className="section-pad">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-forest-900">
              <SafariImage
                imageKey="giraffe"
                alt="Giraffes among acacia trees in East Africa"
                sizes="(min-width: 1024px) 40vw, 100vw"
                width={1400}
              />
            </div>
          </figure>

          <div>
            <h2 className="type-h2 text-forest-950">Our story</h2>
            <p className="type-lead mt-8 text-forest-900">{storyParagraphs[0]}</p>
            <p className="mt-6 text-[1.0625rem] leading-[1.75] text-muted">{storyParagraphs[1]}</p>
            <p className="mt-8 border-l-2 border-gold-500 pl-5 font-display text-xl leading-snug text-forest-900">
              {nameNote}
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-forest-800 py-[clamp(4.5rem,10vw,9rem)] text-ivory">
        <div className="container-page">
          <h2 className="text-lg text-gold-400">Our mission</h2>
          <p className="mt-6 max-w-5xl font-display text-[clamp(1.9rem,4.6vw,3.9rem)] font-light leading-[1.12] tracking-[-0.02em]">
            {mission}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-page">
          <h2 className="type-h2 max-w-2xl text-forest-950">What we stand for</h2>
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="border-t border-forest-900/20 pt-6">
                <value.icon className="size-7 text-gold-600" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="type-h3 mt-5 text-forest-950">{value.title}</h3>
                <p className="mt-3 text-muted">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photography */}
      <section aria-label="Photography" className="pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="container-page grid gap-4 sm:grid-cols-3 sm:items-end">
          {(
            [
              { key: "elephant", aspect: "aspect-[4/5]" },
              { key: "vehicle", aspect: "aspect-[4/3] sm:aspect-[4/5] sm:-mb-8" },
              { key: "zebra", aspect: "aspect-[4/5]" },
            ] as const
          ).map((item) => (
            <div
              key={item.key}
              className={`relative overflow-hidden rounded-card bg-forest-900 ${item.aspect}`}
            >
              <SafariImage imageKey={item.key} alt="" sizes="(min-width: 640px) 33vw, 100vw" width={1200} />
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-pad bg-ivory-deep">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div>
            <h2 className="type-h2 text-forest-950">Why choose us</h2>
            <p className="type-lead mt-6 max-w-md text-muted">
              Planning a safari should feel clear and unhurried. This is how we try to make that
              true.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/safaris" variant="dark">
                Browse safaris
              </Button>
              <Button href="/destinations" variant="outline-dark">
                See destinations
              </Button>
            </div>
          </div>

          <ul className="divide-y divide-forest-900/10 border-y border-forest-900/10">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-5 py-7">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl text-forest-950">{reason.title}</h3>
                  <p className="mt-1.5 text-muted">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsible tourism */}
      <section className="section-pad bg-forest-900 text-ivory">
        <div className="container-page grid gap-14 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <div className="relative aspect-[4/3] self-start overflow-hidden rounded-card bg-forest-800 lg:aspect-[4/5]">
            <SafariImage
              imageKey="elephantHerd"
              alt="A herd of elephants moving across the plains"
              sizes="(min-width: 1024px) 40vw, 100vw"
              width={1400}
            />
          </div>

          <div>
            <h2 className="type-h2">Travelling responsibly</h2>
            <p className="type-lead mt-6 max-w-xl text-ivory/75">
              Wildlife tourism only works if it benefits the animals and the people who live
              alongside them. These are the principles we plan around.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {responsibleAims.map((aim) => (
                <li key={aim.title}>
                  <aim.icon className="size-6 text-gold-400" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl">{aim.title}</h3>
                  <p className="mt-2 text-ivory/70">{aim.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad">
        <div className="container-page">
          <h2 className="type-h2 max-w-2xl text-forest-950">The people behind your trip</h2>
          <p className="type-lead mt-6 max-w-xl text-muted">
            A safari depends on a small team working well together, from the first message to the
            last transfer.
          </p>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamRoles.map((role) => (
              <li
                key={role.title}
                className="rounded-card border border-forest-900/10 bg-paper p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-forest-900 text-ivory">
                  <role.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="type-h3 mt-6 text-forest-950">{role.title}</h3>
                <p className="mt-3 text-muted">{role.text}</p>
              </li>
            ))}
          </ul>

          {teamIsPlaceholder ? (
            <p className="mt-8 text-sm text-muted">
              Role descriptions shown until team names and photographs are added.
            </p>
          ) : null}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-pad bg-sand-light">
        <div className="container-page flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="type-h2 text-forest-950">Let us plan your safari</h2>
            <p className="type-lead mt-5 text-earth-700">
              Tell us what you have in mind and we will reply with a written itinerary.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/plan-your-safari" size="lg" variant="dark">
              Plan Your Safari
            </Button>
            <Button href="/contact" size="lg" variant="outline-dark">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
