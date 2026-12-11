import {
  Binoculars,
  Bird,
  Camera,
  Compass,
  Footprints,
  Landmark,
  Leaf,
  MapPin,
  Sunrise,
  Waves,
  type LucideIcon,
} from "lucide-react";

export interface ValueProp {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface Experience {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const valueProps: ValueProp[] = [
  {
    icon: Compass,
    title: "Itineraries built around you",
    text: "Your dates, budget and the animals you most want to see decide the route, not a fixed template.",
  },
  {
    icon: MapPin,
    title: "Planned with local knowledge",
    text: "Routes follow real seasons, road conditions and park rules, so time is spent watching wildlife rather than waiting in transit.",
  },
  {
    icon: Sunrise,
    title: "A pace that suits the bush",
    text: "Early starts, long middays and sundowners, with enough nights in each place to settle in.",
  },
  {
    icon: Leaf,
    title: "Responsible by design",
    text: "We aim to work with camps and guides that hire locally, respect park guidelines and keep wildlife viewing low-impact.",
  },
];

export const experiences: Experience[] = [
  {
    icon: Binoculars,
    title: "Game drives",
    text: "Dawn and late-afternoon drives in open or pop-top vehicles, led by experienced driver-guides.",
  },
  {
    icon: Footprints,
    title: "Walking safaris",
    text: "Guided bush walks in selected conservancies, focused on tracks, plants and the smaller details.",
  },
  {
    icon: Camera,
    title: "Photography",
    text: "Slower itineraries and flexible timing for photographers who want time at each sighting.",
  },
  {
    icon: Bird,
    title: "Birdwatching",
    text: "East Africa holds a vast bird list, from lakeside flamingos to raptors on the plains.",
  },
  {
    icon: Landmark,
    title: "Cultural visits",
    text: "Visits to local communities and historic sites, arranged with respect and fair arrangements.",
  },
  {
    icon: Waves,
    title: "Coast and islands",
    text: "Finish with white-sand beaches, snorkelling and Stone Town on the Zanzibar archipelago.",
  },
];

export const wildlifeList = [
  "Lion",
  "Leopard",
  "Cheetah",
  "Elephant",
  "Buffalo",
  "Black rhino",
  "Giraffe",
  "Zebra",
  "Wildebeest",
  "Hippo",
  "Crocodile",
  "Flamingo",
];

export const planSteps = [
  {
    title: "Tell us what you have in mind",
    text: "Share your dates, group size, interests and rough budget. Short is fine; we ask follow-up questions.",
  },
  {
    title: "Receive a written itinerary",
    text: "We build a day-by-day plan with accommodation options and a clear list of what is and is not included.",
  },
  {
    title: "Refine, confirm and travel",
    text: "Adjust anything you like. Once you are happy, we confirm the details and prepare you for departure.",
  },
];

export const migrationFacts = [
  {
    label: "Calving season",
    text: "Roughly January to March on the southern Serengeti plains, around Ndutu.",
  },
  {
    label: "River crossings",
    text: "Usually July to October in the northern Serengeti and the Masai Mara.",
  },
];
