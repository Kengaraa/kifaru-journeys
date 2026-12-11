"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SafariImage } from "@/components/ui/SafariImage";
import { whatsappUrl } from "@/config/site";
import { QuickSearch } from "./QuickSearch";

interface HeroProps {
  destinationOptions: { value: string; label: string }[];
  styleOptions: { value: string; label: string }[];
}

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export function Hero({ destinationOptions, styleOptions }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-950 text-ivory">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease }}
      >
        <SafariImage imageKey="hero" sizes="100vw" priority width={2400} />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/30 to-forest-950/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/70 via-forest-950/10 to-transparent" />

      <div className="container-page pb-8 pt-40 lg:pb-12">
        <div className="max-w-4xl">
          <motion.p {...rise(0.15)} className="flex items-center gap-2 text-[0.9375rem] text-ivory/85">
            <MapPin className="size-4 text-gold-400" aria-hidden="true" />
            Kenya, Tanzania and Zanzibar
          </motion.p>
          <motion.h1 {...rise(0.3)} className="type-hero mt-6">
            Meet East Africa at first light
          </motion.h1>
          <motion.p {...rise(0.5)} className="type-lead mt-7 max-w-xl text-ivory/85">
            Tailor-made safaris across the Masai Mara, Serengeti and Amboseli: dawn game drives,
            elephants beneath Kilimanjaro and quiet nights under canvas.
          </motion.p>
          <motion.div {...rise(0.65)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/safaris" size="lg">
              Explore Safaris
            </Button>
            <Button href="/plan-your-safari" size="lg" variant="outline-light">
              Plan Your Safari
            </Button>
          </motion.div>
        </div>

        <motion.div {...rise(0.85)}>
          <QuickSearch destinations={destinationOptions} styles={styleOptions} className="mt-12 lg:mt-16" />
          <p className="mt-4 text-sm text-ivory/70">
            Prefer to talk it through?{" "}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline decoration-gold-400 underline-offset-4 hover:text-gold-400"
            >
              Message us on WhatsApp
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

