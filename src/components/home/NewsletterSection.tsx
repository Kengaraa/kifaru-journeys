import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function NewsletterSection() {
  return (
    <section className="section-pad bg-ivory-deep">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="type-h2 text-forest-950">Safari planning notes by email</h2>
          <p className="type-lead mt-5 max-w-lg text-muted">
            Seasonal wildlife updates, new itineraries and practical travel advice. Unsubscribe
            whenever you like.
          </p>
        </div>
        <div>
          <NewsletterForm source="homepage" />
        </div>
      </div>
    </section>
  );
}
