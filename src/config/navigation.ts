export interface NavLink {
  label: string;
  href: string;
}

/** Top-level links. "Destinations" and "Travel Guides" also open menus. */
export const primaryNav: (NavLink & { menu?: "destinations" | "guides" })[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations", menu: "destinations" },
  { label: "Safaris", href: "/safaris" },
  { label: "Travel Guides", href: "/guides", menu: "guides" },
  { label: "Accommodation", href: "/accommodation" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const ctaLink: NavLink = { label: "Plan Your Safari", href: "/plan-your-safari" };

export const companyLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
  { label: "Plan Your Safari", href: "/plan-your-safari" },
  { label: "Accommodation", href: "/accommodation" },
];
