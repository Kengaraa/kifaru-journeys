import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { FaqExplorer } from "@/components/shared/FaqExplorer";
import { PageHero } from "@/components/shared/PageHero";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { whatsappUrl } from "@/config/site";
import { allFaqs, faqCategories } from "@/data/faqs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Frequently asked questions",
  description:
    "Answers about planning a safari, bookings and payments, accommodation, travel requirements, wildlife experiences and practical travel information for East Africa.",
  path: "/faqs",
  image: "elephant",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <PageHero
        title="Frequently asked questions"
        description="Quick answers about planning, booking and travelling to Kenya, Tanzania and Zanzibar."
        image="elephant"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <section className="section-pad">
        <div className="container-page">
          <FaqExplorer categories={faqCategories} />
        </div>
      </section>

      <section className="bg-forest-900 py-[clamp(3.5rem,7vw,6rem)] text-ivory">
        <div className="container-page flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="type-h2">Still have a question?</h2>
            <p className="type-lead mt-4 text-ivory/75">
              Ask us directly and we will help you choose the right season, route and style.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Contact us
            </Button>
            <ButtonAnchor
              href={whatsappUrl("Hello, I have a question about a safari.")}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline-light"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp
            </ButtonAnchor>
          </div>
        </div>
      </section>
    </>
  );
}
