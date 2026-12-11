import type { Guide } from "@/types";

export const guides: Guide[] = [
  {
    slug: "best-time-to-visit-east-africa",
    title: "When to go: the best time to visit East Africa",
    excerpt:
      "Dry-season game viewing, migration timing and the case for travelling in the green season, explained month by month.",
    category: "Planning",
    readingMinutes: 7,
    publishedAt: "2026-10-12",
    image: "savanna",
    featured: true,
    relatedDestinations: ["masai-mara", "serengeti", "amboseli"],
    sections: [
      {
        id: "dry-season",
        heading: "The dry season, June to October",
        paragraphs: [
          "Most visitors travel in the dry months because animals concentrate near water and the vegetation is thinner, which makes wildlife easier to spot. Roads are also in better condition.",
          "This is the high season, so popular camps book early and prices are generally higher.",
        ],
      },
      {
        id: "short-rains",
        heading: "The short rains, November and December",
        paragraphs: [
          "Short, often afternoon, rain showers turn the landscape green and bring migratory birds. Crowds thin out, and many travellers find this period a good balance of wildlife and value.",
        ],
      },
      {
        id: "long-rains",
        heading: "The long rains, March to May",
        paragraphs: [
          "Rain is heavier and some camps close. If you travel then, you can have parks largely to yourself, but some roads may be difficult and the grass is tall. Flexibility is helpful.",
        ],
      },
    ],
  },
  {
    slug: "great-migration-explained",
    title: "The Great Migration, explained",
    excerpt:
      "Where the herds are through the year, when river crossings happen and how to time a trip around them.",
    category: "Wildlife",
    readingMinutes: 6,
    publishedAt: "2026-09-28",
    image: "zebra",
    featured: true,
    relatedDestinations: ["serengeti", "masai-mara"],
    sections: [
      {
        id: "circuit",
        heading: "A circular journey",
        paragraphs: [
          "Wildebeest, zebra and gazelle move in a loop across the Serengeti and Masai Mara ecosystem, following rainfall and fresh grass. There is no start or end, only a rhythm that shifts with the weather.",
        ],
      },
      {
        id: "calving",
        heading: "Calving on the southern plains",
        paragraphs: [
          "From about January to March, the herds gather on the short-grass plains of the southern Serengeti and Ndutu, where large numbers of calves are born. Predators follow, so the period is rich in action.",
        ],
      },
      {
        id: "crossings",
        heading: "River crossings in the north",
        paragraphs: [
          "Herds usually reach the northern Serengeti and the Masai Mara between July and October, where they cross the Mara River. Crossings are unpredictable, so allow several days in the area rather than hoping for a single day's luck.",
        ],
      },
    ],
  },
  {
    slug: "what-to-pack-for-a-safari",
    title: "What to pack for a safari",
    excerpt:
      "A practical checklist for clothing, gear and documents, with advice on luggage limits for light aircraft.",
    category: "Packing",
    readingMinutes: 5,
    publishedAt: "2026-09-15",
    image: "vehicle",
    relatedDestinations: ["masai-mara", "amboseli"],
    sections: [
      {
        id: "clothing",
        heading: "Clothing",
        paragraphs: [
          "Choose neutral colours such as khaki, olive and tan, and bring layers. Mornings on a game drive can be cold even when afternoons are hot. A warm fleece and a light waterproof jacket are worth the space.",
        ],
      },
      {
        id: "gear",
        heading: "Gear",
        paragraphs: [
          "Binoculars make a big difference. Add sun protection, insect repellent, a hat, a reusable water bottle and a power bank. If you plan to photograph wildlife, bring a lens that reaches at least 200mm.",
        ],
      },
      {
        id: "luggage",
        heading: "Luggage",
        paragraphs: [
          "Light aircraft between camps usually require soft-sided bags and impose weight limits. Check the limit for your route before you pack, and leave spare luggage at your Nairobi or Arusha hotel.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-a-safari-cost",
    title: "What affects the cost of a safari",
    excerpt:
      "Where the money goes, which choices move the price most and how to match a safari to your budget.",
    category: "Costs",
    readingMinutes: 6,
    publishedAt: "2026-08-30",
    image: "lodge",
    relatedDestinations: ["serengeti", "masai-mara", "tsavo"],
    sections: [
      {
        id: "main-factors",
        heading: "The main factors",
        paragraphs: [
          "Accommodation level, season, group size and the parks you visit have the biggest effect. Park fees are significant and differ by park and nationality, and private vehicles cost more per person than shared ones.",
        ],
      },
      {
        id: "season",
        heading: "Season matters",
        paragraphs: [
          "High-season dates, especially during the migration, cost more. Shoulder months can offer good wildlife viewing at lower rates, with fewer vehicles at sightings.",
        ],
      },
      {
        id: "saving",
        heading: "Where to save",
        paragraphs: [
          "Simpler camps, shared vehicles and driving instead of flying between parks reduce costs without removing the core safari experience. We provide itemised quotes so you can see the trade-offs.",
        ],
      },
    ],
  },
  {
    slug: "kenya-or-tanzania-safari",
    title: "Kenya or Tanzania: which safari is right for you?",
    excerpt:
      "How the two countries differ in landscapes, logistics and style, and when it makes sense to combine them.",
    category: "Planning",
    readingMinutes: 6,
    publishedAt: "2026-08-12",
    image: "giraffe",
    relatedDestinations: ["masai-mara", "serengeti", "ngorongoro"],
    sections: [
      {
        id: "kenya",
        heading: "Kenya",
        paragraphs: [
          "Kenya offers compact, accessible parks, conservancies with flexible activities and an easy start in Nairobi. It suits shorter trips and travellers who want elephants at Amboseli plus the Mara's predators.",
        ],
      },
      {
        id: "tanzania",
        heading: "Tanzania",
        paragraphs: [
          "Tanzania's parks are larger and distances are longer, with the Serengeti and Ngorongoro as the headline attractions. It rewards travellers who want more time in one region.",
        ],
      },
      {
        id: "combining",
        heading: "Combining both",
        paragraphs: [
          "A combined itinerary follows the migration across the border, but needs more days and careful planning for border crossings and transfers.",
        ],
      },
    ],
  },
  {
    slug: "visas-and-travel-requirements",
    title: "Visas and travel requirements for East Africa",
    excerpt:
      "What to check before you fly: entry authorisations, passport validity, health documents and insurance.",
    category: "Travel tips",
    readingMinutes: 4,
    publishedAt: "2026-07-25",
    image: "hero",
    relatedDestinations: ["masai-mara", "zanzibar"],
    sections: [
      {
        id: "entry",
        heading: "Entry authorisation",
        paragraphs: [
          "Kenya and Tanzania each have their own entry requirements, and these have changed in recent years, with online systems replacing paper visas for many nationalities. Always confirm current rules on the official government immigration website before you book flights.",
        ],
      },
      {
        id: "passport",
        heading: "Passport and documents",
        paragraphs: [
          "Your passport should have at least six months of validity and blank pages. Carry copies of your passport, insurance policy and itinerary separately from the originals.",
        ],
      },
      {
        id: "health",
        heading: "Health and insurance",
        paragraphs: [
          "Speak to a travel clinic well before departure about vaccinations and malaria precautions. Travel insurance that covers medical evacuation is strongly recommended for safaris.",
        ],
      },
    ],
  },
];
