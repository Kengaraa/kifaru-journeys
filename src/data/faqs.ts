export interface Faq {
  id: string;
  question: string;
  answer: string;
  /** Optional link to a related page. */
  link?: { label: string; href: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  faqs: Faq[];
}

/**
 * FAQ content. Booking, payment and cancellation answers deliberately avoid
 * numbers: add your real deposit, payment and cancellation terms before launch.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: "planning",
    title: "Safari planning",
    description: "Choosing where to go, when and for how long.",
    faqs: [
      {
        id: "how-long",
        question: "How many days do I need for a safari?",
        answer:
          "Three days is enough for a first taste of one park, such as the Masai Mara. Five to seven days lets you combine two or three parks without feeling rushed, and a week or more suits routes that cross from Kenya into Tanzania. Longer stays in fewer places usually feel better than a long list of one-night stops.",
        link: { label: "See safari packages", href: "/safaris" },
      },
      {
        id: "best-time",
        question: "When is the best time to go on safari in East Africa?",
        answer:
          "June to October is the main dry season, when wildlife gathers near water and is easier to spot. The Great Migration river crossings usually fall between July and October, and calving on the southern Serengeti plains is typically January to March. The green season, from November to May, has fewer visitors and lower rates, with some camps closed during the heaviest rains.",
        link: { label: "Read the timing guide", href: "/guides/best-time-to-visit-east-africa" },
      },
      {
        id: "kenya-tanzania",
        question: "Should I choose Kenya or Tanzania?",
        answer:
          "Kenya has compact, accessible parks and an easy start from Nairobi. Tanzania has larger parks with longer distances, centred on the Serengeti and Ngorongoro Crater. Many travellers combine both. The right choice depends on your dates, the animals you most want to see and how much driving you are comfortable with.",
        link: { label: "Kenya or Tanzania guide", href: "/guides/kenya-or-tanzania-safari" },
      },
      {
        id: "customise",
        question: "Can I change an itinerary to suit me?",
        answer:
          "Yes. Every safari on the website is a starting point. Dates, the order of stops, accommodation level and the number of nights can all be adjusted, and we can build a route from scratch if nothing fits.",
        link: { label: "Plan your safari", href: "/plan-your-safari" },
      },
      {
        id: "private-group",
        question: "What is the difference between a private and a group safari?",
        answer:
          "A private safari gives you your own vehicle and guide, and you decide the pace and timings. A group safari shares a vehicle with other travellers on fixed departure dates, which is usually the more affordable and sociable option.",
      },
    ],
  },
  {
    id: "bookings",
    title: "Bookings and payments",
    description: "How enquiries, quotes and payments work.",
    faqs: [
      {
        id: "how-to-book",
        question: "How do I book a safari?",
        answer:
          "Send an enquiry through the planning form or contact us directly. We reply with a written itinerary and quote. Once you are happy with the details, we confirm availability and explain how to secure the booking.",
        link: { label: "Plan your safari", href: "/plan-your-safari" },
      },
      {
        id: "prices",
        question: "Why are prices not listed on the website?",
        answer:
          "The cost of a safari depends on the season, accommodation, group size and parks, so we quote each trip individually rather than show a figure that may not apply to you. Your quote lists exactly what is included.",
        link: { label: "What affects safari costs", href: "/guides/how-much-does-a-safari-cost" },
      },
      {
        id: "deposit",
        question: "Is a deposit required, and when is the balance due?",
        answer:
          "Deposit and balance terms are stated in your written quote before you confirm anything, so you always see the payment schedule in advance. Ask us if you would like to discuss it.",
      },
      {
        id: "cancel",
        question: "What happens if I need to cancel or change dates?",
        answer:
          "Cancellation and amendment terms are set out in your quote and booking confirmation. Because camps and parks have their own conditions, the sooner you tell us about a change, the more options we usually have.",
      },
      {
        id: "insurance",
        question: "Do I need travel insurance?",
        answer:
          "We strongly recommend it. Choose a policy that covers medical expenses, trip cancellation and medical evacuation, which can be important in remote areas.",
      },
    ],
  },
  {
    id: "accommodation",
    title: "Accommodation",
    description: "Lodges, tented camps and what to expect.",
    faqs: [
      {
        id: "tented-camp",
        question: "What is a tented camp like?",
        answer:
          "Safari tents are large canvas structures with proper beds, usually an en-suite bathroom and a veranda. They are comfortable, but you are close to the bush, so you will hear animals at night. Standards range from simple to very luxurious.",
        link: { label: "Browse accommodation", href: "/accommodation" },
      },
      {
        id: "lodge-camp",
        question: "How do I choose between a lodge and a camp?",
        answer:
          "Lodges are permanent buildings with rooms, often with pools and larger dining areas. Camps are smaller and feel closer to nature. Both can be excellent, so choose based on atmosphere, budget and the location that gives you the best access to wildlife.",
      },
      {
        id: "budget",
        question: "Are there budget options?",
        answer:
          "Yes. Simple camps and lodges with clean beds, hot water and good locations keep costs down. Shared vehicles on group departures reduce the price further.",
      },
      {
        id: "diet",
        question: "Can you cater for dietary needs?",
        answer:
          "Most camps and lodges can cater for vegetarian, vegan, gluten-free and allergy requirements if they know in advance. Tell us when you enquire and we pass it on.",
      },
    ],
  },
  {
    id: "requirements",
    title: "Travel requirements",
    description: "Documents, health and money.",
    faqs: [
      {
        id: "visa",
        question: "Do I need a visa for Kenya or Tanzania?",
        answer:
          "Most visitors need some form of entry authorisation, and the systems have changed in recent years, with online applications replacing paper visas for many nationalities. Requirements depend on your passport, so check the official immigration website for each country before you book flights.",
        link: { label: "Visa and travel requirements", href: "/guides/visas-and-travel-requirements" },
      },
      {
        id: "passport",
        question: "How long must my passport be valid?",
        answer:
          "Carry a passport with at least six months of validity beyond your travel dates and a few blank pages. This is the usual requirement, but confirm it with the immigration authority for your destination.",
      },
      {
        id: "health",
        question: "What vaccinations and health precautions do I need?",
        answer:
          "Speak to a travel clinic well before you leave. They can advise on routine vaccinations, malaria prevention and any yellow fever certificate that may be needed depending on where you are travelling from. Requirements vary, especially for Zanzibar.",
      },
      {
        id: "money",
        question: "What currency should I carry?",
        answer:
          "Each country has its own shilling. Carry some local currency for small purchases and tips, and check whether your lodges accept cards, since connections can be slow in remote areas.",
      },
    ],
  },
  {
    id: "wildlife",
    title: "Wildlife experiences",
    description: "What you can see and how game drives work.",
    faqs: [
      {
        id: "big-five",
        question: "Will I see the Big Five?",
        answer:
          "It is possible, particularly in the Masai Mara and Ngorongoro Crater, where black rhino is the hardest to find. Wildlife is wild, so sightings are never guaranteed. Spending more days in good areas improves your chances.",
      },
      {
        id: "migration",
        question: "How do I see the Great Migration?",
        answer:
          "The herds move through the Serengeti and Masai Mara over the year, so your location depends on the month. River crossings are most likely between July and October, but their timing is unpredictable, so allow several days in the area.",
        link: { label: "The Great Migration explained", href: "/guides/great-migration-explained" },
      },
      {
        id: "drives",
        question: "What does a typical day look like?",
        answer:
          "Most days start before dawn with a game drive, followed by breakfast and a rest through the heat of the day. An afternoon drive follows, ending around sunset. Some days include a full-day drive with a picnic lunch.",
      },
      {
        id: "night-walks",
        question: "Are night drives and walking safaris available?",
        answer:
          "Both are generally limited to certain private conservancies and areas where they are permitted. Rules differ by park, so tell us if you are interested and we will build it into the right place.",
      },
      {
        id: "children",
        question: "Are safaris suitable for children?",
        answer:
          "Many families enjoy safaris, but some camps and activities set minimum ages. Shorter drives, a swimming pool and flexible schedules help. Let us know the ages of your children and we will suggest suitable options.",
      },
    ],
  },
  {
    id: "general",
    title: "General travel information",
    description: "Packing, power, connectivity and etiquette.",
    faqs: [
      {
        id: "packing",
        question: "What should I pack?",
        answer:
          "Neutral-coloured clothing in layers, a warm fleece for early mornings, sun protection, binoculars and a camera. Soft-sided bags are best, especially if you will travel on light aircraft with weight limits.",
        link: { label: "Safari packing guide", href: "/guides/what-to-pack-for-a-safari" },
      },
      {
        id: "power",
        question: "What plugs and electricity do the lodges use?",
        answer:
          "Kenya and Tanzania use the three-pin UK-style plug at about 230 volts. Many camps run on solar power with limited charging points, so bring a power bank and a universal adaptor.",
      },
      {
        id: "wifi",
        question: "Will I have phone signal and wifi?",
        answer:
          "Coverage varies. Lodges often have wifi in common areas, while some remote camps have none, which many guests welcome. Mobile signal is patchy inside parks.",
      },
      {
        id: "tips",
        question: "Is tipping expected?",
        answer:
          "Tipping guides, drivers and camp staff is customary and appreciated. Ask us for current guidance when you plan your trip so you can budget for it.",
      },
      {
        id: "drones",
        question: "Can I bring a drone?",
        answer:
          "Drones are generally restricted in national parks and reserves, and may need permits or be banned outright. Check the current rules before travelling, and contact us if you need advice.",
      },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({ ...faq, categoryId: category.id, categoryTitle: category.title })),
);
