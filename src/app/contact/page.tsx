import { Mail, MapPin, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact us",
  description:
    "Get in touch to plan a safari in Kenya, Tanzania or Zanzibar. Send a message, email us, call us or chat on WhatsApp.",
  path: "/contact",
  image: "vehicle",
});

interface Method {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  value: string;
  note: string;
  href?: string;
  external?: boolean;
}

export default function ContactPage() {
  const { email, phone, location, mapQuery } = siteConfig.contact;

  const methods: Method[] = [
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      value: `+${siteConfig.contact.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")}`,
      note: "Opens WhatsApp with a message ready to send.",
      href: whatsappUrl("Hello, I would like to ask about a safari."),
      external: true,
    },
    {
      icon: Mail,
      title: "Email",
      value: email,
      note: "Best for itineraries and longer questions.",
      href: `mailto:${email}`,
    },
    {
      icon: Phone,
      title: "Telephone",
      value: phone,
      note: "Tap to call from your phone.",
      href: `tel:${phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      title: "Location",
      value: location,
      note: "We plan trips across Kenya, Tanzania and Zanzibar.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${siteConfig.name}`,
          url: absoluteUrl("/contact"),
        }}
      />
      <PageHero
        title="Contact us"
        description="Questions about a route, a season or a booking? Reach us the way that suits you."
        image="vehicle"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <ContactForm />

          <div>
            <h2 className="type-h3 text-forest-950">Other ways to reach us</h2>
            <ul className="mt-8 divide-y divide-forest-900/10 border-y border-forest-900/10">
              {methods.map((method) => {
                const content = (
                  <>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory">
                      <method.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{method.title}</span>
                      <span className="block break-all font-display text-xl text-forest-950">
                        {method.value}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{method.note}</span>
                    </span>
                  </>
                );
                return (
                  <li key={method.title}>
                    {method.href ? (
                      <a
                        href={method.href}
                        {...(method.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="flex items-start gap-5 py-6 transition-colors hover:bg-forest-900/[0.03]"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-5 py-6">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 rounded-card bg-forest-900 p-7 text-ivory">
              <h3 className="font-display text-2xl">Ready to plan a trip?</h3>
              <p className="mt-2 text-ivory/75">
                The planning form takes a few minutes and gives us everything we need to start.
              </p>
              <Button href="/plan-your-safari" className="mt-6">
                Plan Your Safari
              </Button>
            </div>
          </div>
        </div>
      </section>

      {mapQuery ? (
        <section className="pb-[clamp(4.5rem,9vw,8rem)]" aria-label="Map">
          <div className="container-page">
            <div className="overflow-hidden rounded-card border border-forest-900/10">
              <iframe
                title={`Map showing ${mapQuery}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full sm:aspect-[16/7]"
              />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
