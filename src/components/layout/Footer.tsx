import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyLinks } from "@/config/navigation";
import { GithubIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { developerLinks, siteConfig, whatsappUrl } from "@/config/site";
import { getDestinations, getGuides, getSafariTypes } from "@/lib/content";
import { Logo } from "./Logo";

const columnTitle = "mb-5 font-display text-lg text-ivory";
const columnLink =
  "block py-1.5 text-[0.9375rem] text-ivory/70 transition-colors duration-200 hover:text-gold-400";

export function Footer() {
  const destinations = getDestinations();
  const safariTypes = getSafariTypes();
  const guides = getGuides().slice(0, 4);
  const socials = siteConfig.social.filter((s) => s.href);
  const dev = siteConfig.developer;
  const devLinks = developerLinks();
  const devIcons = [
    { label: `Email ${dev.name}`, href: devLinks.email, icon: Mail, external: false },
    { label: `Message ${dev.name} on WhatsApp`, href: devLinks.whatsapp, icon: WhatsAppIcon, external: true },
    { label: `${dev.name} on GitHub`, href: devLinks.github, icon: GithubIcon, external: true },
  ];
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

  return (
    <footer className="bg-forest-950 text-ivory">
      <div className="container-page pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ivory/70">
              Tailor-made safaris across Kenya, Tanzania and Zanzibar, planned around the wildlife
              and the way you like to travel.
            </p>

            <address className="mt-8 space-y-3 not-italic">
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-[0.9375rem] text-ivory/85 hover:text-gold-400">
                <Mail className="size-4 shrink-0 text-gold-400" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a href={phoneHref} className="flex items-center gap-3 text-[0.9375rem] text-ivory/85 hover:text-gold-400">
                <Phone className="size-4 shrink-0 text-gold-400" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[0.9375rem] text-ivory/85 hover:text-gold-400"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-gold-400" />
                Message us on WhatsApp
              </a>
              <p className="flex items-center gap-3 text-[0.9375rem] text-ivory/85">
                <MapPin className="size-4 shrink-0 text-gold-400" aria-hidden="true" />
                {siteConfig.contact.location}
              </p>
            </address>

            {socials.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ivory/70 underline-offset-4 hover:text-gold-400 hover:underline"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            <nav aria-label="Destinations">
              <h2 className={columnTitle}>Destinations</h2>
              <ul>
                {destinations.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} className={columnLink}>
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Safaris">
              <h2 className={columnTitle}>Safaris</h2>
              <ul>
                {safariTypes.map((type) => (
                  <li key={type.slug}>
                    <Link href={`/safaris?type=${type.slug}`} className={columnLink}>
                      {type.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Travel guides">
              <h2 className={columnTitle}>Travel guides</h2>
              <ul>
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={`/guides/${guide.slug}`} className={columnLink}>
                      {guide.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/guides" className={columnLink}>
                    All guides
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className={columnTitle}>Company</h2>
              <ul>
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={columnLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/10 pt-8 text-sm text-ivory/55 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <p>Photography courtesy of Unsplash contributors.</p>
          </div>

          <div className="flex items-center gap-4 md:flex-row-reverse">
            <ul className="flex items-center gap-2" aria-label={`Contact ${dev.name}`}>
              {devIcons.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex size-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors duration-300 hover:border-gold-400 hover:bg-gold-400/10 hover:text-gold-400"
                  >
                    <item.icon className="size-[1.125rem]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-display text-[0.9375rem] italic text-ivory/70">{dev.credit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
