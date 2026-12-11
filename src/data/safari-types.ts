import type { SafariType } from "@/types";

export const safariTypes: SafariType[] = [
  {
    slug: "private",
    label: "Private safaris",
    description: "Your own vehicle and guide, with the route and pace set by you.",
  },
  {
    slug: "group",
    label: "Group safaris",
    description: "Shared departures with a small group, a sociable way to travel.",
  },
  {
    slug: "luxury",
    label: "Luxury safaris",
    description: "High-end lodges and camps with private touches and exceptional locations.",
  },
  {
    slug: "budget",
    label: "Budget safaris",
    description: "Well-planned routes using simple, comfortable camps and lodges.",
  },
  {
    slug: "family",
    label: "Family safaris",
    description: "Itineraries with shorter drives and activities that suit children.",
  },
  {
    slug: "photography",
    label: "Photography safaris",
    description: "Extra time at sightings, early starts and vehicles set up for photographers.",
  },
];

export function getSafariType(slug: string) {
  return safariTypes.find((type) => type.slug === slug);
}
