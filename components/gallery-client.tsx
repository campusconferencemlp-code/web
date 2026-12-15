"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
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
import { EditorialPageHero } from "@/components/editorial-page-hero";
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

  const activeCover = activeFolder
    ? activeFolder.coverSrc || visiblePhotos[0]?.src
    : "/images/page-hero-banner.jpg";

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title={activeFolder ? activeFolder.name : "Gallery"}
        subtitle={
          activeFolder
            ? activeFolder.description ||
            `${activeFolder.location || "Malappuram"} · ${activeFolder.date || ""}`
            : "Browse organized event folders, campus drives, conferences, and photographic archives from across Malappuram."
        }
        heroImageSrc={activeCover || "/images/page-hero-banner.jpg"}
        heroImageAlt={activeFolder ? activeFolder.name : "MSF Malappuram photo gallery"}
        anchorLabel={activeFolder ? "view photographs" : "browse collections"}
        anchorHref="#gallery-content"
        links={
          activeFolder
            ? [{ label: "Photographs", href: "#gallery-content", active: true }]
            : [
              {
                label: `Collections (${foldersList.length})`,
                onClick: () => {
                  setViewMode("folders");
                  setLightboxIdx(null);
                },
                active: viewMode === "folders",
              },
              {
                label: `All photographs (${photosList.length})`,
                onClick: () => {
                  setViewMode("all");
                  setLightboxIdx(null);
                },
                active: viewMode === "all",
              },
            ]
        }
        subBarRight={
          activeFolder ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setActiveFolderId(null);
                setViewMode("folders");
                setLightboxIdx(null);
              }}
              className="h-auto rounded-full border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Folders</span>
            </Button>
          ) : (
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant={viewMode === "folders" ? "default" : "ghost"}
                onClick={() => {
                  setViewMode("folders");
                  setLightboxIdx(null);
                }}
                className={`h-auto rounded-full px-3 py-1 text-[11px] font-semibold ${viewMode === "folders"
                  ? "bg-[#0f172a] text-white hover:bg-[#1e293b]"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <FolderOpen className="h-3 w-3" aria-hidden="true" />
                <span>Folders</span>
              </Button>
              <Button
                type="button"
                variant={viewMode === "all" ? "default" : "ghost"}
                onClick={() => {
                  setViewMode("all");
                  setLightboxIdx(null);
                }}
                className={`h-auto rounded-full px-3 py-1 text-[11px] font-semibold ${viewMode === "all"
                  ? "bg-[#0f172a] text-white hover:bg-[#1e293b]"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <Images className="h-3 w-3" aria-hidden="true" />
                <span>All Photos</span>
              </Button>
            </div>
          )
        }
      />

      <main id="gallery-content" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
            {activeFolder
              ? `${activeFolder.name} (${visiblePhotos.length})`
              : viewMode === "folders"
                ? "Collections & albums"
                : `All photographs (${visiblePhotos.length})`}
          </h2>
          <p className="max-w-xs text-xs leading-relaxed text-slate-500">
            {activeFolder
              ? `${activeFolder.location || "Malappuram"} · Click any photograph to open the full-screen viewer.`
              : viewMode === "folders"
                ? "Select an event folder to explore full collections and photographic sets."
                : "Click any photograph below to open the full-screen lightbox viewer."}
          </p>
        </div>

        {/* View 1: Organized Folders Grid */}
        {!activeFolder && viewMode === "folders" ? (
          foldersList.length === 0 ? (
            <Card className="gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
              <Folder className="mx-auto h-10 w-10 text-[#056037] opacity-75" />
              <p className="mt-3 font-display text-xl font-bold text-[#0f172a]">
                No gallery folders created yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Organized event folders and photo collections will appear here soon.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {foldersList.map((folder, idx) => {
                const items = photosByFolder.get(folder.id) ?? [];
                const cover = folder.coverSrc || items[0]?.src;
                return (
                  <Card
                    key={folder.id}
                    className="group gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-5 shadow-none"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFolderId(folder.id);
                        setLightboxIdx(null);
                      }}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#056037]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                        {cover ? (
                          <img
                            src={cover}
                            alt={folder.name}
                            loading={idx < 6 ? "eager" : "lazy"}
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                            <Folder className="h-9 w-9 opacity-50" />
                            <span className="font-mono text-[11px]">
                              Empty Folder
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-3.5 flex w-full items-start justify-between gap-3">
                        <h3 className="font-display text-lg leading-snug font-bold tracking-tight text-[#0f172a] group-hover:text-[#056037] sm:text-xl">
                          {folder.name}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#1d63dc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      {folder.description && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 line-clamp-2">
                          {folder.description}
                        </p>
                      )}

                      <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#056037]" aria-hidden="true" />
                          {folder.location || "Malappuram"} · {items.length}{" "}
                          {items.length === 1 ? "photo" : "photos"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {folder.date || "2026"}
                        </span>
                      </div>
                    </button>
                  </Card>
                );
              })}
            </div>
          )
        ) : visiblePhotos.length === 0 ? (
          <Card className="gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
            <p className="font-display text-xl font-bold text-[#0f172a]">
              {activeFolder
                ? `No photos uploaded inside "${activeFolder.name}" yet`
                : "No gallery photographs added yet"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Photographs for this collection will appear here soon.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <Card
                key={photo.id}
                className="group gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-4 shadow-none"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#056037]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading={idx < 6 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin
                        className="h-3 w-3 text-[#056037]"
                        aria-hidden="true"
                      />
                      {photo.location}
                    </span>
                    <span>{photo.date}</span>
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
