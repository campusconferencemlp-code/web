"use client";

import * as React from "react";
import Link from "next/link";
import { MsfEmblem } from "@/components/msf-emblem";
import { DISTRICT_ARCHIVE_LEADERS, INSTAGRAM_URL } from "@/data/msf-data";
import { JoinModal } from "@/components/join-modal";
import { FilmReel, type ReelItem } from "@/components/ui/film-reel";

const REEL_ITEMS: ReelItem[] = DISTRICT_ARCHIVE_LEADERS.map((leader) => ({
  src: leader.photoSrc,
  alt: `${leader.name} (${leader.duration})`,
  title: leader.name,
  caption: leader.duration,
}));

export function SiteFooter() {
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [defaultWing, setDefaultWing] = React.useState("College Unit");

  const openModal = (wing: string) => {
    setDefaultWing(wing);
    setJoinOpen(true);
  };

  return (
    <>
      <section
        aria-label="District Film Reel"
        className="overflow-x-clip border-t border-[var(--surface-border)] bg-[var(--surface-bg)] pt-16 pb-10 text-[var(--ink-primary)] sm:pt-20 sm:pb-12"
      >
        <p className="mb-8 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-secondary)]">
          District Visual Archive · Drag or Swipe Sideways
        </p>
        <FilmReel
          items={REEL_ITEMS}
          label="MSF MALAPPURAM"
          bend={1}
          drift={20}
        />
      </section>

      <footer className="bg-[#161616] text-white">
        {/* Kerala Heritage Panorama seated flush on top of the dark footer box */}
        <div className="relative w-full bg-white">
          <img
            src="/images/malappuram-panorama.png"
            alt="Illustrated panorama of Malappuram and Kerala heritage landmarks including Pookkottur Gate, coastal bridge, riverfront, and football"
            loading="lazy"
            className="block h-auto w-full select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[15%] min-h-6 max-h-20"
            style={{
              background:
                "linear-gradient(to bottom, rgba(22, 22, 22, 0) 0%, rgba(22, 22, 22, 0.55) 55%, #161616 100%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-5 pt-10 pb-8 sm:px-8 lg:pt-12">
          {/* Top-right Support Row */}
          <div className="mb-10 flex flex-wrap items-center justify-end gap-3 text-xs sm:text-sm">
            <span className="text-white/80">Need help? Please contact</span>
            <button
              type="button"
              onClick={() => openModal("Vidya Helpdesk")}
              className="rounded-full bg-[#f5cf00] px-4 py-1.5 text-xs font-bold text-[#111111] transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Support
            </button>
          </div>

          {/* Main 2-Column Editorial Split */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Monogram/Wordmark + Dividers + Register Pill */}
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-flex flex-col items-start gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]"
              >
                <div className="flex items-center gap-3.5">
                  <MsfEmblem className="h-12 w-12 text-white" />
                  <span className="font-display text-5xl leading-none font-black tracking-[-0.04em] text-white sm:text-6xl">
                    MSF
                  </span>
                </div>
                <span className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-white/85">
                  Malappuram District Committee
                </span>
              </Link>

              <hr className="my-7 border-white/25" />

              <p className="font-display text-2xl leading-snug font-bold tracking-tight text-white sm:text-[1.7rem]">
                Unit Campaign 2026
                <br />
                Down Hill, Malappuram
              </p>

              <hr className="my-7 border-white/25" />

              <button
                type="button"
                onClick={() => openModal("College Unit")}
                className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/45 px-9 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#161616] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]"
              >
                Register Now
              </button>
            </div>

            {/* Right Column: Organization Title + Address + Phones + Email */}
            <div className="lg:col-span-7 lg:pl-12">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.85rem]">
                Muslim Students Federation
              </h2>

              <div className="mt-8 space-y-6 text-sm leading-relaxed font-medium text-white/90 sm:text-base">
                <address className="not-italic">
                  MSF Malappuram District Committee Office,
                  <br />
                  Down Hill, Malappuram - 676519, Kerala, India
                </address>

                <p className="font-mono text-sm tracking-wide sm:text-base">
                  <a
                    href="tel:+919847021001"
                    className="transition hover:text-[#f5cf00]"
                  >
                    +91 98470 21001
                  </a>
                  {", "}
                  <a
                    href="tel:+919847021002"
                    className="transition hover:text-[#f5cf00]"
                  >
                    +91 98470 21002
                  </a>
                </p>

                <div className="space-y-1.5">
                  <p className="font-mono text-sm tracking-wide sm:text-base">
                    <a
                      href="tel:+919847021003"
                      className="transition hover:text-[#f5cf00]"
                    >
                      +91 98470 21003
                    </a>
                  </p>
                  <p>
                    <a
                      href="mailto:office@msfmalappuram.org"
                      className="transition hover:text-[#f5cf00]"
                    >
                      office@msfmalappuram.org
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hairline & Fine-Print Row */}
          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <Link href="/committee" className="transition hover:text-white">
                Committee
              </Link>
              <Link href="/events" className="transition hover:text-white">
                Events
              </Link>
              <Link href="/gallery" className="transition hover:text-white">
                Gallery
              </Link>
              <Link href="/units" className="transition hover:text-white">
                Units
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Instagram
              </a>
            </nav>

            <p className="text-white/70">
              MSF Malappuram · Learn · Struggle · Serve
            </p>
          </div>
        </div>
      </footer>

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultWing={defaultWing}
      />
    </>
  );
}
