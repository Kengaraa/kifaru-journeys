import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SafariImage } from "@/components/ui/SafariImage";
import { TextLink } from "@/components/ui/TextLink";
import { migrationFacts } from "@/data/home";

export function MigrationFeature() {
  return (
    <section className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-forest-950 text-ivory">
      <div className="absolute inset-0 -z-10">
        <SafariImage imageKey="zebra" alt="" sizes="100vw" width={2200} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-forest-950/10" />
      </div>

      <div className="container-page section-pad">
        <div className="max-w-xl">
          <h2 className="type-h2">Follow the Great Migration</h2>
          <p className="type-lead mt-6 text-ivory/85">
            Over a million wildebeest, along with zebra and gazelle, travel a loop through the
            Serengeti and Masai Mara each year. Where you stay depends on the month.
          </p>

          <dl className="mt-9 space-y-5">
            {migrationFacts.map((fact) => (
              <div key={fact.label} className="flex gap-4">
                <Calendar className="mt-1 size-5 shrink-0 text-gold-400" aria-hidden="true" />
                <div>
                  <dt className="font-display text-xl">{fact.label}</dt>
                  <dd className="mt-1 text-ivory/80">{fact.text}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Button href="/plan-your-safari" size="lg">
              Plan a migration safari
            </Button>
            <TextLink href="/guides/great-migration-explained" tone="light">
              Read the migration guide
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
