import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import {
  getAccommodation,
  getDestinations,
  getGuides,
  getSafaris,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "/",
    "/destinations",
    "/safaris",
    "/guides",
    "/accommodation",
    "/about",
    "/faqs",
    "/contact",
    "/plan-your-safari",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.8,
    })),
    ...getDestinations().map((d) => ({
      url: absoluteUrl(`/destinations/${d.slug}`),
      lastModified: now,
      priority: 0.7,
    })),
    ...getSafaris().map((s) => ({
      url: absoluteUrl(`/safaris/${s.slug}`),
      lastModified: now,
      priority: 0.7,
    })),
    ...getAccommodation().map((a) => ({
      url: absoluteUrl(`/accommodation/${a.slug}`),
      lastModified: now,
      priority: 0.6,
    })),
    ...getGuides().map((g) => ({
      url: absoluteUrl(`/guides/${g.slug}`),
      lastModified: new Date(g.publishedAt),
      priority: 0.6,
    })),
  ];
}
