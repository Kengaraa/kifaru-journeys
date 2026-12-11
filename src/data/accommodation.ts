import type { Accommodation } from "@/types";

/**
 * Illustrative listings. Each one carries `isSample: true`. Replace these with
 * real properties (and set isSample to false) when your partner lodges are confirmed.
 */
export const accommodation: Accommodation[] = [
  {
    slug: "acacia-ridge-camp",
    name: "Acacia Ridge Camp",
    category: "Tented camp",
    destination: "masai-mara",
    locationNote: "Overlooking the Mara plains",
    summary:
      "Canvas tents with real beds, private verandas and an open-fronted dining area facing the plains.",
    description: [
      "A tented camp designed around the view. Each tent has an en-suite bathroom, and evenings centre on a fire pit and a shared dinner table.",
      "Game drives leave from camp at first light, and guests can add guided bush walks with an armed ranger where permitted.",
    ],
    amenities: ["En-suite tents", "Veranda", "Fire pit", "Guided walks", "Charging points"],
    image: "tent",
    isSample: true,
  },
  {
    slug: "rimview-lodge",
    name: "Rimview Lodge",
    category: "Luxury lodge",
    destination: "ngorongoro",
    locationNote: "On the crater rim",
    summary:
      "A rim-top lodge with floor-to-ceiling windows over the caldera, a spa and a fireplace lounge for cool evenings.",
    description: [
      "Rooms face the crater, so the first light of the day is often the best of the trip. The lounge is warmed by fires, which matters at this altitude.",
      "Packed breakfasts and picnic lunches are available for crater-floor days.",
    ],
    amenities: ["Crater-view rooms", "Spa", "Fireplace lounge", "Restaurant", "Laundry"],
    image: "lodge",
    isSample: true,
  },
  {
    slug: "red-earth-lodge",
    name: "Red Earth Lodge",
    category: "Mid-range lodge",
    destination: "tsavo",
    locationNote: "Close to a waterhole",
    summary:
      "A comfortable lodge with a waterhole terrace where elephants and buffalo come to drink in the dry season.",
    description: [
      "Rooms are simple and clean, built in local stone with shaded verandas. The main attraction is the waterhole terrace, where animals can be watched from a table.",
      "A pool provides relief after hot afternoons.",
    ],
    amenities: ["Waterhole terrace", "Pool", "Restaurant", "Bar", "Family rooms"],
    image: "lodge",
    isSample: true,
  },
  {
    slug: "savanna-bush-camp",
    name: "Savanna Bush Camp",
    category: "Tented camp",
    destination: "serengeti",
    locationNote: "Central Serengeti",
    summary:
      "A small camp that sleeps few guests, with a quiet atmosphere and fast access to prime game-viewing areas.",
    description: [
      "Smaller camps keep the atmosphere personal and the dining table social. Tents are spacious, with solar-powered lighting and hot bucket-style showers brought to order.",
      "Drivers know the local trails, which reduces time spent travelling between sightings.",
    ],
    amenities: ["Hot showers", "Solar lighting", "Communal dining", "Game drives from camp"],
    image: "tent",
    isSample: true,
  },
  {
    slug: "coral-cove-retreat",
    name: "Coral Cove Retreat",
    category: "Luxury lodge",
    destination: "zanzibar",
    locationNote: "East coast beachfront",
    summary:
      "A beachfront retreat with villas set among palms, designed for slow days after the bush.",
    description: [
      "Villas open directly onto the sand, and the lagoon is calm enough for swimming at high tide. Dining is seafood-led with local spices.",
      "Excursions to Stone Town and spice farms can be arranged from the retreat.",
    ],
    amenities: ["Beachfront villas", "Pool", "Spa", "Snorkelling", "Excursions"],
    image: "beach",
    isSample: true,
  },
  {
    slug: "rift-valley-campsite",
    name: "Rift Valley Campsite",
    category: "Budget camp",
    destination: "lake-manyara",
    locationNote: "Below the escarpment",
    summary:
      "A friendly campsite with dome tents, hot showers and a shared kitchen, suited to budget and group departures.",
    description: [
      "Budget does not need to mean uncomfortable. Beds are provided in simple dome tents, and meals are served from a shared kitchen.",
      "It is a short drive from Lake Manyara's park gate, which keeps mornings relaxed.",
    ],
    amenities: ["Dome tents", "Hot showers", "Shared kitchen", "Campfire"],
    image: "tent",
    isSample: true,
  },
];
