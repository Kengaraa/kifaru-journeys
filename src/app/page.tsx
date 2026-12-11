import { DestinationsSection } from "@/components/home/DestinationsSection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { FeaturedSafaris } from "@/components/home/FeaturedSafaris";
import { GuidesSection } from "@/components/home/GuidesSection";
import { Hero } from "@/components/home/Hero";
import { MigrationFeature } from "@/components/home/MigrationFeature";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ParksSection } from "@/components/home/ParksSection";
import { PlanCta } from "@/components/home/PlanCta";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { JsonLd } from "@/components/shared/JsonLd";
import { absoluteUrl, siteConfig } from "@/config/site";
import {
  getDestinations,
  getSafariTypes,
  getTestimonials,
} from "@/lib/content";

export default function HomePage() {
  const destinationOptions = getDestinations().map((d) => ({ value: d.slug, label: d.name }));
  const styleOptions = getSafariTypes().map((t) => ({ value: t.slug, label: t.label }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          description: siteConfig.description,
          areaServed: ["Kenya", "Tanzania", "Zanzibar"],
        }}
      />
      <Hero destinationOptions={destinationOptions} styleOptions={styleOptions} />
      <DestinationsSection />
      <FeaturedSafaris />
      <WhyUs />
      <ParksSection />
      <MigrationFeature />
      <ExperiencesSection />
      <PlanCta />
      <GuidesSection />
      <Testimonials items={getTestimonials()} />
      <NewsletterSection />
    </>
  );
}
