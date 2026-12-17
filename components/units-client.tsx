"use client";

import * as React from "react";
import {
  Activity,
  ArrowUpRight,
  Calendar,
  Download,
  MapPin,
  Plus,
} from "lucide-react";
import {
  formatCampaignProgress,
  type UnitConferenceItem,
  type UnitTemplateSettings,
} from "@/data/msf-data";
import type { ConstituencyRecord } from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { ReportUnitConferenceDialog } from "@/components/report-unit-conference-dialog";
import { UnitConferenceDetailDialog } from "@/components/unit-conference-detail-dialog";
import { downloadUnitCommitteePoster } from "@/lib/unit-document-generator";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export function UnitsClient({
  initialConstituencies,
  initialConferences,
  initialTarget,
  initialTemplates = {},
}: {
  initialConstituencies: ConstituencyRecord[];
  initialConferences: UnitConferenceItem[];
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

  const [logOpen, setLogOpen] = React.useState(false);
  const [selectedConference, setSelectedConference] =
    React.useState<UnitConferenceItem | null>(null);

  React.useEffect(() => {
    setConstituencyList(initialConstituencies);
    setConferences(initialConferences);
    setTargetGoal(initialTarget);
    setTemplates(initialTemplates);
  }, [initialConstituencies, initialConferences, initialTarget, initialTemplates]);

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
  const remainingUnits = Math.max(0, targetGoal - totalUnits);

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
        heroImageAlt="MSF Malappuram Campus Express rally and unit committees"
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

          <Card className="gap-4 rounded-2xl border-slate-200 bg-slate-50/60 p-4 shadow-none sm:gap-5 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  Malappuram District Unit Formation
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-extrabold text-[#056037] sm:text-5xl">
                    {totalUnits}
                  </span>
                  <span className="font-mono text-sm text-slate-500 sm:text-base">
                    units formed
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="block font-mono text-2xl font-bold text-[#0f172a] sm:text-3xl">
                  {completionLabel}%
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  campaign progress
                </span>
              </div>
            </div>

            <Progress
              aria-label="Malappuram District Unit Campaign Progress"
              value={completionBarValue}
              className="h-3 bg-slate-200 [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#056037]"
            />

            <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 text-xs sm:grid-cols-3">
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  Units Formed
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#0f172a]">
                  {totalUnits}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  Conferences Logged
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#0f172a]">
                  {conferences.length}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  Status
                </span>
                <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#056037]">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  Active Campaign
                </p>
              </div>
            </div>
          </Card>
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
                        onClick={() => downloadUnitCommitteePoster(conf, templates)}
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
                Select your assembly constituency to charter a new campus or local MSF unit.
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
    </div>
  );
}
