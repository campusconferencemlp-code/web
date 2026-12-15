"use client";

import * as React from "react";
import {
  Activity,
  ArrowUpRight,
  Calendar,
  MapPin,
  Plus,
  Users,
} from "lucide-react";
import {
  CONSTITUENCY_COMMITTEES,
  type UnitConferenceItem,
  type WingCategory,
} from "@/data/msf-data";
import type { ConstituencyRecord } from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const CONFERENCE_WINGS = [
  "All",
  "College",
  "Higher Secondary",
  "Haritha",
] as const;

export function UnitsClient({
  initialConstituencies,
  initialConferences,
  initialTarget,
}: {
  initialConstituencies: ConstituencyRecord[];
  initialConferences: UnitConferenceItem[];
  initialTarget: number;
}) {
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [joinConstituency, setJoinConstituency] = React.useState("Malappuram");

  const [constituencyList, setConstituencyList] = React.useState(
    initialConstituencies,
  );
  const [targetGoal, setTargetGoal] = React.useState(initialTarget);
  const [conferences, setConferences] = React.useState<UnitConferenceItem[]>(
    initialConferences,
  );
  const [extraUnitsCount, setExtraUnitsCount] = React.useState(0);
  const [wingFilter, setWingFilter] =
    React.useState<(typeof CONFERENCE_WINGS)[number]>("All");

  const [logOpen, setLogOpen] = React.useState(false);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    setConstituencyList(initialConstituencies);
    setConferences(initialConferences);
    setTargetGoal(initialTarget);
  }, [initialConstituencies, initialConferences, initialTarget]);

  const baseChartered = React.useMemo(
    () => constituencyList.reduce((sum, c) => sum + c.charteredUnits, 0),
    [constituencyList],
  );

  const totalUnits = baseChartered + extraUnitsCount;
  const completionPct =
    targetGoal > 0
      ? Math.min(100, Math.round((totalUnits / targetGoal) * 1000) / 10)
      : 0;
  const remainingUnits = Math.max(0, targetGoal - totalUnits);
  const collegeCount = React.useMemo(
    () => conferences.filter((c) => c.wing === "College").length,
    [conferences],
  );
  const hssCount = React.useMemo(
    () => conferences.filter((c) => c.wing === "Higher Secondary").length,
    [conferences],
  );
  const harithaCount = React.useMemo(
    () => conferences.filter((c) => c.wing === "Haritha").length,
    [conferences],
  );

  const handleLogConference = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const unitName = String(fd.get("unitName") || "").trim();
    const constituencyName = String(fd.get("constituency") || "Malappuram");
    const wing = String(fd.get("wing") || "College") as WingCategory;
    const president = String(fd.get("president") || "").trim();
    const secretary = String(fd.get("secretary") || "").trim();
    const matched = CONSTITUENCY_COMMITTEES.find(
      (c) => c.name === constituencyName,
    );

    const newItem: UnitConferenceItem = {
      id: `uc-live-${Date.now()}`,
      unitName,
      constituency: constituencyName,
      zone: matched?.zone ?? "Central",
      wing,
      date: "Just Reported",
      delegates: 120,
      president,
      secretary,
      photoSrc: "/images/unit-conference.jpg",
      photoAlt: `${unitName} conference hall`,
    };

    setConferences((prev) => [newItem, ...prev]);
    setExtraUnitsCount((n) => n + 1);
    e.currentTarget.reset();
    setLogOpen(false);
  };

  const visibleConferences = React.useMemo(() => {
    if (wingFilter === "All") return conferences;
    return conferences.filter((c) => c.wing === wingFilter);
  }, [conferences, wingFilter]);

  const lightboxItems = React.useMemo(
    () =>
      visibleConferences.map((c) => ({
        id: c.id,
        src: c.photoSrc,
        alt: c.photoAlt,
        title: c.unitName,
        caption: `${c.constituency} Constituency · ${c.date} · President: ${c.president}`,
      })),
    [visibleConferences],
  );

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title="Units"
        subtitle="Real-time unit campaign progress across Malappuram's 16 constituencies alongside verified campus and local unit conference reports."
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
        subBarRight={
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter conferences by wing"
          >
            {CONFERENCE_WINGS.map((w) => (
              <Button
                key={w}
                type="button"
                variant={wingFilter === w ? "default" : "ghost"}
                aria-pressed={wingFilter === w}
                onClick={() => setWingFilter(w)}
                className={`h-auto rounded-full px-3 py-1 text-[11px] font-semibold ${
                  wingFilter === w
                    ? "bg-[#0f172a] text-white hover:bg-[#1e293b]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#0f172a]"
                }`}
              >
                {w}
              </Button>
            ))}
          </div>
        }
      />

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        {/* Section 1: Clean Editorial Unit Campaign Progress */}
        <section id="campaign-tracker">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Live unit campaign
            </h2>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              Tracking formed campus, higher secondary, and Haritha units towards the {targetGoal}-unit district target.
            </p>
          </div>

          <Card className="gap-5 rounded-2xl border-slate-200 bg-slate-50/60 p-6 shadow-none sm:p-8">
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
                    / {targetGoal} units formed
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="block font-mono text-2xl font-bold text-[#0f172a] sm:text-3xl">
                  {completionPct}%
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {remainingUnits} units remaining
                </span>
              </div>
            </div>

            <Progress
              aria-label="Malappuram District Unit Campaign Progress"
              value={completionPct}
              className="h-3 bg-slate-200 [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#056037]"
            />

            <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 text-xs sm:grid-cols-4">
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  College Units
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#0f172a]">
                  {collegeCount}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  Higher Secondary
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#0f172a]">
                  {hssCount}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-500">
                  Haritha Units
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#0f172a]">
                  {harithaCount}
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

        <Separator className="my-14 bg-slate-200 lg:my-18" />

        {/* Section 2: Unit Conferences (Editorial 3-Column Grid) */}
        <section id="unit-conferences">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              Unit conferences
            </h2>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              Verified campus, higher secondary, and Haritha conferences from across all 16 constituencies.
            </p>
          </div>

          {visibleConferences.length === 0 ? (
            <Card className="gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-12 text-center shadow-none">
              <p className="font-display text-xl font-bold text-[#0f172a]">
                No unit conferences logged yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Use Report Unit Conference above to log campus and local unit conferences.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {visibleConferences.map((conf, idx) => (
                <Card
                  key={conf.id}
                  className="group gap-0 rounded-none border-0 border-b border-slate-200 bg-transparent p-0 pb-5 shadow-none"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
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
                      {conf.wing} Unit · President: {conf.president} · Secretary: {conf.secretary}
                    </p>

                    <div className="mt-3 flex w-full items-center justify-between font-mono text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#056037]" aria-hidden="true" />
                        {conf.constituency} · {conf.delegates} delegates
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {conf.date}
                      </span>
                    </div>
                  </button>
                </Card>
              ))}
            </div>
          )}
        </section>

        <Separator className="my-14 bg-slate-200 lg:my-18" />

        {/* Section 3: 16 Constituency Unit Tally */}
        <section id="constituency-unit-tally">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0f172a] sm:text-5xl">
              16 Constituency tally
            </h2>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              Select your assembly constituency to charter a new campus or local MSF unit.
            </p>
          </div>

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
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0f172a]">
                      {c.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      {c.charteredUnits} / {c.targetUnits} units chartered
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
        </section>
      </main>

      <SiteFooter />

      <PhotoLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />

      {/* shadcn Dialog to log a Unit Conference cleanly */}
      <Dialog open={logOpen} onOpenChange={setLogOpen}>
        <DialogContent className="w-full max-w-lg rounded-3xl border-slate-200 bg-white p-0 text-[#0f172a] shadow-2xl sm:max-w-lg">
          <DialogHeader className="border-b border-slate-200 px-6 py-4 text-left">
            <DialogTitle className="font-display text-xl font-bold">
              Report Unit Conference
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleLogConference} className="space-y-4 p-6 pt-2">
            <div>
              <Label htmlFor="uc-name" className="text-sm font-semibold">
                Unit / Campus Name
              </Label>
              <Input
                id="uc-name"
                name="unitName"
                type="text"
                required
                autoFocus
                placeholder="e.g., Unity Women's College Manjeri Unit"
                className="msf-input mt-1 h-auto rounded-xl border-slate-200 bg-white px-3.5 py-2.5 text-sm focus-visible:border-[#056037]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label
                  htmlFor="uc-constituency"
                  className="text-sm font-semibold"
                >
                  Constituency
                </Label>
                <select
                  id="uc-constituency"
                  name="constituency"
                  className="msf-input mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                >
                  {CONSTITUENCY_COMMITTEES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="uc-wing" className="text-sm font-semibold">
                  Wing
                </Label>
                <select
                  id="uc-wing"
                  name="wing"
                  className="msf-input mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                >
                  <option value="College">College</option>
                  <option value="Higher Secondary">Higher Secondary</option>
                  <option value="Haritha">Haritha</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="uc-pres" className="text-sm font-semibold">
                  Elected President
                </Label>
                <Input
                  id="uc-pres"
                  name="president"
                  type="text"
                  required
                  placeholder="Full name"
                  className="msf-input mt-1 h-auto rounded-xl border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="uc-sec" className="text-sm font-semibold">
                  Elected Secretary
                </Label>
                <Input
                  id="uc-sec"
                  name="secretary"
                  type="text"
                  required
                  placeholder="Full name"
                  className="msf-input mt-1 h-auto rounded-xl border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLogOpen(false)}
                className="h-auto rounded-xl border-slate-200 px-4 py-2 text-sm font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-auto rounded-xl bg-[#056037] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0a7f4b]"
              >
                Update Live Tally
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultConstituency={joinConstituency}
      />
    </div>
  );
}
