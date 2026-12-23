"use client";

import * as React from "react";
import {
  Activity,
  ArrowUpRight,
  Calendar,
  Clock,
  Download,
  MapPin,
  Plus,
} from "lucide-react";
import {
  formatCampaignProgress,
  type UnitConferenceItem,
  type UnitTemplateSettings,
  type UpcomingScheduleItem,
} from "@/data/msf-data";
import type { ConstituencyRecord } from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { ReportUnitConferenceDialog } from "@/components/report-unit-conference-dialog";
import { UnitConferenceDetailDialog } from "@/components/unit-conference-detail-dialog";
import { renderUnitCommitteePosterDataUrl } from "@/lib/unit-document-generator";
import {
  PosterPreviewDialog,
  type PosterPreviewState,
} from "@/components/poster-preview-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

function formatMalappuramDate(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function UnitsClient({
  initialConstituencies,
  initialConferences,
  initialUpcomingEvents,
  initialTarget,
  initialTemplates = {},
}: {
  initialConstituencies: ConstituencyRecord[];
  initialConferences: UnitConferenceItem[];
  initialUpcomingEvents: UpcomingScheduleItem[];
  initialTarget: number;
  initialTemplates?: UnitTemplateSettings;
}) {
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [joinConstituency, setJoinConstituency] = React.useState("Malappuram");

  const [constituencyList, setConstituencyList] = React.useState(
    initialConstituencies,
  );
  const [targetGoal, setTargetGoal] = React.useState(initialTarget);
  const [templates, setTemplates] =
    React.useState<UnitTemplateSettings>(initialTemplates);
  const [conferences, setConferences] = React.useState<UnitConferenceItem[]>(
    initialConferences,
  );
  const [upcomingEvents, setUpcomingEvents] = React.useState(
    initialUpcomingEvents,
  );

  const [logOpen, setLogOpen] = React.useState(false);
  const [selectedConference, setSelectedConference] =
    React.useState<UnitConferenceItem | null>(null);

  React.useEffect(() => {
    setConstituencyList(initialConstituencies);
    setConferences(initialConferences);
    setUpcomingEvents(initialUpcomingEvents);
    setTargetGoal(initialTarget);
    setTemplates(initialTemplates);
  }, [
    initialConstituencies,
    initialConferences,
    initialUpcomingEvents,
    initialTarget,
    initialTemplates,
  ]);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("report") === "1") {
      setLogOpen(true);
    }
    const verifyCode = params.get("verify")?.trim();
    if (verifyCode) {
      const matched = initialConferences.find(
        (c) =>
          (c.affiliationCode || c.id).toLowerCase() ===
          verifyCode.toLowerCase(),
      );
      if (matched) setSelectedConference(matched);
    }
  }, [initialConferences]);

  const totalUnits = React.useMemo(
    () => constituencyList.reduce((sum, c) => sum + c.charteredUnits, 0),
    [constituencyList],
  );
  const { label: completionLabel, barValue: completionBarValue } = React.useMemo(
    () => formatCampaignProgress(totalUnits, targetGoal),
    [totalUnits, targetGoal],
  );
  const todayLabel = formatMalappuramDate(new Date());
  const [posterPreview, setPosterPreview] =
    React.useState<PosterPreviewState | null>(null);
  const completedTodayUnits = React.useMemo(
    () =>
      conferences.filter((conference) => {
        const completionDate = conference.reviewedAt
          ? formatMalappuramDate(conference.reviewedAt)
          : conference.date;
        return completionDate === todayLabel;
      }),
    [conferences, todayLabel],
  );
  const scheduledUnits = React.useMemo(
    () => upcomingEvents.filter((item) => item.kind === "unit"),
    [upcomingEvents],
  );

  const topConstituencies = React.useMemo(
    () =>
      [...constituencyList]
        .sort((a, b) => {
          const aProgress =
            a.targetUnits > 0 ? a.charteredUnits / a.targetUnits : 0;
          const bProgress =
            b.targetUnits > 0 ? b.charteredUnits / b.targetUnits : 0;
          return bProgress - aProgress || a.name.localeCompare(b.name);
        })
        .slice(0, 5),
    [constituencyList],
  );

  const visibleConferences = conferences;

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title="Units"
        subtitle="Real-time unit campaign progress across Malappuram's 16 constituencies alongside verified unit conference reports."
        heroImageSrc="/images/page-hero-banner.jpg"
        heroImageAlt="msf Malappuram Campus Express rally and unit committees"
        anchorLabel="explore unit tally"
        anchorHref="#campaign-tracker"
        links={[
          { label: "Campaign tracker", href: "#campaign-tracker" },
          { label: "Unit conferences", href: "#unit-conferences" },
          { label: "16 Constituencies", href: "#constituency-unit-tally" },
        ]}
        heroAction={
          <Button
            type="button"
            onClick={() => setLogOpen(true)}
            className="h-auto shrink-0 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0f172a] hover:bg-[#ffe033]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Report Unit Conference</span>
          </Button>
        }
      />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
        {/* Section 1: Clean Editorial Unit Campaign Progress */}
        <section id="campaign-tracker">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end sm:gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Live unit campaign
            </h2>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              Tracking formed units across Malappuram&apos;s 16 constituencies.
            </p>
          </div>

          <Card className="relative gap-0 overflow-hidden rounded-3xl border-slate-200 bg-white p-0 shadow-sm">
            <div className="h-1.5 bg-[#f5cf00]" aria-hidden="true" />
            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#056037]">
                    Malappuram District
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#0f172a] sm:text-xl">
                    Unit formation campaign
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#056037] ring-1 ring-inset ring-emerald-100">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  Active
                </span>
              </div>

              <div className="grid gap-6 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-5xl font-extrabold leading-none tracking-tight text-[#056037] sm:text-6xl">
                      {totalUnits}
                    </span>
                    <span className="font-mono text-sm text-slate-500 sm:text-base">
                      units formed
                    </span>
                  </div>
                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Campaign progress
                      </span>
                    </div>
                    <Progress
                      aria-label="Malappuram District Unit Campaign Progress"
                      value={completionBarValue}
                      className="h-2.5 bg-slate-100 [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#056037]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3 sm:min-w-36 sm:flex-col sm:items-start sm:justify-center sm:px-5 sm:py-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Completion
                  </span>
                  <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-[#0f172a] sm:text-4xl">
                    {completionLabel}%
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="max-w-xs rounded-2xl border border-slate-100 px-4 py-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Conferences logged
                  </span>
                  <p className="mt-1 font-display text-2xl font-bold text-[#0f172a]">
                    {conferences.length}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <Separator className="my-10 bg-slate-200 sm:my-14 lg:my-18" />

        <section id="unit-activity" aria-label="Completed and scheduled units">
          <div className="mb-7">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#056037]">
              Unit activity
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-4xl">
              Completed today &amp; scheduled
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Card className="gap-4 rounded-3xl border-slate-200 bg-white p-5 shadow-none sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0f172a]">
                    Completed Today Units
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {todayLabel} · approved conferences
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-[#056037]">
                  {completedTodayUnits.length}
                </span>
              </div>

              {completedTodayUnits.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center text-xs text-slate-500">
                  No unit conferences completed today yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {completedTodayUnits.map((conference) => (
                    <button
                      key={conference.id}
                      type="button"
                      onClick={() => setSelectedConference(conference)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-left transition hover:border-emerald-200 hover:bg-emerald-50/40"
                    >
                      <img
                        src={
                          conference.inaugurationPhotoSrc || conference.photoSrc
                        }
                        alt={conference.photoAlt}
                        className="h-14 w-16 shrink-0 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-sm font-bold text-[#0f172a]">
                          {conference.unitName}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500">
                          {[conference.wardNo ? `Ward ${conference.wardNo}` : null,
                            conference.panchayath,
                            conference.constituency]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        {conference.affiliationCode && (
                          <span className="mt-1 block truncate font-mono text-[10px] text-[#056037]">
                            {conference.affiliationCode}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#056037]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </Card>

            <Card className="gap-4 rounded-3xl border-slate-200 bg-white p-5 shadow-none sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0f172a]">
                    Scheduled Unit Details
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                    Upcoming conferences across the district
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-bold text-amber-800">
                  {scheduledUnits.length}
                </span>
              </div>

              {scheduledUnits.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center text-xs text-slate-500">
                  No unit conferences are scheduled yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {scheduledUnits.map((item) => (
                    <article
                      key={item.id}
                      className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                    >
                      {item.posterSrc && (
                        <img
                          src={item.posterSrc}
                          alt={`${item.title} poster`}
                          className="h-16 w-14 shrink-0 rounded-xl object-cover"
                          loading="lazy"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-display text-sm font-bold text-[#0f172a]">
                          {item.title}
                        </h4>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-[#056037]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {item.date}
                          </span>
                          {item.time && (
                            <span className="inline-flex items-center gap-1 text-slate-500">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {item.time}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {[item.venue, item.wardNo ? `Ward ${item.wardNo}` : null,
                            item.panchayath,
                            item.constituency]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {item.description && (
                          <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </section>

        <Separator className="my-10 bg-slate-200 sm:my-14 lg:my-18" />

        {/* Section 2: Unit Conferences (Editorial 3-Column Grid) */}
        <section id="unit-conferences">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Unit conferences
            </h2>
            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              <p className="max-w-xs text-xs leading-relaxed text-slate-500 sm:text-right">
                Verified unit conferences from across all 16 constituencies in Malappuram.
              </p>
            </div>
          </div>

          {visibleConferences.length === 0 ? (
            <Card className="gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
              <p className="font-display text-xl font-bold text-[#0f172a]">
                No unit conferences logged yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Use Report Unit Conference above to submit committee details and download the committee poster.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {visibleConferences.map((conf, idx) => {
                return (
                  <Card
                    key={conf.id}
                    className="group gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-5 shadow-none"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedConference(conf)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#056037]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                        <img
                          src={conf.photoSrc}
                          alt={conf.photoAlt}
                          loading={idx < 6 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-3.5 flex w-full items-start justify-between gap-3">
                        <h3 className="font-display text-lg leading-snug font-bold tracking-tight text-[#0f172a] group-hover:text-[#056037] sm:text-xl">
                          {conf.unitName}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#1d63dc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500 line-clamp-2">
                        Pres: {conf.president} · Sec: {conf.secretary}
                        {conf.treasurer ? ` · Treas: ${conf.treasurer}` : ""}
                      </p>

                      <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#056037]" aria-hidden="true" />
                          {[
                            conf.wardNo ? `Ward ${conf.wardNo}` : null,
                            conf.panchayath,
                            conf.constituency,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {conf.date}
                        </span>
                      </div>
                    </button>

                    <div className="mt-3 flex flex-wrap items-center gap-2 pt-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={async () => {
                          const safeName =
                            conf.unitName
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/^-+|-+$/g, "") || "unit";
                          setPosterPreview({
                            title: `${conf.unitName} — Committee Poster`,
                            fileName: `${safeName}-committee-poster.png`,
                            dataUrl: null,
                            loading: true,
                          });
                          const dataUrl =
                            await renderUnitCommitteePosterDataUrl(
                              conf,
                              templates,
                            );
                          setPosterPreview({
                            title: `${conf.unitName} — Committee Poster`,
                            fileName: `${safeName}-committee-poster.png`,
                            dataUrl,
                            loading: false,
                          });
                        }}
                        className="h-auto rounded-full border-slate-300 px-3 py-1 font-mono text-[10px] font-semibold text-slate-700 hover:border-[#056037] hover:text-[#056037]"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>Committee Poster</span>
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        <Separator className="my-10 bg-slate-200 sm:my-14 lg:my-18" />

        {/* Section 3: 16 Constituency Unit Tally */}
        <section id="constituency-unit-tally">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Top 5 constituencies by unit progress
            </h2>
            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              <p className="max-w-xs text-xs leading-relaxed text-slate-500 sm:text-right">
                Select your assembly constituency to charter a new campus or local msf unit.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {topConstituencies.map((c) => {
              const pct =
                c.targetUnits > 0
                  ? Math.min(
                      100,
                      Math.round((c.charteredUnits / c.targetUnits) * 100),
                    )
                  : 0;
              return (
                <Card
                  key={c.id}
                  className="justify-between gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-5 shadow-none"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#056037]">
                        Constituency
                      </span>
                      <span className="text-slate-500">{pct}%</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0f172a]">
                      {c.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      {c.charteredUnits} units chartered
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    <Progress
                      aria-label={`${c.name} completion`}
                      value={pct}
                      className="h-1.5 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setJoinConstituency(c.name);
                        setJoinOpen(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d63dc] hover:underline"
                    >
                      <span>Form a unit in {c.name}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-12">
            <h3 className="mb-4 font-display text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
              All constituency metrics
            </h3>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {constituencyList.map((c) => {
                const pct =
                  c.targetUnits > 0
                    ? Math.min(
                        100,
                        Math.round((c.charteredUnits / c.targetUnits) * 100),
                      )
                    : 0;
                return (
                  <Card
                    key={c.id}
                    className="justify-between gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-5 shadow-none"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-semibold text-[#056037]">
                          Constituency
                        </span>
                        <span className="text-slate-500">{pct}%</span>
                      </div>
                      <h4 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0f172a]">
                        {c.name}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-slate-500">
                        {c.charteredUnits} units chartered
                      </p>
                    </div>

                    <div className="mt-4 space-y-3">
                      <Progress
                        aria-label={`${c.name} completion`}
                        value={pct}
                        className="h-1.5 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setJoinConstituency(c.name);
                          setJoinOpen(true);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d63dc] hover:underline"
                      >
                        <span>Form a unit in {c.name}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <UnitConferenceDetailDialog
        conference={selectedConference}
        templates={templates}
        onClose={() => setSelectedConference(null)}
      />

      <ReportUnitConferenceDialog
        open={logOpen}
        onOpenChange={setLogOpen}
        constituencies={constituencyList}
        unitTemplates={templates}
        onSubmitted={({ conference, constituencies: nextConst, unitTemplates: nextTpls }) => {
          if (
            conference.reviewStatus !== "pending" &&
            conference.reviewStatus !== "rejected"
          ) {
            setConferences((prev) => [conference, ...prev]);
          }
          if (nextConst.length > 0) setConstituencyList(nextConst);
          setTemplates(nextTpls);
        }}
      />

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultConstituency={joinConstituency}
      />

      <PosterPreviewDialog
        preview={posterPreview}
        onClose={() => setPosterPreview(null)}
      />
    </div>
  );
}
