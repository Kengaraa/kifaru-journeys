import { getDestinationsByCountry, getGuideCategories, getGuides, getDestination } from "@/lib/content";
import { NavbarClient } from "./NavbarClient";
import type { MenuData } from "./menu-data";

/** Server component: assembles menu content from the data layer. */
export function Navbar() {
  const byCountry = getDestinationsByCountry();
  const featured = getDestination("masai-mara");

  const toItems = (list: typeof byCountry.Kenya) =>
    list.map((d) => ({ slug: d.slug, name: d.name, tagline: d.tagline }));

  const menu: MenuData = {
    destinationGroups: [
      { title: "Kenya", items: toItems(byCountry.Kenya) },
      { title: "Tanzania", items: toItems(byCountry.Tanzania) },
      { title: "Coast and islands", items: toItems(byCountry.Coast) },
    ],
    featuredDestination: {
      slug: featured?.slug ?? "masai-mara",
      name: featured?.name ?? "Masai Mara",
      country: featured?.country ?? "Kenya",
      tagline: featured?.tagline ?? "",
      image: featured?.image ?? "lionPride",
    },
    guideCategories: getGuideCategories().map((category) => ({
      label: category,
      href: `/guides?category=${encodeURIComponent(category)}`,
    })),
    latestGuides: getGuides()
      .slice(0, 4)
      .map((g) => ({ slug: g.slug, title: g.title, readingMinutes: g.readingMinutes })),
  };

  return <NavbarClient menu={menu} />;
}
