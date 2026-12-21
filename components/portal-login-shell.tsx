"use client";

import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";

export function PortalLoginShell({
  badge,
  title,
  subtitle,
  children,
}: {
  portalKey?: "admin" | "constituency" | "localbody";
  badge: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#f4f7f5] px-4 py-10 text-[#0f172a]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#056037]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-[#ffd41c]/20 blur-3xl"
      />

      <Card className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-[28px] border-slate-200/80 bg-white p-0 shadow-[0_24px_64px_rgba(15,23,42,0.08)] md:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="flex flex-col justify-between bg-[#056037] p-7 text-white sm:p-9 md:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffd41c]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{badge}</span>
            </div>

            <h1 className="mt-5 font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-7">
          {children}
        </div>
      </Card>
    </div>
  );
}
