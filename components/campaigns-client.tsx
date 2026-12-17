"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Download,
  Flag,
  Layers,
  MapPin,
  Megaphone,
  Target,
} from "lucide-react";
import {
  DISTRICT_UNIT_CAMPAIGN_ID,
  formatCampaignProgress,
  type CampaignItem,
  type CampaignLevel,
  type UnitConferenceItem,
  type UpcomingScheduleItem,
} from "@/data/msf-data";
import { downloadCsvFile } from "@/lib/csv-export";
import type { ConstituencyRecord, PanchayathRecord } from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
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
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const LEVEL_META: Record<
  CampaignLevel,
  { label: string; shortLabel: string; badgeCls: string }
> = {
  unit: {
    label: "Unit Level Campaign",
    shortLabel: "Unit Level",
    badgeCls: "bg-[#e8f4ee] text-[#056037] hover:bg-[#e8f4ee]",
  },
  constituency: {
    label: "Constituency Level Campaign",
    shortLabel: "Constituency Level",
    badgeCls: "bg-blue-50 text-blue-800 hover:bg-blue-50",
  },
  panchayath: {
    label: "Panchayath / Municipal Level Campaign",
    shortLabel: "Panchayath / Municipal",
    badgeCls: "bg-amber-50 text-amber-900 hover:bg-amber-50",
  },
};

