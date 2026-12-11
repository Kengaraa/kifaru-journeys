import type { FaqItem, Safari } from "@/types";

const standardInclusions = [
  "Accommodation as listed in the itinerary",
  "Meals as specified for each stay",
  "Private or shared safari vehicle with a professional driver-guide",
  "Park and conservation fees for the listed parks",
  "Bottled drinking water during game drives",
  "Airport or hotel transfers on the first and last day",
];

const standardExclusions = [
  "International flights",
  "Visas and entry authorisations",
  "Travel and medical insurance",
  "Alcoholic and specialty drinks",
  "Optional activities not listed in the itinerary",
  "Tips and personal expenses",
];

const standardFaqs: FaqItem[] = [
  {
    question: "Can this itinerary be changed?",
    answer:
      "Yes. Dates, accommodation level, the order of stops and the number of nights can all be adjusted. Send an enquiry and we will build a version that fits your plans.",
  },
  {
    question: "Is a price shown for this safari?",
    answer:
      "Prices depend on the season, accommodation and group size, so we quote each trip individually. Share your dates and number of travellers and we will send a written quote.",
  },
  {
    question: "What should I bring?",
    answer:
      "Neutral clothing, layers for cool mornings, sun protection, binoculars and a camera. Our packing guide covers the details.",
  },
];

