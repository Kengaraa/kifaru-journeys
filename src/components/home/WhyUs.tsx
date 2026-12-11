import { Button } from "@/components/ui/Button";
import { valueProps } from "@/data/home";

export function WhyUs() {
  return (
    <section className="section-pad bg-forest-900 text-ivory">
      <div className="container-page grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="type-h2">Why travel with us</h2>
          <p className="type-lead mt-6 max-w-md text-ivory/75">
            A good safari is mostly good planning: the right season, the right camps and a pace
            that leaves room for the unexpected.
          </p>
          <Button href="/about" variant="outline-light" className="mt-9">
            About our approach
          </Button>
        </div>

        <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
          {valueProps.map((item) => (
            <li key={item.title} className="grid gap-5 py-9 sm:grid-cols-[3.5rem_1fr] sm:gap-8">
              <span className="flex size-12 items-center justify-center rounded-full border border-gold-400/50 text-gold-400">
                <item.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3 className="type-h3">{item.title}</h3>
                <p className="mt-3 max-w-lg text-ivory/75">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