export function CampaignsClient({
  initialCampaigns,
  initialConstituencies,
  initialPanchayaths,
  initialConferences,
  initialUpcomingEvents,
  initialUnitTarget,
}: {
  initialCampaigns: CampaignItem[];
  initialConstituencies: ConstituencyRecord[];
  initialPanchayaths: PanchayathRecord[];
  initialConferences: UnitConferenceItem[];
  initialUpcomingEvents: UpcomingScheduleItem[];
  initialUnitTarget: number;
}) {
  const [levelFilter, setLevelFilter] = React.useState<"all" | CampaignLevel>(
    "all",
  );
  const [statusFilter, setStatusFilter] = React.useState<"open" | "all">(
    "open",
  );
  const [selectedCampaign, setSelectedCampaign] =
    React.useState<CampaignItem | null>(null);

  const totalUnitsFormed = React.useMemo(
    () =>
      initialConstituencies.reduce((sum, c) => sum + c.charteredUnits, 0),
    [initialConstituencies],
  );
  const { label: unitPctLabel, barValue: unitBarValue } = React.useMemo(
    () => formatCampaignProgress(totalUnitsFormed, initialUnitTarget),
    [totalUnitsFormed, initialUnitTarget],
  );

  const visibleCampaigns = initialCampaigns.filter((c) => {
    if (statusFilter === "open" && c.isOpen === false) return false;
    if (levelFilter !== "all" && c.level !== levelFilter) return false;
    return true;
  });

  const openCount = initialCampaigns.filter((c) => c.isOpen !== false).length;

  const computeCampaignCounts = (campaign: CampaignItem) => {
    const manualValues = Object.values(campaign.unitStatuses ?? {});
    const manualDone = manualValues.filter((v) => v === "completed").length;
    const manualScheduled = manualValues.filter((v) => v === "scheduled").length;

    if (
      campaign.id === DISTRICT_UNIT_CAMPAIGN_ID ||
      campaign.trackingMode === "unit_conference"
    ) {
      if (campaign.level === "constituency") {
        const completed = Math.max(
          manualDone,
          initialConstituencies.filter(
            (c) => c.targetUnits > 0 && c.charteredUnits >= c.targetUnits,
          ).length,
        );
        return {
          completed,
          total: initialConstituencies.length || 16,
          unitLabel: "constituencies",
          scheduled: Math.max(
            manualScheduled,
            initialUpcomingEvents.filter((u) => u.kind === "unit").length,
          ),
        };
      }
      if (campaign.level === "panchayath") {
        const completed = Math.max(
          manualDone,
          initialPanchayaths.filter((p) => p.status === "Completed").length,
        );
        return {
          completed,
          total: initialPanchayaths.length,
          unitLabel: "local bodies",
          scheduled: Math.max(
            manualScheduled,
            initialUpcomingEvents.filter((u) => u.kind === "unit").length,
          ),
        };
      }
      return {
        completed: totalUnitsFormed,
        total: initialUnitTarget,
        unitLabel: "units",
        scheduled: initialUpcomingEvents.filter((u) => u.kind === "unit").length,
      };
    }

    const totalScope =
      campaign.level === "constituency"
        ? initialConstituencies.length || 16
        : campaign.level === "panchayath"
          ? initialPanchayaths.length || 0
          : totalUnitsFormed || 0;
    return {
      completed: manualDone,
      total: Math.max(totalScope, manualDone),
      unitLabel:
        campaign.level === "constituency"
          ? "constituencies"
          : campaign.level === "panchayath"
            ? "local bodies"
            : "units",
      scheduled: manualScheduled,
    };
  };

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader />

      <EditorialPageHero
        title="Campaigns"
        subtitle="District-wide student campaigns organized across Unit, Panchayath / Municipal, and Constituency levels in Malappuram."
        heroImageSrc="/images/page-hero-banner.jpg"
        heroImageAlt="MSF Malappuram District Campaigns"
        anchorLabel="explore open campaigns"
        anchorHref="#open-campaigns"
        links={[
          { label: `Open campaigns (${openCount})`, href: "#open-campaigns" },
          { label: "Unit tally", href: "/units" },
        ]}
        heroAction={
          <Button
            asChild
            className="h-auto shrink-0 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0f172a] hover:bg-[#ffe033]"
          >
            <Link href="/units?report=1">
              <Flag className="h-4 w-4" aria-hidden="true" />
              <span>Report Unit Conference</span>
            </Link>
          </Button>
        }
      />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
        <section id="open-campaigns" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#056037]">
                MSF Malappuram District Committee
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
                {statusFilter === "open" ? "Open campaigns" : "All campaigns"}
              </h2>
            </div>

            {/* Level, Open Status Filters & CSV Export */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
                {(
                  [
                    { id: "open", label: `Open (${openCount})` },
                    { id: "all", label: `All (${initialCampaigns.length})` },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStatusFilter(item.id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-bold transition ${
                      statusFilter === item.id
                        ? "bg-[#056037] text-white shadow-2xs"
                        : "text-slate-600 hover:text-[#0f172a]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={visibleCampaigns.length === 0}
                onClick={() =>
                  downloadCsvFile(
                    "msf-malappuram-campaigns-report.csv",
                    [
                      "Campaign Title",
                      "Level",
                      "Status",
                      "Target Date",
                      "Completed",
                      "Target",
                      "Scheduled",
                      "Description",
                    ],
                    visibleCampaigns.map((c) => {
                      const counts = computeCampaignCounts(c);
                      const isFlagship = c.id === DISTRICT_UNIT_CAMPAIGN_ID;
                      return [
                        c.title,
                        (LEVEL_META[c.level] ?? LEVEL_META.unit).shortLabel,
                        c.isOpen !== false ? "Open Campaign" : "Closed",
                        c.targetDate || "",
                        isFlagship ? totalUnitsFormed : counts.completed,
                        isFlagship ? initialUnitTarget : counts.total,
                        counts.scheduled,
                        c.description || "",
                      ];
                    }),
                  )
                }
                className="h-auto rounded-full border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-[#0f172a] hover:border-[#056037] hover:text-[#056037]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CSV</span>
              </Button>
            </div>
          </div>

          {/* 3-Level Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 border-y border-slate-200 py-3.5">
            {(
              [
                { id: "all", label: "All Levels" },
                { id: "unit", label: "Unit Level" },
                { id: "panchayath", label: "Panchayath / Municipal Level" },
                { id: "constituency", label: "Constituency Level" },
              ] as const
            ).map((lvl) => (
              <Button
                key={lvl.id}
                type="button"
                variant={levelFilter === lvl.id ? "default" : "outline"}
                size="sm"
                onClick={() => setLevelFilter(lvl.id)}
                className={`h-auto rounded-full px-4 py-1.5 text-xs font-bold ${
                  levelFilter === lvl.id
                    ? "bg-[#0f172a] text-white hover:bg-slate-800"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {lvl.label}
              </Button>
            ))}
          </div>

          {visibleCampaigns.length === 0 ? (
            <Card className="gap-2 rounded-3xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
              <p className="font-display text-xl font-bold text-[#0f172a]">
                No campaigns match this filter
              </p>
              <p className="text-xs text-slate-500">
                Switch levels or open status above to view active MSF Malappuram drives.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleCampaigns.map((campaign) => {
                const isFlagshipUnit =
                  campaign.id === DISTRICT_UNIT_CAMPAIGN_ID;
                const levelMeta = LEVEL_META[campaign.level] ?? LEVEL_META.unit;
                const counts = computeCampaignCounts(campaign);
                const pct =
                  isFlagshipUnit
                    ? unitBarValue
                    : counts.total > 0
                      ? Math.min(
                          100,
                          Math.round((counts.completed / counts.total) * 100),
                        )
                      : 0;

                return (
                  <Card
                    key={campaign.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-3xl border-slate-200 bg-white p-0 shadow-none transition hover:border-[#056037]/50 hover:shadow-md ${
                      isFlagshipUnit ? "md:col-span-2 lg:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div
                        className={`relative w-full overflow-hidden bg-slate-100 ${
                          isFlagshipUnit ? "aspect-[21/9]" : "aspect-[16/9]"
                        }`}
                      >
                        {campaign.bannerSrc ? (
                          <img
                            src={campaign.bannerSrc}
                            alt={campaign.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#056037] via-[#074d2c] to-[#0a1324] p-6 text-white">
                            <Megaphone className="h-7 w-7 text-[#f5cf00]" />
                            <p className="font-display text-2xl font-extrabold leading-tight">
                              {campaign.title}
                            </p>
                          </div>
                        )}

                        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                          <Badge
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-xs ${
                              campaign.isOpen !== false
                                ? "bg-[#056037] text-white hover:bg-[#056037]"
                                : "bg-slate-800 text-white hover:bg-slate-800"
                            }`}
                          >
                            {campaign.isOpen !== false
                              ? "Open Campaign"
                              : "Completed / Closed"}
                          </Badge>
                          <Badge
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-xs ${levelMeta.badgeCls}`}
                          >
                            {levelMeta.shortLabel}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-3 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0f172a] sm:text-2xl">
                            {campaign.title}
                          </h3>
                          {campaign.targetDate && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-500">
                              <Calendar className="h-3.5 w-3.5 text-[#056037]" />
                              <span>{campaign.targetDate}</span>
                            </span>
                          )}
                        </div>

                        {campaign.description && (
                          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {campaign.description}
                          </p>
                        )}

                        {/* Progress Metrics */}
                        <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                              {isFlagshipUnit
                                ? "District Unit Formation"
                                : `${levelMeta.shortLabel} Completion`}
                            </span>
                            <span className="font-mono text-xs font-bold text-[#056037]">
                              {isFlagshipUnit
                                ? `${totalUnitsFormed} / ${initialUnitTarget} (${unitPctLabel}%)`
                                : `${counts.completed}${counts.total > 0 ? ` / ${counts.total}` : ""} ${counts.unitLabel}`}
                            </span>
                          </div>
                          <Progress
                            value={pct}
                            className="h-2 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                          />
                          {counts.scheduled > 0 && (
                            <p className="font-mono text-[10.5px] text-blue-700">
                              {counts.scheduled} upcoming scheduled{" "}
                              {counts.unitLabel}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3.5 sm:px-6">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedCampaign(campaign)}
                        className="rounded-full border-slate-300 text-xs font-bold text-[#0f172a]"
                      >
                        <Target className="h-3.5 w-3.5 text-[#056037]" />
                        <span>Campaign Details</span>
                      </Button>

                      {isFlagshipUnit ? (
                        <Button
                          asChild
                          size="sm"
                          className="rounded-full bg-[#056037] text-xs font-bold text-white hover:bg-[#044d2c]"
                        >
                          <Link href="/units">
                            <span>View Live Tally</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500">
                          <Layers className="h-3 w-3 text-[#056037]" />
                          <span>Malappuram District</span>
                        </span>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        <Separator className="my-12 bg-slate-200 sm:my-16" />

        {/* Summary Quick Link to Unit Registration */}
        <section className="rounded-3xl border border-emerald-200/80 bg-emerald-50/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#056037]">
                Active District Drive
              </p>
              <h3 className="font-display text-2xl font-extrabold text-[#0f172a]">
                Have your unit held its conference?
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                Submit your unit committee report under the District Unit Campaign and download your unit poster.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                asChild
                variant="outline"
                className="h-auto rounded-full border-slate-300 bg-white px-5 py-2.5 text-xs font-bold"
              >
                <Link href="/units">Explore Units ({initialConferences.length})</Link>
              </Button>
              <Button
                asChild
                className="h-auto rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#044d2c]"
              >
                <Link href="/units?report=1">Register Unit Conference</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <Dialog
        open={Boolean(selectedCampaign)}
        onOpenChange={(open) => {
          if (!open) setSelectedCampaign(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border-slate-200 bg-white p-0 text-[#0f172a] sm:max-w-2xl">
          {selectedCampaign && (
            <div>
              {selectedCampaign.bannerSrc && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={selectedCampaign.bannerSrc}
                    alt={selectedCampaign.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="space-y-4 p-6">
                <DialogHeader className="text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="rounded-full bg-[#056037] text-[10px] font-bold text-white">
                      {selectedCampaign.isOpen !== false
                        ? "Open Campaign"
                        : "Completed / Closed"}
                    </Badge>
                    <Badge
                      className={`rounded-full text-[10px] font-bold ${
                        (
                          LEVEL_META[selectedCampaign.level] ??
                          LEVEL_META.unit
                        ).badgeCls
                      }`}
                    >
                      {
                        (
                          LEVEL_META[selectedCampaign.level] ??
                          LEVEL_META.unit
                        ).label
                      }
                    </Badge>
                    {selectedCampaign.targetDate && (
                      <span className="font-mono text-[11px] text-slate-500">
                        Target: {selectedCampaign.targetDate}
                      </span>
                    )}
                  </div>
                  <DialogTitle className="pt-1 font-display text-2xl font-extrabold">
                    {selectedCampaign.title}
                  </DialogTitle>
                </DialogHeader>

                {selectedCampaign.description && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {selectedCampaign.description}
                  </p>
                )}

                {selectedCampaign.id === DISTRICT_UNIT_CAMPAIGN_ID && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>District Unit Campaign Progress</span>
                      <span className="font-mono text-[#056037]">
                        {totalUnitsFormed} / {initialUnitTarget} units (
                        {unitPctLabel}%)
                      </span>
                    </div>
                    <Progress
                      value={unitBarValue}
                      className="h-2.5 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                    />
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button
                        asChild
                        size="sm"
                        className="rounded-full bg-[#056037] text-xs font-bold text-white hover:bg-[#044d2c]"
                      >
                        <Link href="/units">Open Unit Tally &amp; Reports</Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-full text-xs font-bold"
                      >
                        <Link href="/units?report=1">Report Unit Conference</Link>
                      </Button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#056037]" />
                    <span>MSF Malappuram District Committee</span>
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCampaign(null)}
                    className="rounded-full text-xs font-semibold"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
