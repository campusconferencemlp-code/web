"use client";

import * as React from "react";
import {
  ArrowLeft,
  Calendar,
  Folder,
  FolderOpen,
  Images,
  MapPin,
} from "lucide-react";
import type { GalleryFolder, GalleryPhoto } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function GalleryClient({
  initialFolders,
  initialPhotos,
}: {
  initialFolders: GalleryFolder[];
  initialPhotos: GalleryPhoto[];
}) {
  const [foldersList, setFoldersList] = React.useState(initialFolders);
  const [photosList, setPhotosList] = React.useState(initialPhotos);
  const [joinOpen, setJoinOpen] = React.useState(false);

  const [viewMode, setViewMode] = React.useState<"folders" | "all">(
    initialFolders.length > 0 ? "folders" : "all",
  );
  const [activeFolderId, setActiveFolderId] = React.useState<string | null>(
    null,
  );
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    setFoldersList(initialFolders);
    setPhotosList(initialPhotos);
    if (initialFolders.length > 0 && viewMode === "all" && !activeFolderId) {
      setViewMode("folders");
    }
  }, [initialFolders, initialPhotos, viewMode, activeFolderId]);

  const activeFolder = React.useMemo(
    () => foldersList.find((f) => f.id === activeFolderId) ?? null,
    [foldersList, activeFolderId],
  );

  const photosByFolder = React.useMemo(() => {
    const map = new Map<string, GalleryPhoto[]>();
    for (const f of foldersList) map.set(f.id, []);
    for (const p of photosList) {
      if (p.folderId && map.has(p.folderId)) {
        map.get(p.folderId)!.push(p);
      } else {
        const byName = foldersList.find(
          (f) => f.name.toLowerCase() === p.album.toLowerCase(),
        );
        if (byName) {
          map.get(byName.id)!.push(p);
        }
      }
    }
    return map;
  }, [foldersList, photosList]);

  const visiblePhotos = React.useMemo(() => {
    if (activeFolder) {
      return photosByFolder.get(activeFolder.id) ?? [];
    }
    return photosList;
  }, [activeFolder, photosByFolder, photosList]);

  const lightboxItems = React.useMemo(
    () =>
      visiblePhotos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        title: activeFolder ? activeFolder.name : p.album,
        caption: `${p.location} · ${p.date}`,
      })),
    [activeFolder, visiblePhotos],
  );

  return (
    <div className="min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      {/* Header */}
      <section className="border-b border-white/10 bg-[#0b101b] px-5 py-14 text-white sm:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f5cf00]">
            <Images className="h-4 w-4" aria-hidden="true" />
            <span>Organized Event Folders &amp; Photo Archive</span>
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            {activeFolder ? activeFolder.name : "District Photo Gallery"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {activeFolder
              ? activeFolder.description ||
                `${activeFolder.location || "Malappuram"} · ${activeFolder.date || ""}`
              : "Browse event folders, conventions, campus drives, and unit celebrations organized by programme."}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {activeFolder ? (
              <Button
                type="button"
                onClick={() => {
                  setActiveFolderId(null);
                  setViewMode("folders");
                  setLightboxIdx(null);
                }}
                className="h-auto rounded-full bg-[#f5cf00] px-4 py-2 text-xs font-bold text-[#0d1117] hover:bg-[#ffe033]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Folders</span>
              </Button>
            ) : (
              <>
                <Button
                  type="button"
                  variant={viewMode === "folders" ? "default" : "outline"}
                  aria-pressed={viewMode === "folders"}
                  onClick={() => {
                    setViewMode("folders");
                    setLightboxIdx(null);
                  }}
                  className={`h-auto rounded-full px-4 py-1.5 text-xs font-semibold ${
                    viewMode === "folders"
                      ? "bg-[#f5cf00] text-[#0d1117] hover:bg-[#ffe033]"
                      : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  <span>Folders ({foldersList.length})</span>
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "all" ? "default" : "outline"}
                  aria-pressed={viewMode === "all"}
                  onClick={() => {
                    setViewMode("all");
                    setLightboxIdx(null);
                  }}
                  className={`h-auto rounded-full px-4 py-1.5 text-xs font-semibold ${
                    viewMode === "all"
                      ? "bg-[#f5cf00] text-[#0d1117] hover:bg-[#ffe033]"
                      : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <Images className="h-3.5 w-3.5" />
                  <span>All Photos ({photosList.length})</span>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-18">
        {/* View 1: Organized Folders Grid */}
        {!activeFolder && viewMode === "folders" ? (
          foldersList.length === 0 ? (
            <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-12 text-center shadow-none">
              <Folder className="mx-auto h-10 w-10 text-[var(--brand-emerald)] opacity-75" />
              <p className="mt-3 font-display text-xl font-bold">
                No gallery folders created yet
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                Create a folder or event in Admin Gallery Manager and upload photos inside it.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {foldersList.map((folder, idx) => {
                const items = photosByFolder.get(folder.id) ?? [];
                const cover = folder.coverSrc || items[0]?.src;
                return (
                  <Card
                    key={folder.id}
                    className="msf-card group gap-0 overflow-hidden rounded-3xl border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs transition hover:-translate-y-1 hover:border-[var(--brand-emerald)] hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFolderId(folder.id);
                        setLightboxIdx(null);
                      }}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                        {cover ? (
                          <img
                            src={cover}
                            alt={folder.name}
                            loading={idx < 6 ? "eager" : "lazy"}
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[var(--ink-secondary)]">
                            <Folder className="h-10 w-10 opacity-50" />
                            <span className="font-mono text-[11px]">
                              Empty Folder
                            </span>
                          </div>
                        )}
                        <Badge className="absolute top-3 left-3 bg-[#0b101b]/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f5cf00] hover:bg-[#0b101b]/85">
                          <FolderOpen className="h-3 w-3" />
                          <span>
                            {items.length} {items.length === 1 ? "Photo" : "Photos"}
                          </span>
                        </Badge>
                      </div>

                      <div className="w-full px-2 pt-4 pb-1.5">
                        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--brand-emerald)]">
                          {folder.name}
                        </h2>
                        {folder.description && (
                          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
                            {folder.description}
                          </p>
                        )}
                        <div className="mt-3 flex items-center justify-between border-t border-[var(--surface-border)] pt-2.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[var(--brand-emerald)]" />
                            {folder.location || "Malappuram"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {folder.date || "2026"}
                          </span>
                        </div>
                      </div>
                    </button>
                  </Card>
                );
              })}
            </div>
          )
        ) : visiblePhotos.length === 0 ? (
          <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-12 text-center shadow-none">
            <p className="font-display text-xl font-bold">
              {activeFolder
                ? `No photos uploaded inside "${activeFolder.name}" yet`
                : "No gallery photographs added yet"}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Upload photos into this folder through the Admin Gallery Manager.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <Card
                key={photo.id}
                className="msf-card group gap-0 overflow-hidden rounded-3xl border-[var(--surface-border)] bg-[var(--surface-card)] p-3 shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--brand-emerald)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading={idx < 6 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <Badge className="absolute top-3 left-3 bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00] hover:bg-[#0b101b]/80">
                      {photo.album}
                    </Badge>
                  </div>

                  <div className="w-full px-2 pt-3 pb-1">
                    <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          className="h-3.5 w-3.5 text-[var(--brand-emerald)]"
                          aria-hidden="true"
                        />
                        {photo.location}
                      </span>
                      <span>{photo.date}</span>
                    </div>
                  </div>
                </button>
              </Card>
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
