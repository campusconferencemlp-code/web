"use client";

import * as React from "react";
import {
  ArrowLeft,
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

  React.useEffect(() => {
    const requestedFolder = new URLSearchParams(window.location.search).get("folder");
    if (requestedFolder && initialFolders.some((folder) => folder.id === requestedFolder)) {
      setActiveFolderId(requestedFolder);
      setViewMode("folders");
    }
  }, [initialFolders]);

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
        heroImageAlt={activeFolder ? activeFolder.name : "msf Malappuram photo gallery"}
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
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {foldersList.map((folder, idx) => {
                const items = photosByFolder.get(folder.id) ?? [];
                const cover = folder.coverSrc || items[0]?.src;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => {
                      setActiveFolderId(folder.id);
                      setLightboxIdx(null);
                    }}
                    className="group flex flex-col rounded-[34px] border border-slate-200/85 bg-gradient-to-b from-white to-[#f6f7f8] p-3.5 text-left shadow-[0_14px_34px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.9)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_46px_rgba(15,23,42,0.11)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#056037]"
                  >
                    {/* Tactile Gloss-Edge Image Window */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-slate-900 shadow-[0_10px_22px_rgba(15,23,42,0.16)]">
                      {cover ? (
                        <img
                          src={cover}
                          alt={folder.name}
                          loading={idx < 6 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 text-white/70">
                          <Folder className="h-9 w-9 opacity-60" />
                          <span className="font-mono text-[11px]">
                            Empty Folder
                          </span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[26px] shadow-[inset_0_2px_8px_rgba(255,255,255,0.34),inset_0_-14px_22px_rgba(0,0,0,0.32)]"
                      />
                    </div>

                    {/* Minimal Editorial Lower Block */}
                    <div className="px-2.5 pt-5 pb-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#98a2b3]">
                        {`Folder ${String(idx + 1).padStart(2, "0")} · ${items.length} ${items.length === 1 ? "Photo" : "Photos"}`}
                      </p>

                      <h3 className="mt-2.5 font-display text-[1.12rem] leading-[1.35] font-semibold tracking-[-0.02em] sm:text-[1.18rem]">
                        <span className="text-[#141414]">{folder.name}</span>{" "}
                        {folder.description ? (
                          <span className="text-[#7a828e]">
                            — {folder.description}{" "}
                          </span>
                        ) : (
                          <span className="text-[#7a828e]">
                            from {folder.location || "Malappuram"},{" "}
                          </span>
                        )}
                        <span className="text-[#141414]">
                          {folder.date || "2026"}.
                        </span>
                      </h3>
                    </div>
                  </button>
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
