"use client";

import * as React from "react";
import { Images, MapPin } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox } from "@/components/photo-lightbox";

const ALBUMS = [
  "All",
  "Conventions",
  "Campuses",
  "Haritha",
  "Sahapadi",
  "Units",
] as const;

export default function GalleryPage() {
  const [photosList, setPhotosList] = React.useState(GALLERY_PHOTOS);
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [album, setAlbum] = React.useState<(typeof ALBUMS)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((cms) => {
        if (active && Array.isArray(cms?.gallery)) {
          setPhotosList(cms.gallery);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visiblePhotos = React.useMemo(() => {
    if (album === "All") return photosList;
    return photosList.filter((p) => p.album === album);
  }, [album, photosList]);

  const lightboxItems = React.useMemo(
    () =>
      visiblePhotos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        title: p.title,
        caption: `${p.location} · ${p.date}`,
      })),
    [visiblePhotos],
  );

  return (
    <div className="min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      {/* Header */}
      <section className="border-b border-white/10 bg-[#0b101b] px-5 py-14 text-white sm:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f5cf00]">
            <Images className="h-4 w-4" aria-hidden="true" />
            <span>Visual Archive</span>
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            District Photo Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Moments from conventions, Haritha leadership summits, Sahapadi relief drives, and constituency unit conferences across Malappuram.
          </p>

          <div
            className="mt-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter gallery by album"
          >
            {ALBUMS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={album === item}
                onClick={() => {
                  setAlbum(item);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  album === item
                    ? "bg-[#f5cf00] text-[#0d1117]"
                    : "border border-white/20 bg-white/5 text-white/80 hover:bg-white/15"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-18">
        {visiblePhotos.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-12 text-center">
            <p className="font-display text-xl font-bold">
              No gallery photographs added yet
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Upload photos by album in the Admin Portal to populate the archive.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="msf-card group flex flex-col overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-3 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00]">
                  {photo.album}
                </span>
              </div>

              <div className="px-2 pt-3.5 pb-1.5">
                <h2 className="text-xl font-bold tracking-tight">
                  {photo.title}
                </h2>
                <div className="mt-2 flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[var(--brand-emerald)]" aria-hidden="true" />
                    {photo.location}
                  </span>
                  <span>{photo.date}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
        )}
      </main>

      <SiteFooter />

      <PhotoLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />

      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}
