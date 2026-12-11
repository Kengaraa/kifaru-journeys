"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  const hasSamples = items.some((item) => item.isSample);

  const go = (direction: 1 | -1) =>
    setIndex((value) => (value + direction + items.length) % items.length);

  return (
    <section
      className="section-pad bg-forest-800 text-ivory"
      aria-roledescription="carousel"
      aria-label="Guest reviews"
    >
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <Quote className="size-10 text-gold-400" strokeWidth={1.25} aria-hidden="true" />

          <div aria-live="polite" className="mt-8 min-h-[16rem] sm:min-h-[13rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}`}
              >
                <blockquote className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-light leading-[1.2] tracking-[-0.015em]">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-8 text-ivory/75">
                  <span className="font-medium text-ivory">{current.name}</span>
                  <span className="block text-sm">{current.trip}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-ivory/15 pt-6">
            <p className="text-sm text-ivory/70">
              {index + 1} of {items.length}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="flex size-12 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-forest-950"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="flex size-12 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-forest-950"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {hasSamples ? (
            <p className="mt-8 text-sm text-ivory/55">
              Sample reviews shown for layout. Replace them with verified guest feedback before
              launch.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
