import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PlanYourSafariForm, type EnquiryPrefill } from "@/components/forms/PlanYourSafariForm";
import { PageHero } from "@/components/shared/PageHero";
import { siteConfig, whatsappUrl } from "@/config/site";
import { planSteps } from "@/data/home";
import { getDestination, getSafari } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Plan your safari",
  description:
    "Tell us your destinations, dates, group size and budget, and we will prepare a tailor-made safari itinerary for Kenya, Tanzania or Zanzibar.",
  path: "/plan-your-safari",
  image: "hero",
});

type SearchParams = Promise<{ destination?: string; safari?: string }>;

export default async function PlanYourSafariPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  // Prefill from links such as /plan-your-safari?safari=3-day-masai-mara
  const prefill: EnquiryPrefill = {};
  const safari = params.safari ? getSafari(params.safari) : undefined;
  const destination = params.destination ? getDestination(params.destination) : undefined;

  if (safari) {
    prefill.destinations = safari.destinations;
    prefill.safariType = safari.types[0];
    prefill.days = safari.durationDays;
    prefill.safariSlug = safari.slug;
    prefill.safariTitle = safari.title;
  } else if (destination) {
    prefill.destinations = [destination.slug];
  }

  return (
    <>
      <PageHero
        title="Plan your safari"
        description="Five short steps. Share what you have in mind and we will come back with a written itinerary you can shape."
        image="hero"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Plan your safari" }]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_21rem] lg:gap-16">
          <PlanYourSafariForm prefill={prefill} />

          <aside className="space-y-10 lg:pt-2">
            <div>
              <h2 className="font-display text-2xl text-forest-950">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {planSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-900 text-sm text-ivory">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-forest-950">{step.title}</p>
                      <p className="mt-1 text-sm text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-forest-900/10 pt-8">
              <h2 className="font-display text-2xl text-forest-950">Prefer to talk first?</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={whatsappUrl("Hello, I would like help planning a safari.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-forest-900 hover:text-gold-600"
                  >
                    <MessageCircle className="size-5 text-gold-600" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-3 text-forest-900 hover:text-gold-600"
                  >
                    <Mail className="size-5 text-gold-600" aria-hidden="true" />
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <p className="flex items-start gap-3 border-t border-forest-900/10 pt-8 text-sm text-muted">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              Your details are used only to reply to this enquiry. You are not committing to
              anything by sending it.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
