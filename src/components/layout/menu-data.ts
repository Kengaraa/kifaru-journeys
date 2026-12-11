import type { ImageKey } from "@/data/images";

/** Serializable data handed from the server Navbar to its client components. */
export interface MenuData {
  destinationGroups: {
    title: string;
    items: { slug: string; name: string; tagline: string }[];
  }[];
  featuredDestination: {
    slug: string;
    name: string;
    country: string;
    tagline: string;
    image: ImageKey;
  };
  guideCategories: { label: string; href: string }[];
  latestGuides: { slug: string; title: string; readingMinutes: number }[];
}
