import * as React from "react";
import type { EventItem } from "@/data/msf-data";
import type { ConstituencyRecord, PanchayathRecord } from "@/lib/cms-db";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function parseAttendance(att: string): number {
  const digits = att.replace(/,/g, "").match(/\d+/);
  return digits ? Number(digits[0]) : 250;
}

export function CampaignDonut({
  formed,
  target,
}: {
  formed: number;
  target: number;
}) {
  const pct = target > 0 ? Math.min(100, Math.round((formed / target) * 1000) / 10) : 0;
  const r = 54;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;

  return (
    <div className="flex flex-col items-center justify-center sm:flex-row sm:gap-7">
      <div className="relative h-36 w-36 shrink-0">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="14"
          />
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke="url(#msf-donut-grad)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${c}`}
          />
          <defs>
            <linearGradient id="msf-donut-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#056037" />
              <stop offset="100%" stopColor="#f5cf00" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-2xl font-extrabold text-[#0f172a]">
            {pct}%
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            Campaign Goal
          </span>
        </div>
      </div>

      <dl className="mt-4 space-y-2 text-xs sm:mt-0">
        <div>
          <dt className="text-slate-500">Units Chartered</dt>
          <dd className="font-mono text-lg font-bold text-[#056037]">
            {formed} units
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">District Target</dt>
          <dd className="font-mono text-base font-bold text-[#0f172a]">
            {target} units
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Remaining</dt>
          <dd className="font-mono text-sm font-semibold text-amber-700">
            {Math.max(0, target - formed)} units
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function PanchayathStatusBars({
  panchayaths,
}: {
  panchayaths: PanchayathRecord[];
}) {
  const total = Math.max(1, panchayaths.length);
  const buckets = [
    {
      label: "Completed Local Bodies",
      items: panchayaths.filter((p) => p.status === "Completed"),
      barClass: "bg-emerald-600",
    },
    {
      label: "On Track Local Bodies",
      items: panchayaths.filter((p) => p.status === "On Track"),
      barClass: "bg-[#1453d4]",
    },
    {
      label: "Needs Attention",
      items: panchayaths.filter((p) => p.status === "Attention"),
      barClass: "bg-amber-500",
    },
  ];

  const municipalities = panchayaths.filter((p) => p.kind === "Municipality");
  const gramas = panchayaths.filter((p) => p.kind === "Grama Panchayath");

  return (
    <div className="space-y-4">
      {buckets.map((b) => {
        const pct = Math.round((b.items.length / total) * 100);
        const formed = b.items.reduce((s, x) => s + x.formedUnits, 0);
        return (
          <div key={b.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0f172a]">
                {b.label}{" "}
                <span className="font-normal text-slate-500">
                  ({b.items.length}/{panchayaths.length})
                </span>
              </span>
              <span className="font-mono font-semibold text-slate-700">
                {formed} units · {pct}%
              </span>
            </div>
            <Progress
              value={pct}
              className="h-2.5 bg-slate-100 [&>[data-slot=progress-indicator]]:bg-current"
              style={{
                color: b.barClass.includes("emerald")
                  ? "#059669"
                  : b.barClass.includes("1453d4")
                    ? "#1453d4"
                    : "#f59e0b",
              }}
            />
          </div>
        );
      })}

      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="font-mono text-[10px] uppercase text-slate-500">
            Municipalities
          </p>
          <p className="font-display text-sm font-bold text-[#0f172a]">
            {municipalities.length} bodies ·{" "}
            {municipalities.reduce((s, m) => s + m.formedUnits, 0)} units
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="font-mono text-[10px] uppercase text-slate-500">
            Grama Panchayaths
          </p>
          <p className="font-display text-sm font-bold text-[#0f172a]">
            {gramas.length} bodies ·{" "}
            {gramas.reduce((s, g) => s + g.formedUnits, 0)} units
          </p>
        </div>
      </div>
    </div>
  );
}

export function EventStatsChart({ events }: { events: EventItem[] }) {
  const categories = (
    ["Convention", "Academic", "Haritha", "Solidarity"] as const
  ).map((cat) => {
    const matching = events.filter((e) => e.category === cat);
    const delegates = matching.reduce(
      (s, e) => s + parseAttendance(e.attendance),
      0,
    );
    const photos = matching.reduce((s, e) => s + e.photos.length, 0);
    return { cat, count: matching.length, delegates, photos };
  });

  const maxDel = Math.max(1, ...categories.map((c) => c.delegates));

  return (
    <div className="space-y-3.5">
      {categories.map((c) => {
        const w = Math.max(8, Math.round((c.delegates / maxDel) * 100));
        return (
          <div key={c.cat} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0f172a]">
                {c.cat}{" "}
                <span className="font-normal text-slate-500">
                  · {c.count} events · {c.photos} photos
                </span>
              </span>
              <span className="font-mono font-bold text-[#1453d4]">
                {c.delegates.toLocaleString()} delegates
              </span>
            </div>
            <Progress
              value={w}
              className="h-3 bg-slate-100 [&>[data-slot=progress-indicator]]:bg-[#1453d4]"
            />
          </div>
        );
      })}
    </div>
  );
}

export function ConstituencyComparisonChart({
  constituencies,
  panchayaths,
}: {
  constituencies: ConstituencyRecord[];
  panchayaths: PanchayathRecord[];
}) {
  const sorted = [...constituencies].sort((a, b) => {
    const pa = a.targetUnits ? a.charteredUnits / a.targetUnits : 0;
    const pb = b.targetUnits ? b.charteredUnits / b.targetUnits : 0;
    return pb - pa;
  });

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {sorted.map((c) => {
        const pct =
          c.targetUnits > 0
            ? Math.min(100, Math.round((c.charteredUnits / c.targetUnits) * 100))
            : 0;
        const pCount = panchayaths.filter(
          (p) => p.constituencyId === c.id,
        ).length;
        return (
          <Card
            key={c.id}
            className="gap-0 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#0f172a]">
                {c.name}
              </span>
              <Badge
                className={`px-2 py-0.5 font-mono text-[10px] font-bold ${
                  pct >= 75
                    ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                    : pct >= 55
                      ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                      : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                }`}
              >
                {pct}%
              </Badge>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-slate-500">
              {c.charteredUnits}/{c.targetUnits} units · {pCount} local bodies
            </p>
            <Progress
              value={pct}
              className="mt-2 h-1.5 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-current"
              style={{
                color:
                  pct >= 75
                    ? "#059669"
                    : pct >= 55
                      ? "#1453d4"
                      : "#f59e0b",
              }}
            />
          </Card>
        );
      })}
    </div>
  );
}
