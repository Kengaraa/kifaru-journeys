import type { Testimonial } from "@/types";

/**
 * Illustrative reviews. The homepage shows a visible note while any review is
 * flagged `isSample: true`. Replace these with real, permissioned guest reviews
 * and set isSample to false.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Our guide knew exactly when to leave camp to find the cats, and the pace of the days left time to simply sit and watch.",
    name: "Sample guest",
    trip: "Masai Mara, 3 days",
    isSample: true,
  },
  {
    quote:
      "The itinerary was written out clearly, with every transfer and overnight stay explained. We always knew what was coming next.",
    name: "Sample guest",
    trip: "Kenya, 5 days",
    isSample: true,
  },
  {
    quote:
      "Ending the trip with a few quiet days on the coast was the right call after so many early mornings.",
    name: "Sample guest",
    trip: "Tanzania and Zanzibar",
    isSample: true,
  },
];
