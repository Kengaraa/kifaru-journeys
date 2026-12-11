import { MessageCircle } from "lucide-react";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { whatsappUrl } from "@/config/site";
import { planSteps } from "@/data/home";

export function PlanCta() {
  return (
    <section className="section-pad bg-sand-light">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="type-h2 text-forest-950">Start planning your safari</h2>
          <p className="type-lead mt-6 max-w-lg text-earth-700">
            Tell us roughly when, where and with whom. We will come back with a written itinerary
            you can adjust until it feels right.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/plan-your-safari" size="lg" variant="dark">
              Plan Your Safari
            </Button>
            <ButtonAnchor
              href={whatsappUrl("Hello, I would like help planning a safari.")}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline-dark"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </ButtonAnchor>
          </div>
        </div>

        <ol className="relative space-y-10">
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[1.375rem] top-3 w-px bg-forest-900/20"
          />
          {planSteps.map((step, index) => (
            <li key={step.title} className="relative flex gap-6">
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-lg text-ivory">
                {index + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="type-h3 text-forest-950">{step.title}</h3>
                <p className="mt-2 text-earth-700">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
