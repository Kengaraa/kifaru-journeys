"use client";

import Image from "next/image";
import { useState } from "react";
import { Compass } from "lucide-react";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/cn";

interface SafariImageProps {
  imageKey: ImageKey;
  /** Overrides the registry alt text. Pass "" for purely decorative images. */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  width?: number;
}

/**
 * Fills its (relatively positioned) parent with a registry photo. If the photo
 * fails to load, a quiet tonal panel is shown instead of a broken-image icon.
 */
export function SafariImage({
  imageKey,
  alt,
  sizes,
  priority = false,
  className,
  width,
}: SafariImageProps) {
  const [failed, setFailed] = useState(false);
  const image = getImage(imageKey, width);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest-800 to-forest-950 text-forest-600"
      >
        <Compass className="size-10 opacity-60" strokeWidth={1.25} />
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      style={{ objectPosition: image.position }}
      className={cn("object-cover", className)}
    />
  );
}
