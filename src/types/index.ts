import type { ImageKey } from "@/data/images";

export type Country = "Kenya" | "Tanzania";

export type DestinationCategory =
  | "Great plains"
  | "Elephant country"
  | "Crater and lakes"
  | "Coast and islands";

export interface Destination {
  slug: string;
  name: string;
  country: Country;
  /** Human-readable location, e.g. "Narok County, south-west Kenya". */
  location: string;
  category: DestinationCategory;
  tagline: string;
  summary: string;
  /** Long-form description, one string per paragraph. */
  description: string[];
  bestTime: string;
  bestTimeNote: string;
  highlights: string[];
  wildlife: string[];
  image: ImageKey;
  gallery: ImageKey[];
  featured?: boolean;
}

export type SafariTypeSlug =
  | "private"
  | "group"
  | "luxury"
  | "budget"
  | "family"
  | "photography";

export interface SafariType {
  slug: SafariTypeSlug;
  label: string;
  description: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  location: string;
  overnight?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Safari {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  overview: string[];
  durationDays: number;
  destinations: string[];
  types: SafariTypeSlug[];
  accommodationLevel: AccommodationCategory;
  /** Leave undefined until a verified price exists; the UI shows "Price on request". */
  priceFrom?: number;
  currency: "USD";
  priceNote?: string;
  bestTime: string;
  image: ImageKey;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  faqs: FaqItem[];
  featured?: boolean;
}

export type AccommodationCategory =
  | "Luxury lodge"
  | "Tented camp"
  | "Mid-range lodge"
  | "Budget camp";

export interface Accommodation {
  slug: string;
  name: string;
  category: AccommodationCategory;
  destination: string;
  locationNote: string;
  summary: string;
  description: string[];
  amenities: string[];
  image: ImageKey;
  /** True while the listing is illustrative. Remove once replaced with a real property. */
  isSample: boolean;
}

export type GuideCategory =
  | "Planning"
  | "Packing"
  | "Costs"
  | "Wildlife"
  | "Travel tips";

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: GuideCategory;
  readingMinutes: number;
  publishedAt: string;
  image: ImageKey;
  sections: GuideSection[];
  relatedDestinations: string[];
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  trip: string;
  /** True while the review is illustrative. */
  isSample: boolean;
}
