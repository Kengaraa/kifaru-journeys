"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { destinationCoordinates } from "@/data/destination-coordinates";
import { cn } from "@/lib/cn";
import type { Destination } from "@/types";

interface DestinationMapProps {
  destinations: Destination[];
  /** Slug of the destination to emphasise. */
  activeSlug?: string;
}

// Map bounds cover Kenya, northern Tanzania and Zanzibar.
const LNG_MIN = 33.5;
const LNG_MAX = 40.5;
const LAT_MAX = -0.5;
const LAT_MIN = -7;
const W = 700;
const H = 650;

const project = (lat: number, lng: number) => ({
  x: ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * W,
  y: ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * H,
});

/**
 * Schematic map of the safari circuit. Pins are accessible links; hovering or
 * focusing one shows a summary card. Positions are indicative, not survey data.
 */
export function DestinationMap({ destinations, activeSlug }: DestinationMapProps) {
  const [hovered, setHovered] = useState<string | undefined>(activeSlug);
  const pins = destinations.flatMap((d) => {
    const c = destinationCoordinates[d.slug];
    return c ? [{ d, ...project(c.lat, c.lng) }] : [];
  });
  const focus = pins.find((p) => p.d.slug === (hovered ?? activeSlug));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div className="relative overflow-hidden rounded-card border border-forest-900/10 bg-forest-900">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Map of safari destinations in Kenya and Tanzania" className="block h-auto w-full">
          <defs>
            <pattern id="map-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M50 0H0V50" fill="none" stroke="#ece7d5" strokeOpacity="0.07" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#map-grid)" />
          {/* Indian Ocean */}
          <path d={`M${W * 0.78} 0 Q${W * 0.9} ${H * 0.35} ${W * 0.84} ${H * 0.62} T${W} ${H} V0Z`} fill="#24513b" fillOpacity="0.35" />
          <text x={W * 0.9} y={H * 0.4} fill="#ece7d5" fillOpacity="0.45" fontSize="14" textAnchor="middle" fontStyle="italic">
            Indian Ocean
          </text>
          <text x={W * 0.12} y={H * 0.22} fill="#ece7d5" fillOpacity="0.35" fontSize="15" letterSpacing="4">
            KENYA
          </text>
          <text x={W * 0.12} y={H * 0.72} fill="#ece7d5" fillOpacity="0.35" fontSize="15" letterSpacing="4">
            TANZANIA
          </text>
          <path d={`M0 ${H * 0.425} L${W * 0.5} ${H * 0.425}`} stroke="#cfae6a" strokeOpacity="0.25" strokeDasharray="4 6" />

          {pins.map(({ d, x, y }) => {
            const active = d.slug === (hovered ?? activeSlug);
            return (
              <Link
                key={d.slug}
                href={`/destinations/${d.slug}`}
                aria-label={`${d.name}, ${d.country}`}
                onMouseEnter={() => setHovered(d.slug)}
                onFocus={() => setHovered(d.slug)}
                onMouseLeave={() => setHovered(activeSlug)}
                onBlur={() => setHovered(activeSlug)}
                className="outline-none [&:focus-visible>circle:last-of-type]:stroke-ivory"
              >
                <circle cx={x} cy={y} r={26} fill="transparent" />
                {active ? <circle cx={x} cy={y} r={16} fill="#cfae6a" fillOpacity="0.25" /> : null}
                <circle cx={x} cy={y} r={active ? 8 : 6} fill={active ? "#cfae6a" : "#f5f2e6"} stroke="#0b1a13" strokeWidth="2" className="transition-all duration-300" />
                <text
                  x={x + 14}
                  y={y + 5}
                  fontSize="15"
                  fill="#f5f2e6"
                  fillOpacity={active ? 1 : 0.8}
                  className="pointer-events-none select-none max-sm:hidden"
                  paintOrder="stroke"
                  stroke="#0b1a13"
                  strokeWidth="3"
                >
                  {d.name}
                </text>
              </Link>
            );
          })}
        </svg>
        <p className="absolute bottom-3 left-4 text-xs text-ivory/55">Schematic map, positions approximate</p>
      </div>

      <div aria-live="polite" className="min-h-[9rem]">
        {focus ? (
          <div className="rounded-card border border-forest-900/10 bg-paper p-6">
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-3.5 text-gold-600" aria-hidden="true" />
              {focus.d.location}
            </p>
            <h3 className="type-h3 mt-2 text-forest-950">{focus.d.name}</h3>
            <p className="mt-2 text-[0.9375rem] text-muted">{focus.d.tagline}</p>
            <p className="mt-3 text-sm text-forest-900">Best time: {focus.d.bestTime}</p>
            <Link href={`/destinations/${focus.d.slug}`} className="mt-4 inline-block text-[0.9375rem] font-medium text-forest-900 underline decoration-gold-500 underline-offset-4">
              Explore {focus.d.name}
            </Link>
          </div>
        ) : (
          <p className="text-muted">Select a pin to see where each park sits on the safari circuit.</p>
        )}
        <ul className="mt-5 flex flex-wrap gap-2 sm:hidden">
          {pins.map(({ d }) => (
            <li key={d.slug}>
              <Link href={`/destinations/${d.slug}`} className={cn("inline-flex h-11 items-center rounded-full border border-forest-900/20 px-4 text-sm text-forest-900")}>
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
