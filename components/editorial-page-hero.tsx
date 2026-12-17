"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";

export interface EditorialHeroLink {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
}

export interface EditorialPageHeroProps {
  title: string;
  subtitle: string;
  heroImageSrc?: string;
  heroImageAlt?: string;
  anchorLabel: string;
  anchorHref: string;
  links?: EditorialHeroLink[];
  heroAction?: React.ReactNode;
  subBarRight?: React.ReactNode;
}

export function EditorialPageHero({
  title,
  subtitle,
  heroImageSrc = "/images/page-hero-banner.jpg",
  heroImageAlt = "msf Malappuram gathering",
  anchorLabel,
  anchorHref,
  links = [],
  heroAction,
  subBarRight,
}: EditorialPageHeroProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0a1324] text-white">
        <img
          src={heroImageSrc}
          alt={heroImageAlt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_42%] opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071021]/92 via-[#09152b]/72 to-[#071021]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071021]/85 via-transparent to-[#071021]/45"
        />

        <div className="relative mx-auto flex min-h-[270px] max-w-7xl flex-col justify-end px-5 py-12 sm:min-h-[320px] sm:px-8 lg:min-h-[360px] lg:py-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h1 className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {subtitle}
              </p>

              <a
                href={anchorHref}
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#f5cf00] transition hover:text-[#ffe44d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]"
              >
                <span>{anchorLabel}</span>
                <ArrowDown className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {heroAction && <div className="shrink-0">{heroAction}</div>}
          </div>
        </div>
      </section>

      {(links.length > 0 || subBarRight) && (
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <nav
              aria-label="Page sections"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {links.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-xs font-medium transition ${
                      item.active
                        ? "font-bold text-[#0f172a]"
                        : "text-slate-600 hover:text-[#0f172a]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowDown className="h-3 w-3 text-[#1d63dc]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.onClick}
                    className={`inline-flex items-center gap-1 text-xs font-medium transition ${
                      item.active
                        ? "font-bold text-[#0f172a]"
                        : "text-slate-600 hover:text-[#0f172a]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowDown className="h-3 w-3 text-[#1d63dc]" aria-hidden="true" />
                  </button>
                ),
              )}
            </nav>

            {subBarRight && (
              <div className="flex flex-wrap items-center gap-2">
                {subBarRight}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
