"use client";

import * as React from "react";
import { CheckCircle2, Link2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface OrgPortalBannerProps {
  portalLabel: string;
  title: string;
  subtitle?: string;
  username: string;
  setupCompleted: boolean;
  onLogout: () => void;
}

/**
 * Shared emerald portal header card matching the Malappuram mobile-first aesthetic
 * without rendering the public website navbar.
 */
export function OrgPortalBanner({
  portalLabel,
  title,
  subtitle,
  username,
  setupCompleted,
  onLogout,
}: OrgPortalBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#067240] via-[#055832] to-[#02381f] p-5 text-white shadow-sm sm:p-6">
      {/* Decorative right-aligned architectural arch watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 140"
        fill="none"
        className="pointer-events-none absolute -right-4 bottom-0 h-32 w-52 opacity-20 sm:h-40 sm:w-64"
      >
        <path
          d="M20 140V84C20 42 58 14 110 14C162 14 200 42 200 84V140H168V90C168 58 142 38 110 38C78 38 52 58 52 90V140H20Z"
          fill="currentColor"
        />
        <rect x="78" y="64" width="64" height="76" rx="32" fill="currentColor" fillOpacity="0.45" />
        <path
          d="M0 124C34 110 66 112 96 124C128 136 168 132 220 112V140H0V124Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
            <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono uppercase tracking-wider text-white backdrop-blur-xs">
              {portalLabel}
            </span>
            <span className="inline-flex items-center gap-1 font-mono font-medium text-emerald-100/90">
              <Link2 className="h-3 w-3" aria-hidden="true" />@{username}
            </span>
            {setupCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-emerald-100">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                <span>Setup Complete</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-300/20 px-2.5 py-0.5 text-amber-100">
                Onboarding Required
              </span>
            )}
          </div>

          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-xs font-medium text-emerald-100/85">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <Button
          type="button"
          size="sm"
          onClick={onLogout}
          className="h-auto w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-[#111827] shadow-xs hover:bg-emerald-50"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}

type KpiTone = "emerald" | "indigo" | "sky" | "amber";

const TONE_MAP: Record<
  KpiTone,
  { iconBg: string; iconText: string; valueText: string }
> = {
  emerald: {
    iconBg: "bg-emerald-50",
    iconText: "text-[#056037]",
    valueText: "text-[#056037]",
  },
  indigo: {
    iconBg: "bg-indigo-50",
    iconText: "text-indigo-600",
    valueText: "text-[#111827]",
  },
  sky: {
    iconBg: "bg-sky-50",
    iconText: "text-blue-600",
    valueText: "text-[#1453d4]",
  },
  amber: {
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    valueText: "text-[#111827]",
  },
};

export function OrgKpiCard({
  icon,
  label,
  value,
  denominator,
  helper,
  progress,
  tone = "emerald",
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  denominator?: React.ReactNode;
  helper?: string;
  progress?: number;
  tone?: KpiTone;
  className?: string;
}) {
  const palette = TONE_MAP[tone];
  return (
    <Card
      className={`justify-between gap-2.5 rounded-2xl border-slate-200/80 bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:rounded-3xl sm:p-4 ${className}`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 ${palette.iconBg} ${palette.iconText}`}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[9.5px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[10.5px]">
            {label}
          </p>
          <p
            className={`mt-0.5 font-display text-2xl leading-tight font-extrabold sm:text-3xl ${palette.valueText}`}
          >
            {value}
            {denominator !== undefined && (
              <span className="ml-1 text-sm font-normal text-slate-500 sm:text-base">
                / {denominator}
              </span>
            )}
          </p>
          {helper && (
            <p className="mt-0.5 truncate text-[10.5px] text-slate-500 sm:text-xs">
              {helper}
            </p>
          )}
        </div>
      </div>

      {progress !== undefined && (
        <Progress
          value={progress}
          className="h-1.5 bg-slate-100 [&>[data-slot=progress-indicator]]:bg-[#056037]"
        />
      )}
    </Card>
  );
}
