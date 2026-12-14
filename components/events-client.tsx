"use client";

import * as React from "react";
import {
  Calendar,
  CheckCircle2,
  FileText,
  Images,
  MapPin,
  Users,
} from "lucide-react";
import type { EventItem, EventPhoto } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox, type LightboxItem } from "@/components/photo-lightbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const CATEGORIES = ["All", "Convention", "Academic", "Haritha", "Solidarity"] as const;

export function EventsClient({
  initialEvents,
}: {
  initialEvents: EventItem[];
}) {
  const [eventsList, setEventsList] = React.useState(initialEvents);
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [joinWing, setJoinWing] = React.useState("College Unit");
  const [category, setCategory] =
    React.useState<(typeof CATEGORIES)[number]>("All");

  const [lightboxItems, setLightboxItems] = React.useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    setEventsList(initialEvents);
  }, [initialEvents]);

  const visibleEvents = React.useMemo(() => {
    if (category === "All") return eventsList;
    return eventsList.filter((e) => e.category === category);
  }, [category, eventsList]);

  const openPhotoGallery = (photos: EventPhoto[], startIdx: number, eventTitle: string) => {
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
    <div className="min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#0b101b] px-5 py-14 text-white sm:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f5cf00]">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>District Conventions, Seminars &amp; Campaigns</span>
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            Events, Reports &amp; Photos
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Complete event cards detailing attendance, key resolutions, field outcomes, and click-to-zoom photo documentation from across Malappuram.
          </p>

          <div
            className="mt-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter events by category"
          >
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                type="button"
                variant={category === cat ? "default" : "outline"}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`h-auto rounded-full px-4 py-1.5 text-xs font-semibold ${
                  category === cat
                    ? "bg-[#f5cf00] text-[#0d1117] hover:bg-[#ffe033]"
                    : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-14 sm:px-8 lg:py-18">
        {visibleEvents.length === 0 ? (
          <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-12 text-center shadow-none">
            <p className="font-display text-xl font-bold">
              No events published yet
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Upcoming district conventions, reports, and event photographs will appear here soon.
            </p>
          </Card>
        ) : (
        visibleEvents.map((ev, evIdx) => (
          <Card
            key={ev.id}
            id={ev.id}
            className="msf-card gap-0 overflow-hidden rounded-3xl border-[var(--surface-border)] bg-[var(--surface-card)] py-0 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Visual Column */}
              <div className="relative aspect-[16/10] bg-[var(--surface-muted)] lg:col-span-5 lg:aspect-auto">
                <img
                  src={ev.imageSrc}
                  alt={ev.imageAlt}
                  loading={evIdx < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                  <Badge className="bg-[#f5cf00] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0d1117] hover:bg-[#f5cf00]">
                    {ev.category}
                  </Badge>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-white/90">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.venue}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.attendance}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Details, Full Event Report & Photo Strip */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-emerald)]">
                        {ev.tag} · {ev.report.coordinator}
                      </p>
                      <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {ev.title}
                      </h2>
                    </div>

                    <Button
                      type="button"
                      onClick={() => {
                        setJoinWing(ev.wing);
                        setJoinOpen(true);
                      }}
                      className="h-auto rounded-full bg-[#0f172a] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                    >
                      Join Programme
                    </Button>
                  </div>

                  {/* Inside Card: Event Report */}
                  <Card className="mt-5 gap-0 rounded-2xl border-[var(--surface-border)] bg-[var(--surface-bg)] p-5 shadow-none">
                    <h3 className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--brand-emerald)]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Event Report &amp; Key Outcomes</span>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {ev.report.overview}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {ev.report.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-xs font-medium text-[var(--ink-primary)] sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-emerald)]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  {/* Inside Card: Event Photos Strip */}
                  <div className="mt-5">
                    <div className="mb-2.5 flex items-center justify-between">
                      <h3 className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                        <Images className="h-4 w-4 text-[var(--brand-emerald)]" aria-hidden="true" />
                        <span>Event Photos ({ev.photos.length})</span>
                      </h3>
                      <span className="text-[11px] text-[var(--ink-secondary)]">
                        Click any photo to enlarge
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {ev.photos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => openPhotoGallery(ev.photos, idx, ev.title)}
                          className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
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
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )))}
      </main>

      <SiteFooter />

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
