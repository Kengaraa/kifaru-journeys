import type { Destination } from "@/types";

export const destinations: Destination[] = [
  {
    slug: "masai-mara",
    name: "Masai Mara",
    country: "Kenya",
    location: "Narok County, south-west Kenya",
    category: "Great plains",
    tagline: "Open plains, big cats and the Mara River crossings",
    summary:
      "Kenya's most celebrated reserve, where rolling grassland supports lions, cheetahs and, from mid-year, the Great Migration.",
    description: [
      "The Masai Mara is the northern end of the Serengeti ecosystem, a landscape of open grassland, acacia-dotted ridges and the winding Mara River. Resident wildlife is dense all year, and predators are easy to find on the short grass.",
      "From roughly July to October, huge herds of wildebeest and zebra move through from Tanzania and cross the Mara River, one of the most dramatic wildlife events in Africa. Conservancies bordering the reserve add quieter game drives, night drives and walking safaris led by local guides.",
    ],
    bestTime: "July to October",
    bestTimeNote:
      "River crossings usually fall between July and October. January and February are quieter and still rewarding for predators and newborn animals.",
    highlights: [
      "Great Migration river crossings",
      "Lion, cheetah and leopard sightings",
      "Private conservancies and night drives",
      "Visits to Maasai communities",
    ],
    wildlife: ["Lion", "Cheetah", "Leopard", "Elephant", "Buffalo", "Hippo", "Wildebeest", "Zebra"],
    image: "lionPride",
    gallery: ["lionPride", "zebra", "vehicle"],
    featured: true,
  },
  {
    slug: "amboseli",
    name: "Amboseli",
    country: "Kenya",
    location: "Kajiado County, southern Kenya",
    category: "Elephant country",
    tagline: "Elephant herds beneath Mount Kilimanjaro",
    summary:
      "Famous for large elephant herds and clear-morning views of Kilimanjaro rising over flat, dusty plains and green swamps.",
    description: [
      "Amboseli lies in the shadow of Mount Kilimanjaro, which sits just across the border in Tanzania. Permanent swamps fed by mountain water draw elephants, buffalo and hippo, and make this one of the best places in Africa to watch elephants at close range.",
      "Mornings are usually the clearest for mountain views, so early starts pay off. The park is compact, which makes it a natural fit for a short safari or as one stop on a longer Kenya route.",
    ],
    bestTime: "June to October",
    bestTimeNote:
      "The dry months bring animals to the swamps and give the clearest views of Kilimanjaro. January and February are also dry and good for game viewing.",
    highlights: [
      "Elephant herds with Kilimanjaro behind",
      "Observation Hill viewpoint",
      "Swamp birdlife",
      "Short drive from Nairobi by road or a quick flight",
    ],
    wildlife: ["Elephant", "Buffalo", "Hippo", "Giraffe", "Zebra", "Wildebeest", "Flamingo", "Pelican"],
    image: "elephant",
    gallery: ["elephant", "elephantHerd", "giraffe"],
    featured: true,
  },
  {
    slug: "serengeti",
    name: "Serengeti",
    country: "Tanzania",
    location: "Northern Tanzania",
    category: "Great plains",
    tagline: "Endless plains and the migration's year-round circuit",
    summary:
      "Tanzania's iconic park, where the migration circles the plains through the year and big cats hunt across open grassland.",
    description: [
      "The Serengeti is vast, and its character changes by region. The southern plains around Ndutu host calving season, the central Seronera valley offers reliable big-cat viewing, and the north draws the herds to the Mara River in the dry months.",
      "Because the herds are always somewhere in the ecosystem, the best area depends on the month you travel. A well-planned route puts you where the action is, and camps that move with the seasons can shorten drives.",
    ],
    bestTime: "June to October, and January to March",
    bestTimeNote:
      "Northern Serengeti river crossings usually run July to October. Calving on the southern plains is typically January to March.",
    highlights: [
      "Seronera big-cat country",
      "Calving season around Ndutu",
      "Northern Serengeti river crossings",
      "Hot-air balloon and walking options with approved operators",
    ],
    wildlife: ["Lion", "Leopard", "Cheetah", "Elephant", "Wildebeest", "Zebra", "Hyena", "Giraffe"],
    image: "savanna",
    gallery: ["savanna", "lion", "zebra"],
    featured: true,
  },
  {
    slug: "ngorongoro",
    name: "Ngorongoro Crater",
    country: "Tanzania",
    location: "Ngorongoro Conservation Area, northern Tanzania",
    category: "Crater and lakes",
    tagline: "A volcanic caldera packed with wildlife",
    summary:
      "One of the world's largest intact volcanic calderas, with a floor that holds lions, hippos, buffalo and black rhino.",
    description: [
      "Ngorongoro is an ancient collapsed volcano whose steep walls enclose a grassland floor, a soda lake and patches of forest. Wildlife is concentrated in a small area, which makes for productive game drives in a single day.",
      "The crater rim sits high above the floor, so mornings can be cool and misty. Lodges along the rim have some of the most striking views in East Africa, and the descent road is part of the experience.",
    ],
    bestTime: "June to October",
    bestTimeNote:
      "Wildlife is present year-round. The dry season has easier roads and clearer views, while the green season brings fewer vehicles and fresh landscapes.",
    highlights: [
      "Crater floor game drives",
      "Chance to see black rhino",
      "Rim-top lodges with caldera views",
      "Combined easily with the Serengeti",
    ],
    wildlife: ["Lion", "Black rhino", "Buffalo", "Hippo", "Hyena", "Elephant", "Flamingo", "Zebra"],
    image: "zebra",
    gallery: ["zebra", "lion", "savanna"],
    featured: true,
  },
  {
    slug: "tarangire",
    name: "Tarangire",
    country: "Tanzania",
    location: "Manyara Region, northern Tanzania",
    category: "Elephant country",
    tagline: "Baobab forests and dry-season elephant gatherings",
    summary:
      "A quieter park known for ancient baobab trees and large elephant herds that gather along the Tarangire River.",
    description: [
      "Tarangire is defined by its baobab trees and the river that gives the park its name. In the dry months the river becomes a lifeline, and elephants, zebra, wildebeest and buffalo gather along its banks.",
      "It is often visited at the start of a northern Tanzania circuit, offering a gentler pace and landscapes that feel quite different from the open Serengeti plains.",
    ],
    bestTime: "June to October",
    bestTimeNote:
      "Animal concentrations along the river peak in the dry months. In the wet season the herds disperse across a wider area.",
    highlights: [
      "Baobab-studded landscapes",
      "Large dry-season elephant herds",
      "Rich birdlife",
      "Fewer vehicles than the better-known parks",
    ],
    wildlife: ["Elephant", "Buffalo", "Zebra", "Wildebeest", "Giraffe", "Lion", "Eland", "Python"],
    image: "elephantHerd",
    gallery: ["elephantHerd", "giraffe", "elephant"],
  },
  {
    slug: "lake-manyara",
    name: "Lake Manyara",
    country: "Tanzania",
    location: "Manyara Region, northern Tanzania",
    category: "Crater and lakes",
    tagline: "Rift Valley scenery, forest and flamingos",
    summary:
      "A compact park between the Rift Valley escarpment and an alkaline lake, with groundwater forest, hippos and abundant birds.",
    description: [
      "Lake Manyara is small but varied. A strip of groundwater forest gives way to open floodplain and a shallow lake, and the escarpment forms a dramatic backdrop along one side.",
      "The park is known for birdlife and for lions that are sometimes seen resting in trees. It is an easy half-day or full-day stop between Tarangire and Ngorongoro.",
    ],
    bestTime: "June to October",
    bestTimeNote:
      "The dry season is best for general game viewing, while birdlife is richest in the wetter months, roughly November to June.",
    highlights: [
      "Groundwater forest and lake views",
      "Hippo pools",
      "Strong birdwatching",
      "Easy stop between Tarangire and Ngorongoro",
    ],
    wildlife: ["Hippo", "Giraffe", "Baboon", "Elephant", "Buffalo", "Flamingo", "Pelican", "Lion"],
    image: "giraffe",
    gallery: ["giraffe", "zebra", "savanna"],
  },
  {
    slug: "tsavo",
    name: "Tsavo",
    country: "Kenya",
    location: "Tsavo East and Tsavo West, south-east Kenya",
    category: "Elephant country",
    tagline: "Red-dust elephants and wide, wild country",
    summary:
      "Kenya's largest national park area, split into Tsavo East and Tsavo West, with big skies, red earth and sizeable elephant herds.",
    description: [
      "Tsavo is huge and feels remote. Tsavo East is mostly open scrub and plains cut by the Galana River, while Tsavo West is more hilly, with volcanic features and the clear pools of Mzima Springs.",
      "Elephants here often wear the red colour of the local soil after dust-bathing, which makes for memorable photographs. It pairs well with Amboseli and with a beach stay on the Kenyan coast.",
    ],
    bestTime: "June to October",
    bestTimeNote:
      "The dry months concentrate wildlife near water. January and February are also dry and comfortable for game drives.",
    highlights: [
      "Red-dust elephant herds",
      "Galana River and Lugard Falls in Tsavo East",
      "Mzima Springs in Tsavo West",
      "Wide landscapes with few other vehicles",
    ],
    wildlife: ["Elephant", "Lion", "Buffalo", "Giraffe", "Gerenuk", "Hippo", "Crocodile", "Leopard"],
    image: "leopard",
    gallery: ["leopard", "elephantHerd", "vehicle"],
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    country: "Tanzania",
    location: "Zanzibar Archipelago, Indian Ocean",
    category: "Coast and islands",
    tagline: "Beaches and Stone Town after the bush",
    summary:
      "An Indian Ocean island that pairs white-sand beaches and warm water with the historic lanes of Stone Town.",
    description: [
      "Zanzibar is a natural finish to a safari. Beach resorts line the north and east coasts, while Stone Town, a UNESCO World Heritage Site, offers markets, old merchant houses and a long trading history.",
      "Spice farm visits, dhow sailing and snorkelling add variety to a few days of rest. Tides shape the east coast beaches, so it helps to plan activities around them.",
    ],
    bestTime: "June to October, and December to February",
    bestTimeNote:
      "These are the drier, sunnier periods. The long rains typically fall from about March to May.",
    highlights: [
      "Stone Town walking tour",
      "Beach stays on the north and east coasts",
      "Spice farm visits",
      "Dhow sailing and snorkelling",
    ],
    wildlife: ["Red colobus monkey", "Dolphin", "Reef fish", "Sea turtle"],
    image: "beach",
    gallery: ["beach", "lodge", "tent"],
    featured: true,
  },
];
