"use client";

import * as React from "react";
import {
  Activity,
  Calendar,
  Flag,
  MapPin,
  Plus,
  Users,
  X,
} from "lucide-react";
import {
  CONSTITUENCY_COMMITTEES,
  INITIAL_UNIT_CONFERENCES,
  UNIT_CAMPAIGN_TOTAL_TARGET,
  type UnitConferenceItem,
  type WingCategory,
} from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox } from "@/components/photo-lightbox";

const CONFERENCE_WINGS = ["All", "College", "Higher Secondary", "Haritha"] as const;

export default function UnitsPage() {
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [joinConstituency, setJoinConstituency] = React.useState("Malappuram");

  const [constituencyList, setConstituencyList] = React.useState(
    CONSTITUENCY_COMMITTEES.map((c) => ({
      id: c.id,
      name: c.name,
      zone: c.zone,
      charteredUnits: c.charteredUnits,
      targetUnits: c.targetUnits,
    })),
  );
  const [targetGoal, setTargetGoal] = React.useState(UNIT_CAMPAIGN_TOTAL_TARGET);
  const [conferences, setConferences] = React.useState<UnitConferenceItem[]>(
    INITIAL_UNIT_CONFERENCES,
  );
  const [extraUnitsCount, setExtraUnitsCount] = React.useState(0);
  const [wingFilter, setWingFilter] = React.useState<(typeof CONFERENCE_WINGS)[number]>("All");

  const [logOpen, setLogOpen] = React.useState(false);
  const logDialogRef = React.useRef<HTMLDialogElement | null>(null);
  const logTitleId = React.useId();

  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((cms) => {
        if (!active || !cms) return;
        if (Array.isArray(cms.constituencies)) {
          setConstituencyList(cms.constituencies);
        }
        if (Array.isArray(cms.unitConferences)) {
          setConferences(cms.unitConferences);
        }
        if (cms.about?.unitCampaignTarget) {
          setTargetGoal(Number(cms.about.unitCampaignTarget));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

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

  React.useEffect(() => {
    const dialog = logDialogRef.current;
    if (!dialog) return;
    if (logOpen && !dialog.open) dialog.showModal();
    else if (!logOpen && dialog.open) dialog.close();
  }, [logOpen]);

  React.useEffect(() => {
    const dialog = logDialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = "";
      setLogOpen(false);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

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
    <div className="min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      {/* Live Unit Campaign Hero & Progress Tracker */}
      <section className="border-b border-white/10 bg-[#0b101b] px-5 py-14 text-white sm:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f5cf00]">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                <span>Upcoming Unit Campaign · Live Tracker</span>
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
                Unit Committees &amp; Conferences
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Real-time campaign progress tracking formed campus and local MSF units across Malappuram&apos;s 16 constituencies alongside verified unit conference photographs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLogOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f5cf00] px-5 py-3 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033] sm:text-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Report Unit Conference</span>
            </button>
          </div>

          {/* Prominent Loading Status Bar Card */}
          <div className="mt-9 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-white/70">
                  Malappuram District Unit Campaign Progress
                </p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-extrabold text-[#f5cf00] sm:text-6xl">
                    {totalUnits}
                  </span>
                  <span className="font-mono text-base text-white/75 sm:text-xl">
                    / {targetGoal} units formed
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <span className="block font-mono text-2xl font-bold text-emerald-400 sm:text-3xl">
                    {completionPct}%
                  </span>
                  <span className="font-mono text-[11px] text-white/65">
                    {remainingUnits} units remaining to target
                  </span>
                </div>
              </div>
            </div>

            {/* Accessible native progress paired with animated loading bar */}
            <div className="mt-5">
              <progress
                value={totalUnits}
                max={targetGoal}
                className="visually-hidden"
              >
                {completionPct}%
              </progress>

              <div
                aria-hidden="true"
                className="relative h-4 w-full overflow-hidden rounded-full bg-white/12 p-0.5"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#f5cf00] transition-all duration-500 ease-out"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 pt-2 text-xs sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase text-white/60">
                    College Units
                  </span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white">
                    {collegeCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase text-white/60">
                    Higher Secondary
                  </span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white">
                    {hssCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase text-white/60">
                    Haritha Units
                  </span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white">
                    {harithaCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase text-white/60">
                    Status
                  </span>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-emerald-400">
                    <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                    Active Campaign
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-18 px-5 py-14 sm:px-8 lg:py-18">
        {/* Unit Conference Photos Grid */}
        <section aria-labelledby="unit-conferences-heading">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]">
                Unit Conferences
              </p>
              <h2
                id="unit-conferences-heading"
                className="mt-1.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
              >
                Recent Unit Conference Photos
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter conferences by wing">
              {CONFERENCE_WINGS.map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={wingFilter === w}
                  onClick={() => setWingFilter(w)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    wingFilter === w
                      ? "bg-[var(--brand-emerald)] text-white"
                      : "border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {visibleConferences.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-12 text-center">
              <p className="font-display text-xl font-bold">
                No unit conferences logged yet
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                Log a unit conference above or publish unit conference photos via Admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleConferences.map((conf, idx) => (
                <article
                  key={conf.id}
                  className="msf-card flex flex-col overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                  >
                    <img
                      src={conf.photoSrc}
                      alt={conf.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00]">
                      {conf.wing} Unit
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                        <span className="inline-flex items-center gap-1 text-[var(--brand-emerald)]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {conf.constituency}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {conf.date}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight">
                        {conf.unitName}
                      </h3>

                      <dl className="mt-3 space-y-1 text-xs text-[var(--ink-secondary)]">
                        <div className="flex justify-between">
                          <dt>President</dt>
                          <dd className="font-semibold text-[var(--ink-primary)]">
                            {conf.president}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>Secretary</dt>
                          <dd className="font-semibold text-[var(--ink-primary)]">
                            {conf.secretary}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--surface-border)] pt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {conf.delegates} delegates
                      </span>
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="font-semibold text-[var(--brand-emerald)] hover:underline"
                      >
                        View photo &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Per-Constituency Live Statistics Bars */}
        <section aria-labelledby="constituency-unit-bars-heading">
          <div className="mb-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]">
              <Flag className="h-4 w-4" aria-hidden="true" />
              <span>Block-Wise Completion</span>
            </p>
            <h2
              id="constituency-unit-bars-heading"
              className="mt-1.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
            >
              16 Constituency Unit Tally
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {constituencyList.map((c) => {
              const pct =
                c.targetUnits > 0
                  ? Math.min(100, Math.round((c.charteredUnits / c.targetUnits) * 100))
                  : 0;
              return (
                <div
                  key={c.id}
                  className="msf-card flex flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[var(--brand-emerald)]">
                        Constituency
                      </span>
                      <span className="text-[var(--ink-secondary)]">{pct}%</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight">
                      {c.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">
                      {c.charteredUnits} / {c.targetUnits} units chartered
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div
                      aria-hidden="true"
                      className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]"
                    >
                      <div
                        className="h-full rounded-full bg-[var(--brand-emerald)]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setJoinConstituency(c.name);
                        setJoinOpen(true);
                      }}
                      className="text-xs font-semibold text-[var(--brand-emerald)] hover:underline"
                    >
                      Form a unit in {c.name} &rarr;
                    </button>
                  </div>
                </div>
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

      {/* Native <dialog> to log a Unit Conference cleanly */}
      <dialog
        ref={logDialogRef}
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        aria-labelledby={logTitleId}
        className="w-full max-w-lg rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-0 text-[var(--ink-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--surface-border)] px-6 py-4">
          <h1 id={logTitleId} className="font-display text-xl font-bold">
            Report Unit Conference
          </h1>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <form onSubmit={handleLogConference} className="space-y-4 p-6">
          <div>
            <label htmlFor="uc-name" className="block text-sm font-semibold">
              Unit / Campus Name
            </label>
            <input
              id="uc-name"
              name="unitName"
              type="text"
              required
              autoFocus
              placeholder="e.g., Unity Women's College Manjeri Unit"
              className="msf-input mt-1 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="uc-constituency"
                className="block text-sm font-semibold"
              >
                Constituency
              </label>
              <select
                id="uc-constituency"
                name="constituency"
                className="msf-input mt-1 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3 py-2.5 text-sm"
              >
                {CONSTITUENCY_COMMITTEES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="uc-wing" className="block text-sm font-semibold">
                Wing
              </label>
              <select
                id="uc-wing"
                name="wing"
                className="msf-input mt-1 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3 py-2.5 text-sm"
              >
                <option value="College">College</option>
                <option value="Higher Secondary">Higher Secondary</option>
                <option value="Haritha">Haritha</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="uc-pres" className="block text-sm font-semibold">
                Elected President
              </label>
              <input
                id="uc-pres"
                name="president"
                type="text"
                required
                placeholder="Full name"
                className="msf-input mt-1 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="uc-sec" className="block text-sm font-semibold">
                Elected Secretary
              </label>
              <input
                id="uc-sec"
                name="secretary"
                type="text"
                required
                placeholder="Full name"
                className="msf-input mt-1 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[var(--surface-border)] pt-4">
            <button
              type="button"
              onClick={() => logDialogRef.current?.close()}
              className="rounded-xl border border-[var(--surface-border)] px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[var(--brand-emerald)] px-5 py-2 text-sm font-semibold text-white"
            >
              Update Live Tally
            </button>
          </div>
        </form>
      </dialog>

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultConstituency={joinConstituency}
      />
    </div>
  );
}
