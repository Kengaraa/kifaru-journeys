import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SafariImage } from "@/components/ui/SafariImage";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-forest-950 text-ivory">
      <div className="absolute inset-0 -z-10">
        <SafariImage imageKey="savanna" alt="" sizes="100vw" width={1800} />
        <div className="absolute inset-0 bg-forest-950/75" />
      </div>
      <div className="container-page py-32">
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-[350] leading-[1.02] tracking-[-0.025em]">
          This trail has gone cold
        </h1>
        <p className="type-lead mt-6 max-w-xl text-ivory/80">
          The page you are looking for has moved or does not exist. Head back to a route we know well.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/safaris" size="lg" variant="outline-light">
            Browse safaris
          </Button>
          <Button href="/destinations" size="lg" variant="outline-light">
            See destinations
          </Button>
        </div>
      </div>
    </section>
  );
}
