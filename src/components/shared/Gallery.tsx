"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SafariImage } from "@/components/ui/SafariImage";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/cn";

interface GalleryProps {
  images: ImageKey[];
  /** Used in accessible labels, e.g. "Masai Mara". */
  label: string;
}

const navButton =
  "flex size-12 items-center justify-center rounded-full bg-ivory/90 text-forest-950 shadow-soft transition-colors duration-300 hover:bg-white focus-visible:outline-2";

/**
 * Carousel with thumbnails and a full-screen lightbox. The lightbox uses the
 * native <dialog> element, which supplies focus trapping and Escape handling.
 */
export function Gallery({ images, label }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;

  const go = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (count === 0) return null;
  const current = getImage(images[index]);

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${label} photo gallery`}>
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-card bg-forest-900 sm:aspect-[16/10]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <SafariImage
          key={images[index]}
          imageKey={images[index]}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="animate-[galleryFade_0.5s_ease-out]"
        />
        <button
          ref={openerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`View photo ${index + 1} of ${count} full screen`}
          className="absolute inset-0 cursor-zoom-in"
        />
        <span className="pointer-events-none absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-ivory/90 text-forest-950">
          <Expand className="size-4" aria-hidden="true" />
        </span>
        {count > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(navButton, "absolute left-4 top-1/2 -translate-y-1/2")}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(navButton, "absolute right-4 top-1/2 -translate-y-1/2")}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
        <p className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-forest-950/80 to-transparent px-5 pb-4 pt-12 text-sm text-ivory" aria-live="polite">
          {current.alt}
          <span className="ml-3 text-ivory/70">{index + 1} / {count}</span>
        </p>
      </div>

      {count > 1 ? (
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {images.map((key, i) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}: ${getImage(key).alt}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-[3/2] w-full overflow-hidden rounded-field bg-forest-900 outline-offset-2 transition-opacity duration-300",
                  i === index ? "ring-2 ring-gold-500" : "opacity-70 hover:opacity-100",
                )}
              >
                <SafariImage imageKey={key} alt="" sizes="20vw" width={600} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-label={`${label} photo viewer`}
        onClose={() => {
          setOpen(false);
          openerRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className="m-0 size-full max-h-none max-w-none bg-forest-950/95 p-0 text-ivory backdrop:bg-forest-950"
      >
        {open ? (
          <div className="relative flex h-full flex-col" onTouchStart={(e) => (touchX.current = e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
            <div className="flex items-center justify-between px-5 py-4">
              <p className="text-sm text-ivory/80" aria-live="polite">
                {label}, photo {index + 1} of {count}
              </p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close photo viewer" className="flex size-12 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative mx-4 mb-4 flex-1 sm:mx-12 sm:mb-8">
              <SafariImage key={`lb-${images[index]}`} imageKey={images[index]} sizes="100vw" className="!object-contain animate-[galleryFade_0.4s_ease-out]" />
            </div>
            <p className="px-5 pb-6 text-center text-sm text-ivory/80">{current.alt}</p>
            {count > 1 ? (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(navButton, "absolute left-3 top-1/2 -translate-y-1/2 sm:left-6")}>
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(navButton, "absolute right-3 top-1/2 -translate-y-1/2 sm:right-6")}>
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