export const safaris: Safari[] = [
  {
    slug: "3-day-masai-mara",
    title: "3-Day Masai Mara Safari",
    tagline: "A short, rewarding introduction to Kenya's most famous reserve",
    summary:
      "Three days of game drives across the Mara plains, ideal as a first safari or an add-on to a Nairobi visit.",
    overview: [
      "This compact itinerary focuses on the Masai Mara, where open grassland makes wildlife easy to spot. Early-morning and late-afternoon drives put you with predators at their most active, with the middle of the day free for rest.",
      "It works well for travellers with limited time, and it can be extended with extra nights or combined with Amboseli later on.",
    ],
    durationDays: 3,
    destinations: ["masai-mara"],
    types: ["private", "group", "budget"],
    accommodationLevel: "Tented camp",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "July to October",
    image: "lionPride",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Nairobi to the Masai Mara",
        description:
          "Meet your guide in Nairobi and travel to the Mara, with a break along the Rift Valley escarpment. Settle into camp and enjoy a late-afternoon game drive.",
        location: "Nairobi to Masai Mara",
        overnight: "Tented camp in the Masai Mara",
      },
      {
        day: 2,
        title: "Full day of game drives",
        description:
          "Leave at first light for the best chance of big cats. Take a picnic lunch in the reserve or return to camp for a rest before an afternoon drive.",
        location: "Masai Mara",
        overnight: "Tented camp in the Masai Mara",
      },
      {
        day: 3,
        title: "Morning drive and return",
        description:
          "Enjoy a final morning game drive, then return to Nairobi in time for onward travel.",
        location: "Masai Mara to Nairobi",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
  {
    slug: "4-day-amboseli-tsavo",
    title: "4-Day Amboseli and Tsavo Safari",
    tagline: "Elephants, red earth and Kilimanjaro views",
    summary:
      "A southern Kenya route linking Amboseli's swamps and mountain views with the wide country of Tsavo.",
    overview: [
      "This route follows the elephant country of southern Kenya. Amboseli offers close encounters and clear-morning views of Kilimanjaro, while Tsavo adds space, red landscapes and a wilder feel.",
      "It is a good fit for photographers and for travellers who prefer fewer vehicles at each sighting.",
    ],
    durationDays: 4,
    destinations: ["amboseli", "tsavo"],
    types: ["private", "photography", "family"],
    accommodationLevel: "Mid-range lodge",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "June to October",
    image: "elephant",
    itinerary: [
      {
        day: 1,
        title: "Nairobi to Amboseli",
        description:
          "Travel south from Nairobi to Amboseli, arriving in time for lunch and an afternoon game drive toward the swamps.",
        location: "Nairobi to Amboseli",
        overnight: "Lodge near Amboseli",
      },
      {
        day: 2,
        title: "Amboseli at dawn",
        description:
          "Start early for the best light and the clearest views of Kilimanjaro. Drive among the elephant herds, then rest at the lodge before an afternoon drive.",
        location: "Amboseli",
        overnight: "Lodge near Amboseli",
      },
      {
        day: 3,
        title: "Amboseli to Tsavo",
        description:
          "Cross into Tsavo for a game drive through open country on the way to your lodge.",
        location: "Amboseli to Tsavo",
        overnight: "Lodge in Tsavo",
      },
      {
        day: 4,
        title: "Tsavo and return",
        description:
          "Take a final morning drive, then return to Nairobi or continue to the coast.",
        location: "Tsavo to Nairobi or the coast",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
  {
    slug: "5-day-kenya-safari",
    title: "5-Day Kenya Safari",
    tagline: "Amboseli and the Masai Mara in one route",
    summary:
      "Pair Kilimanjaro views and elephant herds in Amboseli with predator-rich plains in the Masai Mara.",
    overview: [
      "This is our classic Kenya route, combining two contrasting parks. Amboseli delivers elephants and mountain scenery, and the Mara delivers big cats and, in season, the migration.",
      "Transfers can be by road or by light aircraft between parks, depending on your budget and appetite for driving.",
    ],
    durationDays: 5,
    destinations: ["amboseli", "masai-mara"],
    types: ["private", "group", "family"],
    accommodationLevel: "Mid-range lodge",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "July to October",
    image: "vehicle",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Nairobi to Amboseli",
        description:
          "Drive south to Amboseli for lunch and an afternoon game drive among the swamps.",
        location: "Nairobi to Amboseli",
        overnight: "Lodge near Amboseli",
      },
      {
        day: 2,
        title: "Amboseli game drives",
        description:
          "Take a dawn drive for elephants and mountain views, then an afternoon drive to Observation Hill.",
        location: "Amboseli",
        overnight: "Lodge near Amboseli",
      },
      {
        day: 3,
        title: "Amboseli to the Masai Mara",
        description:
          "Return to Nairobi and continue to the Mara by road or by flight, arriving for an afternoon drive.",
        location: "Amboseli to Masai Mara",
        overnight: "Lodge in the Masai Mara",
      },
      {
        day: 4,
        title: "Full day in the Mara",
        description:
          "Spend the day on game drives across the plains. In season, include a visit to the Mara River crossing points.",
        location: "Masai Mara",
        overnight: "Lodge in the Masai Mara",
      },
      {
        day: 5,
        title: "Final drive and departure",
        description:
          "Enjoy a last morning game drive, then return to Nairobi by road or flight.",
        location: "Masai Mara to Nairobi",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
  {
    slug: "5-day-mara-photography-safari",
    title: "5-Day Mara Photography Safari",
    tagline: "More time at each sighting, with light on your side",
    summary:
      "A slower safari for photographers, with early starts, long stays at sightings and a vehicle with room to work.",
    overview: [
      "Photography safaris trade distance for patience. Fewer parks, longer drives and flexible timing let you wait for the right light and behaviour.",
      "A maximum of two or three travellers per vehicle keeps window seats free for everyone. Share your gear and experience level and we will shape the plan around it.",
    ],
    durationDays: 5,
    destinations: ["masai-mara"],
    types: ["photography", "private", "luxury"],
    accommodationLevel: "Luxury lodge",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "July to October",
    image: "lion",
    itinerary: [
      {
        day: 1,
        title: "Arrival and first light",
        description:
          "Fly or drive from Nairobi into the Mara and settle in before a first afternoon drive to scout sightings.",
        location: "Nairobi to Masai Mara",
        overnight: "Luxury lodge in the Masai Mara",
      },
      {
        day: 2,
        title: "Dawn to dusk in the plains",
        description:
          "Leave before sunrise, spend long periods with predators and return for a break before the golden-hour drive.",
        location: "Masai Mara",
        overnight: "Luxury lodge in the Masai Mara",
      },
      {
        day: 3,
        title: "River and conservancy",
        description:
          "Visit the Mara River in season and explore a neighbouring conservancy where off-road driving and night drives may be possible.",
        location: "Masai Mara and conservancy",
        overnight: "Luxury lodge in the Masai Mara",
      },
      {
        day: 4,
        title: "Follow the action",
        description:
          "Use the day flexibly to revisit the best sightings, guided by your driver's tracking and your own priorities.",
        location: "Masai Mara",
        overnight: "Luxury lodge in the Masai Mara",
      },
      {
        day: 5,
        title: "Final morning and departure",
        description:
          "Enjoy a last sunrise drive and return to Nairobi for your onward flight.",
        location: "Masai Mara to Nairobi",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
  {
    slug: "6-day-serengeti-ngorongoro",
    title: "6-Day Serengeti and Ngorongoro Safari",
    tagline: "Tanzania's two great landscapes in one trip",
    summary:
      "Game drives through the Serengeti plains and a full day on the floor of Ngorongoro Crater.",
    overview: [
      "This is a concentrated northern Tanzania route. You will spend most of your time in the Serengeti, where the region you stay in is chosen according to where the herds are, and finish with a descent into the crater.",
      "Starting in Arusha, it can be extended with Tarangire and Lake Manyara or combined with a beach stay in Zanzibar.",
    ],
    durationDays: 6,
    destinations: ["serengeti", "ngorongoro"],
    types: ["private", "group", "luxury"],
    accommodationLevel: "Luxury lodge",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "June to October",
    image: "savanna",
    itinerary: [
      {
        day: 1,
        title: "Arusha to the Serengeti",
        description:
          "Fly or drive from Arusha to the Serengeti, with a first game drive on arrival.",
        location: "Arusha to Serengeti",
        overnight: "Lodge or camp in the Serengeti",
      },
      {
        day: 2,
        title: "Central Serengeti",
        description:
          "Spend the day around the Seronera valley, known for lions and leopards.",
        location: "Serengeti",
        overnight: "Lodge or camp in the Serengeti",
      },
      {
        day: 3,
        title: "Following the herds",
        description:
          "Move toward the area where the migration is currently grazing, with game drives along the way.",
        location: "Serengeti",
        overnight: "Lodge or camp in the Serengeti",
      },
      {
        day: 4,
        title: "Serengeti to Ngorongoro",
        description:
          "Take a morning game drive and travel to the crater rim, arriving in time for views over the caldera.",
        location: "Serengeti to Ngorongoro",
        overnight: "Lodge on the Ngorongoro rim",
      },
      {
        day: 5,
        title: "Ngorongoro Crater floor",
        description:
          "Descend early for a full morning on the crater floor, with a picnic lunch beside a hippo pool.",
        location: "Ngorongoro Crater",
        overnight: "Lodge on the Ngorongoro rim",
      },
      {
        day: 6,
        title: "Return to Arusha",
        description:
          "Drive back to Arusha, with time for a stop at Lake Manyara if schedules allow.",
        location: "Ngorongoro to Arusha",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
  {
    slug: "7-day-east-africa-safari",
    title: "7-Day East Africa Safari",
    tagline: "Kenya and Tanzania, linked by the migration",
    summary:
      "A cross-border route from the Masai Mara through the Serengeti to Ngorongoro Crater.",
    overview: [
      "Follow the migration's own path from Kenya into Tanzania. You begin in the Masai Mara, cross into the northern Serengeti and finish at Ngorongoro Crater.",
      "Border logistics and vehicle changes are handled for you. It suits travellers who want to compare both countries on one trip.",
    ],
    durationDays: 7,
    destinations: ["masai-mara", "serengeti", "ngorongoro"],
    types: ["private", "group", "luxury"],
    accommodationLevel: "Mid-range lodge",
    currency: "USD",
    priceNote: "Price on request. Quoted per trip based on dates and group size.",
    bestTime: "July to October",
    image: "hero",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Nairobi to the Masai Mara",
        description:
          "Travel to the Mara by road or air and head out on a first afternoon game drive.",
        location: "Nairobi to Masai Mara",
        overnight: "Lodge in the Masai Mara",
      },
      {
        day: 2,
        title: "Masai Mara game drives",
        description:
          "Spend a full day on the plains, including the Mara River in migration season.",
        location: "Masai Mara",
        overnight: "Lodge in the Masai Mara",
      },
      {
        day: 3,
        title: "Cross into Tanzania",
        description:
          "Complete border formalities and continue to the northern Serengeti with game viewing en route.",
        location: "Masai Mara to northern Serengeti",
        overnight: "Camp in the northern Serengeti",
      },
      {
        day: 4,
        title: "Northern Serengeti",
        description:
          "Explore the north of the park, where the Mara River crossings take place in the dry months.",
        location: "Northern Serengeti",
        overnight: "Camp in the northern Serengeti",
      },
      {
        day: 5,
        title: "Central Serengeti",
        description:
          "Travel south through the park to the Seronera area for big-cat viewing.",
        location: "Northern to central Serengeti",
        overnight: "Lodge in the central Serengeti",
      },
      {
        day: 6,
        title: "Ngorongoro Crater",
        description:
          "Drive to the crater and descend for a game drive on the floor, then settle in on the rim.",
        location: "Serengeti to Ngorongoro",
        overnight: "Lodge on the Ngorongoro rim",
      },
      {
        day: 7,
        title: "Return to Arusha",
        description:
          "Drive back to Arusha for onward travel or a Zanzibar extension.",
        location: "Ngorongoro to Arusha",
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    faqs: standardFaqs,
  },
];
