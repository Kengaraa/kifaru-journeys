import { destinations } from "@/data/destinations";
import { safariTypes } from "@/data/safari-types";
import type { AccommodationCategory } from "@/types";

export interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
}

export const NOT_SURE = "not-sure";

export const destinationOptions: ChoiceOption[] = [
  ...destinations.map((d) => ({
    value: d.slug,
    label: d.name,
    description: d.country,
  })),
  { value: NOT_SURE, label: "Not sure yet", description: "Advise me" },
];

export const safariStyleOptions: ChoiceOption[] = [
  ...safariTypes.map((t) => ({ value: t.slug, label: t.label, description: t.description })),
  { value: NOT_SURE, label: "Not sure yet", description: "Recommend what suits us" },
];

export const accommodationOptions: ChoiceOption[] = [
  {
    value: "Luxury lodge" satisfies AccommodationCategory,
    label: "Luxury lodge",
    description: "High-end lodges with private touches",
  },
  {
    value: "Tented camp" satisfies AccommodationCategory,
    label: "Tented camp",
    description: "Canvas tents with real beds, close to the bush",
  },
  {
    value: "Mid-range lodge" satisfies AccommodationCategory,
    label: "Mid-range lodge",
    description: "Comfortable rooms and good locations",
  },
  {
    value: "Budget camp" satisfies AccommodationCategory,
    label: "Budget camp",
    description: "Simple, clean and well located",
  },
  { value: NOT_SURE, label: "Not sure yet", description: "Suggest a mix" },
];

/** Per person, excluding international flights. */
export const budgetOptions: ChoiceOption[] = [
  { value: "under-1500", label: "Under $1,500" },
  { value: "1500-3000", label: "$1,500 to $3,000" },
  { value: "3000-5000", label: "$3,000 to $5,000" },
  { value: "5000-8000", label: "$5,000 to $8,000" },
  { value: "over-8000", label: "Over $8,000" },
  { value: NOT_SURE, label: "Not sure yet" },
];

export const contactTopics: ChoiceOption[] = [
  { value: "general", label: "General question" },
  { value: "plan", label: "Help planning a safari" },
  { value: "booking", label: "An existing enquiry or booking" },
  { value: "partnership", label: "Partnerships and media" },
];

export function labelFor(options: ChoiceOption[], value: string) {
  return options.find((o) => o.value === value)?.label ?? value;
}
