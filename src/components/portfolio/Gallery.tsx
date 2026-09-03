import { useEffect, useState } from "react";
import { GALLERY, GALLERY_TRACKS, type GalleryPhoto } from "@/lib/gallery";
import { Reveal, Section, SectionHeading } from "./primitives";

function Lightbox({ photo, onClose }: { photo: GalleryPhoto; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
      className="fixed inset-0 z-100 grid place-items-center bg-background/85 p-4 backdrop-blur-md"
      style={{ animation: "fade-rise 0.35s ease-out both" }}
    >
      <figure className="panel max-h-full w-full max-w-3xl overflow-hidden p-3" onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} className="max-h-[70vh] w-full rounded-xl object-contain" />
        <figcaption className="flex items-baseline justify-between gap-4 px-2 pt-4 pb-1 text-sm">
          <span>{photo.caption}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{photo.year}</span>
        </figcaption>
      </figure>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        className="absolute top-5 right-5 rounded-full border border-border-strong px-4 py-2 text-xs font-semibold transition-colors hover:border-accent/60 hover:text-accent"
      >
        Close
      </button>
    </div>
  );
}

export function Gallery() {
  const [track, setTrack] = useState<string>("All");
  const [active, setActive] = useState<GalleryPhoto | null>(null);

  const photos = track === "All" ? GALLERY : GALLERY.filter((p) => p.track === track);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Photo gallery"
        title="Fieldwork, civic technology and recognition — in photographs."
        lead="Moments from AgriSmart field validation, public-service collaborations and award ceremonies."
      />

      {GALLERY.length === 0 ? (
        <Reveal className="panel mt-12 p-8 md:p-10">
          <p className="text-sm leading-relaxed text-muted-foreground">
            The gallery is wired and ready — it renders as an animated mosaic with filters and a full-screen viewer as
            soon as real photographs are added. Attach your AgriSmart field photos, civic-work photos and award photos
            in chat and they will appear here with captions; no stock imagery is used in their place.
          </p>
          <div aria-hidden className="mt-8 grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="aspect-4/3 rounded-xl border border-dashed border-border-strong bg-surface-2/60"
                style={{ animation: `float-soft ${6 + i}s ease-in-out infinite` }}
              />
            ))}
          </div>
        </Reveal>
      ) : (
        <>
          <Reveal delay={80} className="mt-10 flex flex-wrap gap-2">
            {["All", ...GALLERY_TRACKS].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={track === t}
                onClick={() => setTrack(t)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  track === t
                    ? "border-accent/50 bg-accent-soft text-accent"
                    : "border-border text-muted-foreground hover:border-accent/40"
                }`}
              >
                {t}
              </button>
            ))}
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((p, i) => (
              <Reveal
                as="li"
                key={p.src}
                delay={i * 70}
                className={p.orientation === "portrait" ? "sm:row-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="panel lift group block w-full overflow-hidden p-2 text-left"
                >
                  <span
                    className={`relative block overflow-hidden rounded-xl bg-surface-2 ${
                      p.orientation === "portrait" ? "aspect-4/5" : "aspect-4/3"
                    }`}
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden
                      className="sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 rotate-12 bg-linear-to-r from-transparent via-foreground/10 to-transparent"
                    />
                  </span>
                  <span className="flex items-baseline justify-between gap-3 px-2 pt-3 pb-1">
                    <span className="text-sm leading-snug">{p.caption}</span>
                    <span className="shrink-0 text-[0.68rem] text-accent">{p.year}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </>
      )}

      {active ? <Lightbox photo={active} onClose={() => setActive(null)} /> : null}
    </Section>
  );
}
