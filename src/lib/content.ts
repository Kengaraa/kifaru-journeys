import { accommodation } from "@/data/accommodation";
import { destinations } from "@/data/destinations";
import { guides } from "@/data/guides";
import { safariTypes } from "@/data/safari-types";
import { safaris } from "@/data/safaris";
import { testimonials } from "@/data/testimonials";
import type { GuideCategory, SafariTypeSlug } from "@/types";

/**
 * Content access layer.
 *
 * Pages and components read content only through these functions. To move to
 * a CMS (Sanity, Contentful, Strapi, a database), reimplement them to fetch
 * from the CMS. Nothing else in the app needs to change.
 */

export function getDestinations() {
  return destinations;
}

export function getFeaturedDestinations() {
  return destinations.filter((d) => d.featured);
}

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByCountry() {
  return {
    Kenya: destinations.filter((d) => d.country === "Kenya" && d.category !== "Coast and islands"),
    Tanzania: destinations.filter(
      (d) => d.country === "Tanzania" && d.category !== "Coast and islands",
    ),
    Coast: destinations.filter((d) => d.category === "Coast and islands"),
  };
}

export function getSafaris() {
  return safaris;
}

export function getFeaturedSafaris() {
  return safaris.filter((s) => s.featured);
}

export function getSafari(slug: string) {
  return safaris.find((s) => s.slug === slug);
}

export function getSafariTypes() {
  return safariTypes;
}

export interface SafariFilters {
  destination?: string;
  duration?: string;
  type?: string;
  accommodation?: string;
  q?: string;
}

export const accommodationLevels = [
  "Luxury lodge",
  "Tented camp",
  "Mid-range lodge",
  "Budget camp",
] as const;

export function filterSafaris({ destination, duration, type, accommodation, q }: SafariFilters) {
  const query = (q ?? "").trim().toLowerCase();
  return safaris.filter((safari) => {
    if (destination && !safari.destinations.includes(destination)) return false;
    if (type && !safari.types.includes(type as SafariTypeSlug)) return false;
    if (accommodation && safari.accommodationLevel !== accommodation) return false;
    if (duration === "1-3" && safari.durationDays > 3) return false;
    if (duration === "4-6" && (safari.durationDays < 4 || safari.durationDays > 6)) return false;
    if (duration === "7-plus" && safari.durationDays < 7) return false;
    if (query) {
      const places = safari.destinations
        .map((slug) => destinations.find((d) => d.slug === slug)?.name ?? slug)
        .join(" ");
      const haystack = [safari.title, safari.tagline, safari.summary, places, safari.accommodationLevel]
        .join(" ")
        .toLowerCase();
      if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

/** Safaris sharing at least one destination with the given safari, best overlap first. */
export function getRelatedSafaris(slug: string, limit = 3) {
  const current = safaris.find((s) => s.slug === slug);
  if (!current) return [];
  return safaris
    .filter((s) => s.slug !== slug)
    .map((s) => ({ s, score: s.destinations.filter((d) => current.destinations.includes(d)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.s);
}

/** Other destinations, those sharing a country or a safari with this one first. */
export function getRelatedDestinations(slug: string, limit = 3) {
  const current = destinations.find((d) => d.slug === slug);
  if (!current) return [];
  const pairedSlugs = new Set(
    safaris.filter((s) => s.destinations.includes(slug)).flatMap((s) => s.destinations),
  );
  return destinations
    .filter((d) => d.slug !== slug)
    .map((d) => ({
      d,
      score: (pairedSlugs.has(d.slug) ? 2 : 0) + (d.country === current.country ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.d);
}

export function getSafarisForDestination(slug: string) {
  return safaris.filter((s) => s.destinations.includes(slug));
}

export function getAccommodation() {
  return accommodation;
}

export function getAccommodationItem(slug: string) {
  return accommodation.find((a) => a.slug === slug);
}

export function getGuides(category?: GuideCategory) {
  const sorted = [...guides].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return category ? sorted.filter((g) => g.category === category) : sorted;
}

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function getGuideCategories(): GuideCategory[] {
  return Array.from(new Set(guides.map((g) => g.category)));
}

export function getTestimonials() {
  return testimonials;
}
