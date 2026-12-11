import imageIndex from "./images.json";

/**
 * Photography registry.
 *
 * Every image on the site is referenced by key, never by URL, so swapping a
 * photo means editing one entry in images.json. The `id` is an Unsplash photo
 * id (images.unsplash.com/<id>). To use your own photography, replace the
 * helper below to point at your own CDN or /public folder.
 *
 * Run `npm run check:images` to confirm every photo still resolves.
 */
export type ImageKey = keyof typeof imageIndex;

export interface ResolvedImage {
  src: string;
  alt: string;
  position: string;
}

const UNSPLASH_BASE = "https://images.unsplash.com";

export function imageUrl(id: string, width = 2000) {
  return `${UNSPLASH_BASE}/${id}?auto=format&fit=crop&w=${width}`;
}

export function getImage(key: ImageKey, width = 2000): ResolvedImage {
  const entry = imageIndex[key];
  return {
    src: imageUrl(entry.id, width),
    alt: entry.alt,
    position: entry.position,
  };
}
