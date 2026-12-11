"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Check } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import type { ImageKey } from "@/data/images";

export interface ParkSummary {
  slug: string;
  name: string;
  country: string;
  tagline: string;
  bestTime: string;
  highlights: string[];
  wildlife: string[];
  image: ImageKey;
}

export function ParksExplorer({ parks }: { parks: ParkSummary[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const park = parks[active];

  const focusTab = (index: number) => {
    const next = (index + parks.length) % parks.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(parks.length - 1);
        break;
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <div
        role="tablist"
        aria-label="National parks and reserves"
        aria-orientation="vertical"
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {parks.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              type="button"
              id={`park-tab-${item.slug}`}
              aria-selected={selected}
              aria-controls="park-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "shrink-0 rounded-full px-5 py-3 text-left transition-colors duration-300 lg:rounded-field lg:px-5 lg:py-4",
                selected
                  ? "bg-forest-900 text-ivory"
                  : "text-forest-900 hover:bg-forest-900/8",
              )}
            >
              <span className="block font-display text-xl leading-tight">{item.name}</span>
              <span className={cn("hidden text-sm lg:block", selected ? "text-ivory/70" : "text-muted")}>
                {item.country}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="park-panel"
        aria-labelledby={`park-tab-${park.slug}`}
        className="overflow-hidden rounded-card border border-forest-900/10 bg-paper"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={park.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-[1fr_1.1fr]"
          >
            <div className="relative min-h-[18rem] bg-forest-900 md:min-h-full">
              <SafariImage
                imageKey={park.image}
                alt={`${park.name}, ${park.country}`}
                sizes="(min-width: 1024px) 28rem, (min-width: 768px) 40vw, 100vw"
                width={1400}
              />
            </div>

            <div className="p-7 sm:p-10">
              <p className="text-sm font-medium text-gold-600">{park.country}</p>
              <h3 className="type-h2 mt-2 text-forest-950">{park.name}</h3>
              <p className="mt-4 text-muted">{park.tagline}</p>

              <p className="mt-6 flex items-center gap-2.5 text-forest-900">
                <Calendar className="size-4 text-gold-600" aria-hidden="true" />
                <span>
                  <span className="font-medium">Best time:</span> {park.bestTime}
                </span>
              </p>

              <ul className="mt-6 space-y-2.5">
                {park.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-forest-900">
                    <Check className="mt-1 size-4 shrink-0 text-gold-600" aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-sm font-medium text-forest-950">Wildlife you may see</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {park.wildlife.slice(0, 6).map((animal) => (
                  <li
                    key={animal}
                    className="rounded-full bg-forest-900/8 px-3.5 py-1 text-sm text-forest-900"
                  >
                    {animal}
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <TextLink href={`/destinations/${park.slug}`}>Explore {park.name}</TextLink>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
