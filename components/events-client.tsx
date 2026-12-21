"use client";

import * as React from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  FileText,
  Images,
  MapPin,
  Users,
  X,
} from "lucide-react";
import type { EventItem, EventPhoto, GalleryFolder } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox, type LightboxItem } from "@/components/photo-lightbox";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export function EventsClient({
  initialEvents,
  galleryFolders = [],
}: {
  initialEvents: EventItem[];
  galleryFolders?: GalleryFolder[];
}) {
  const [eventsList, setEventsList] = React.useState(initialEvents);
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [joinWing, setJoinWing] = React.useState("College Unit");
  const [selectedEvent, setSelectedEvent] = React.useState<EventItem | null>(
    null,
  );

  const [lightboxItems, setLightboxItems] = React.useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    setEventsList(initialEvents);
  }, [initialEvents]);

  const visibleEvents = eventsList;

  const openPhotoGallery = (
    photos: EventPhoto[],
    startIdx: number,
    eventTitle: string,
  ) => {
    setLightboxItems(
      photos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        title: eventTitle,
        caption: p.caption,
      })),
    );
    setLightboxIndex(startIdx);
  };

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title="Events"
        subtitle="Explore the workshops, conventions, academic forums and solidarity programmes that bring msf Malappuram students together."
        heroImageSrc="/images/page-hero-banner.jpg"
        heroImageAlt="msf Malappuram Campus Express rally and student gathering"
        anchorLabel="browse events"
        anchorHref="#events-gatherings"
        links={[
          { label: "Events and gatherings", href: "#events-gatherings" },
          { label: "Reports and photos", href: "#event-reports" },
        ]}
      />

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        {/* Section 1: Editorial 3-Column Events Grid */}
        <section id="events-gatherings">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Events and gatherings
            </h2>
            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              <p className="max-w-xs text-xs leading-relaxed text-slate-500 sm:text-right">
                Open any event card to view full coordinator reports, resolutions, and event photographs.
              </p>
            </div>
          </div>

          {visibleEvents.length === 0 ? (
            <Card className="gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
              <p className="font-display text-xl font-bold text-[#0f172a]">
                No events published yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Upcoming district conventions, reports, and event photographs will appear here soon.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {visibleEvents.map((ev, evIdx) => {
                const shortAttendance =
                  ev.attendance.split(/\s+/)[0] || ev.attendance;
                const eventFolders = galleryFolders.filter(
                  (folder) =>
                    folder.eventIds?.includes(ev.id) || folder.eventId === ev.id,
                );
                return (
                  <Card
                    key={ev.id}
                    id={ev.id}
                    className="group gap-0 rounded-[30px] border border-slate-200/85 bg-white p-3 shadow-[0_14px_38px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(15,23,42,0.12)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#056037]"
                    >
                      {/* Top Rounded Hero Photo Frame */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-slate-900">
                        <img
                          src={ev.imageSrc}
                          alt={ev.imageAlt}
                          loading={evIdx < 6 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/25 to-transparent"
                        />

                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate font-display text-base leading-tight font-bold tracking-tight text-white drop-shadow-xs sm:text-lg">
                              {ev.title}
                            </h3>
                            <p className="mt-0.5 truncate text-[11px] font-medium text-white/75">
                              {ev.venue}
                            </p>
                          </div>

                          <span className="shrink-0 rounded-2xl border border-white/20 bg-white/18 px-3.5 py-2 text-[11px] font-semibold tracking-tight text-white backdrop-blur-md transition group-hover:bg-white/28">
                            Report
                          </span>
                        </div>
                      </div>

                      {/* Lower Info Section */}
                      <div className="w-full px-2 pt-4 pb-1.5">
                        <p className="truncate font-display text-sm font-bold text-[#0f172a]">
                          {ev.category}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] font-medium text-slate-400">
                          {ev.report.coordinator || ev.tag}
                        </p>

                        <div className="my-3 h-px w-full bg-slate-100" />

                        <div className="grid grid-cols-3 gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold tracking-tight text-[#0f172a]">
                              {ev.date}
                            </p>
                            <p className="text-[10px] font-medium text-slate-400">
                              Date
                            </p>
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold tracking-tight text-[#0f172a]">
                              {shortAttendance}
                            </p>
                            <p className="text-[10px] font-medium text-slate-400">
                              Attendance
                            </p>
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold tracking-tight text-[#0f172a]">
                              {ev.photos.length}
                            </p>
                            <p className="text-[10px] font-medium text-slate-400">
                              {ev.photos.length === 1 ? "Photo" : "Photos"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                    {eventFolders.length > 0 && (
                      <div className="flex flex-wrap gap-2 px-2 pb-1 pt-2">
                        {eventFolders.map((folder) => (
                          <Link
                            key={folder.id}
                            href={`/gallery?folder=${encodeURIComponent(folder.id)}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-[#056037] transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056037]"
                          >
                            <Images className="h-3.5 w-3.5" aria-hidden="true" />
                            View more photos
                          </Link>
                        ))}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        {visibleEvents.length > 0 && (
          <>
            <Separator className="my-14 bg-slate-200 lg:my-18" />

            {/* Section 2: Full Reports & Photo Archives */}
            <section id="event-reports">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
                  Reports &amp; photo documentation
                </h2>
                <p className="max-w-xs text-xs leading-relaxed text-slate-500">
                  Detailed outcomes, student attendance, and click-to-enlarge documentation from across Malappuram.
                </p>
              </div>

              <div className="space-y-8">
                {visibleEvents.map((ev) => {
                  const eventFolders = galleryFolders.filter(
                    (folder) =>
                      folder.eventIds?.includes(ev.id) || folder.eventId === ev.id,
                  );
                  return (
                  <Card
                    key={`${ev.id}-report`}
                    className="gap-5 rounded-2xl border-slate-200 bg-white p-6 shadow-none sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className="bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#056037] hover:bg-slate-100">
                            {ev.category}
                          </Badge>
                          <span className="font-mono text-[11px] text-slate-500">
                            {ev.tag} · {ev.report.coordinator}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl">
                          {ev.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#056037]" aria-hidden="true" />
                            {ev.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#056037]" aria-hidden="true" />
                            {ev.venue}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-[#056037]" aria-hidden="true" />
                            {ev.attendance}
                          </span>
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={() => {
                          setJoinWing(ev.wing);
                          setJoinOpen(true);
                        }}
                        className="h-auto rounded-full bg-[#0f172a] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e293b]"
                      >
                        Join Programme
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="space-y-3 lg:col-span-7">
                        <h4 className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#056037]">
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>Event Report &amp; Key Outcomes</span>
                        </h4>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {ev.report.overview}
                        </p>
                        <ul className="space-y-2 pt-1">
                          {ev.report.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-xs font-medium text-[#0f172a] sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#056037]"
                                aria-hidden="true"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="mb-2.5 flex items-center justify-between">
                          <h4 className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                            <Images className="h-4 w-4 text-[#056037]" aria-hidden="true" />
                            <span>Photos ({ev.photos.length})</span>
                          </h4>
                          <span className="text-[11px] text-slate-400">
                            Tap to enlarge
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
                          {ev.photos.map((photo, idx) => (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() =>
                                openPhotoGallery(ev.photos, idx, ev.title)
                              }
                              className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056037]"
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <span className="sr-only">{photo.caption}</span>
                            </button>
                          ))}
                        </div>
                        {eventFolders.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {eventFolders.map((folder) => (
                              <Button
                                key={folder.id}
                                asChild
                                variant="outline"
                                className="h-auto rounded-full border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#056037] hover:bg-emerald-50"
                              >
                                <Link href={`/gallery?folder=${encodeURIComponent(folder.id)}`}>
                                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                                  View more photos
                                  {eventFolders.length > 1 ? ` · ${folder.name}` : ""}
                                </Link>
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </main>

      <SiteFooter />

      {/* Event Quick Report Dialog */}
      <Dialog
        open={Boolean(selectedEvent)}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="w-full max-w-2xl gap-0 overflow-hidden rounded-3xl border-slate-200 bg-white p-0 text-[#0f172a] shadow-2xl sm:max-w-2xl"
        >
          {selectedEvent && (
            <div className="max-h-[85dvh] overflow-y-auto">
              <div className="relative aspect-[16/9] w-full bg-slate-100">
                <img
                  src={selectedEvent.imageSrc}
                  alt={selectedEvent.imageAlt}
                  className="h-full w-full object-cover"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close event report"
                  className="absolute top-4 right-4 rounded-full border-white/30 bg-black/60 text-white hover:bg-black/80 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="space-y-5 p-6">
                <DialogHeader className="text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-[#f5cf00] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0f172a] hover:bg-[#f5cf00]">
                      {selectedEvent.category}
                    </Badge>
                    <span className="font-mono text-xs text-slate-500">
                      {selectedEvent.date} · {selectedEvent.venue}
                    </span>
                  </div>
                  <DialogTitle className="mt-2 font-display text-2xl font-extrabold tracking-tight">
                    {selectedEvent.title}
                  </DialogTitle>
                </DialogHeader>

                <p className="text-sm leading-relaxed text-slate-600">
                  {selectedEvent.report.overview || selectedEvent.subtitle}
                </p>

                <ul className="space-y-2">
                  {selectedEvent.report.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-xs font-medium text-[#0f172a]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#056037]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {selectedEvent.photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {selectedEvent.photos.map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() =>
                          openPhotoGallery(
                            selectedEvent.photos,
                            idx,
                            selectedEvent.title,
                          )
                        }
                        className="group relative aspect-[16/10] overflow-hidden rounded-lg bg-slate-100"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {galleryFolders
                  .filter(
                    (folder) =>
                      folder.eventIds?.includes(selectedEvent.id) ||
                      folder.eventId === selectedEvent.id,
                  )
                  .map((folder) => (
                    <Button
                      key={folder.id}
                      asChild
                      variant="outline"
                      className="h-auto rounded-full border-slate-300 px-4 py-2 text-xs font-bold text-[#056037] hover:bg-emerald-50"
                    >
                      <Link href={`/gallery?folder=${encodeURIComponent(folder.id)}`}>
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        View more photos
                      </Link>
                    </Button>
                  ))}

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono text-xs text-slate-500">
                    {selectedEvent.attendance}
                  </span>
                  <Button
                    type="button"
                    onClick={() => {
                      const wing = selectedEvent.wing;
                      setSelectedEvent(null);
                      setJoinWing(wing);
                      setJoinOpen(true);
                    }}
                    className="h-auto rounded-full bg-[#056037] px-5 py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
                  >
                    Join Programme
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <PhotoLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultWing={joinWing}
      />
    </div>
  );
}
