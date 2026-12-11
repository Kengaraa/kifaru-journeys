/**
 * Central site configuration.
 *
 * Brand name, contact details and URLs live here so the whole site can be
 * re-branded from one file. Contact values can be overridden with environment
 * variables (see .env.example).
 */
export const siteConfig = {
  name: "Kifaru Journeys",
  shortName: "Kifaru",
  tagline: "Safaris across East Africa",
  description:
    "Tailor-made safaris across Kenya, Tanzania and Zanzibar. Plan game drives in the Masai Mara, Serengeti and Amboseli with itineraries built around the wildlife and the way you like to travel.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_GB",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "johnkengara07@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+254 743 986 398",
    /** Digits only, international format, no plus sign. */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254743986398",
    /** Free text shown in the footer and contact page, e.g. "Nairobi, Kenya". */
    location: process.env.NEXT_PUBLIC_LOCATION ?? "East Africa",
    /**
     * Place name or address for the contact page map, e.g. "Westlands, Nairobi, Kenya".
     * Leave empty to hide the map until you have a real office address.
     */
    mapQuery: process.env.NEXT_PUBLIC_MAP_QUERY ?? "",
  },
  /**
   * Developer credit shown in the global footer. Change any value here and the
   * footer, links and icons update everywhere.
   */
  developer: {
    name: "John Kengara",
    credit: "Designed & Developed by John Kengara",
    email: "johnkengara07@gmail.com",
    /** Digits only, international format, no plus sign. */
    whatsapp: "254743986398",
    github: "https://github.com/Kengaraa",
  },
  /** Add full URLs here to show social links in the footer. Empty entries are hidden. */
  social: [
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "YouTube", href: "" },
  ],
} as const;

export function whatsappUrl(message = "Hello, I would like to plan a safari.") {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function developerLinks() {
  const d = siteConfig.developer;
  return {
    email: `mailto:${d.email}`,
    whatsapp: `https://wa.me/${d.whatsapp}`,
    github: d.github,
  };
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
