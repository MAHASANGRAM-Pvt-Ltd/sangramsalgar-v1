import portraitAsset from "@/assets/sangram-portrait.png.asset.json";
/**
 * Real photographs from AgriSmart fieldwork, civic-technology work and awards.
 *
 * HOW TO ADD PHOTOS
 * 1. Attach the images in chat (or drop them in the project), then upload each one
 *    so it gets a stable CDN URL.
 * 2. Add an entry below with the URL, a factual caption and the year.
 * Only real, verifiable photographs belong here — no stock substitutes.
 */
export type GalleryPhoto = {
  /** Absolute or CDN URL of the photograph. */
  src: string;
  /** Descriptive alt text (also used as the caption). */
  alt: string;
  /** Short context line, e.g. "AgriSmart field validation, Solapur". */
  caption: string;
  year?: string;
  /** Grouping used by the filter chips. */
  track: "AgriSmart" | "Civic & public service" | "Recognition";
  /** Portrait images get a taller tile in the mosaic. */
  orientation?: "landscape" | "portrait";
};

export const GALLERY: readonly GalleryPhoto[] = [
  {
    src: portraitAsset.url,
    alt: "Sangram Santosh Salgar at his desk as Founder & CEO of MAHASANGRAM",
    caption: "Founder & CEO, MAHASANGRAM — office portrait",
    year: "2026",
    track: "Civic & public service",
    orientation: "landscape",
  },
];


export const GALLERY_TRACKS = ["AgriSmart", "Civic & public service", "Recognition"] as const;
