import {
  ClipboardList,
  Droplets,
  Eye,
  Handshake,
  HeartHandshake,
  Leaf,
  MapPinned,
  Route,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * About page content. This copy describes approach and intent only: it makes
 * no claims about company history, awards or certifications. Add those here
 * once you have verified details.
 */

export interface AboutItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const storyParagraphs = [
  "A good safari is built from small decisions: which season, which park, which camp, and how many nights to spend in each place. We make those decisions with you, explain our reasoning and write everything down, so there are no surprises when you arrive.",
  "We plan tailor-made trips across Kenya, Tanzania and Zanzibar for travellers who want more than a checklist of animals: time to watch, a pace that suits the group and a route that makes sense on the map.",
];

/** Shown beneath the story. Remove or edit if you change the brand name. */
export const nameNote =
  "Kifaru is the Swahili word for rhinoceros, an animal worth protecting and worth the early start.";

export const mission =
  "To help travellers experience East Africa's wildlife with care, curiosity and a plan that fits them.";

export const values: AboutItem[] = [
  {
    icon: Eye,
    title: "Honest planning",
    text: "We say what a place is good for and what it is not, and we put inclusions, exclusions and timings in writing.",
  },
  {
    icon: ShieldCheck,
    title: "Respect for wildlife",
    text: "Animals set the pace. We follow park rules, keep a respectful distance and favour guides who do the same.",
  },
  {
    icon: Handshake,
    title: "Local partnership",
    text: "We aim to work with camps, drivers and guides who live and hire in the places you visit.",
  },
  {
    icon: HeartHandshake,
    title: "Care for travellers",
    text: "From the first question to the last transfer, you should feel looked after and never rushed.",
  },
];

export const reasons: AboutItem[] = [
  {
    icon: ClipboardList,
    title: "Clear, written itineraries",
    text: "Day-by-day plans with inclusions and exclusions spelled out.",
  },
  {
    icon: Route,
    title: "Routes planned around seasons",
    text: "Parks and timings chosen for when the wildlife is there.",
  },
  {
    icon: Users,
    title: "Private and group options",
    text: "Your own vehicle and guide, or a shared departure.",
  },
  {
    icon: MapPinned,
    title: "Easy to extend",
    text: "Add Zanzibar, another park or a few extra nights without starting over.",
  },
];

export const responsibleAims: AboutItem[] = [
  {
    icon: ShieldCheck,
    title: "Follow park guidelines",
    text: "Keeping to marked tracks and maintaining distance protects animals and habitat.",
  },
  {
    icon: Users,
    title: "Support local livelihoods",
    text: "We aim to use local guides, staff and suppliers wherever possible.",
  },
  {
    icon: Droplets,
    title: "Reduce single-use plastic",
    text: "Refillable water bottles and camps that filter or refill water cut waste.",
  },
  {
    icon: Leaf,
    title: "Contribute to conservation",
    text: "Park and conservancy fees help fund the protection of the places you visit.",
  },
];

export const teamRoles: AboutItem[] = [
  {
    icon: Route,
    title: "Safari planners",
    text: "Shape your route, choose camps and write your itinerary.",
  },
  {
    icon: Eye,
    title: "Driver-guides",
    text: "Find the wildlife, read the landscape and keep every drive safe and unhurried.",
  },
  {
    icon: ClipboardList,
    title: "Operations and logistics",
    text: "Handle bookings, transfers, park entry and the details in between.",
  },
  {
    icon: HeartHandshake,
    title: "Guest care",
    text: "Answer questions before you travel and stay reachable while you are away.",
  },
];

/** Set to false once you replace the role cards with real names and photographs. */
export const teamIsPlaceholder = true;
