"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Play,
  Users,
  X,
} from "lucide-react";
import {
  HeroAccentDragonfly,
  InstagramIcon,
  KeralaFolkRibbon,
  NewsOutletLogo,
} from "@/components/msf-emblem";
import {
  DISTRICT_ARCHIVE_LEADERS,
  DISTRICT_METRICS,
  EVENTS_DATA,
  INSTAGRAM_HANDLE,
  INSTAGRAM_POSTS,
  INSTAGRAM_URL,
  NEWS_ARTICLES,
  QUICK_STRIP_ITEMS,
} from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { FilmReel, type ReelItem } from "@/components/ui/film-reel";

const ARCHIVE_REEL_ITEMS: ReelItem[] = DISTRICT_ARCHIVE_LEADERS.map((leader) => ({
  src: leader.photoSrc,
  alt: `${leader.name} (${leader.duration})`,
  title: leader.name,
  caption: leader.duration,
}));

export function MsfPortal() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalConstituency, setModalConstituency] = React.useState("Malappuram");
  const [modalWing, setModalWing] = React.useState("College Unit");

  const [showAllFeatured, setShowAllFeatured] = React.useState(false);
  const [maxScrollPx, setMaxScrollPx] = React.useState(0);
  const runwayRef = React.useRef<HTMLElement | null>(null);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);

  const [aboutData, setAboutData] = React.useState({
    eyebrow: "About MSF Malappuram",
    headline:
      "Standing with every student across Malappuram's schools, colleges & universities.",
    summary:
      "Inspired by the educational renaissance championed by Prof. C.H. Muhammed Koya, MSF Malappuram works for Plus One seat parity, transparent Calicut University governance, Haritha women's empowerment, and grassroots student solidarity across 16 constituencies.",
    metrics: [...DISTRICT_METRICS] as Array<{
      label: string;
      value: string;
      detail: string;
    }>,
  });
  const [eventsList, setEventsList] = React.useState(EVENTS_DATA);
  const [igPosts, setIgPosts] = React.useState(INSTAGRAM_POSTS);
  const [igSource, setIgSource] = React.useState<"curated" | "instagram-graph">(
    "curated",
  );
  const igStageRef = React.useRef<HTMLDivElement | null>(null);
  const [igNudgePx, setIgNudgePx] = React.useState(0);
  const [formedUnits, setFormedUnits] = React.useState(0);
  const [unitTarget, setUnitTarget] = React.useState(250);
  const [spotlightOpen, setSpotlightOpen] = React.useState(false);
  const spotlightRef = React.useRef<HTMLDialogElement | null>(null);
  const spotlightTitleId = React.useId();

  React.useEffect(() => {
    const dialog = spotlightRef.current;
    if (!dialog) return;
    if (spotlightOpen && !dialog.open) dialog.showModal();
    else if (!spotlightOpen && dialog.open) dialog.close();
  }, [spotlightOpen]);

  React.useEffect(() => {
    const dialog = spotlightRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = "";
      setSpotlightOpen(false);
    };
    dialog.addEventListener("close", onClose);
    let cleanupOutside: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = e.target === dialog && isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
    return () => {
      dialog.removeEventListener("close", onClose);
      cleanupOutside?.();
    };
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((cms) => {
        if (!active || !cms) return;
        if (cms.about) {
          setAboutData(cms.about);
          if (cms.about.unitCampaignTarget) {
            setUnitTarget(Number(cms.about.unitCampaignTarget));
          }
        }
        if (Array.isArray(cms.constituencies)) {
          const total = (
            cms.constituencies as Array<{ charteredUnits?: number }>
          ).reduce((sum, c) => sum + Number(c.charteredUnits ?? 0), 0);
          setFormedUnits(total);
        }
        if (Array.isArray(cms.events)) {
          setEventsList(cms.events);
        }
        if (Array.isArray(cms.feedPosts)) {
          setIgPosts(cms.feedPosts);
        }
      })
      .catch(() => {});

    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.posts?.length) return;
        if (data.source === "instagram-graph") {
          setIgPosts(data.posts);
          setIgSource("instagram-graph");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const scrollIgFeed = (dir: -1 | 1) => {
    setIgNudgePx((prev) => Math.max(-240, Math.min(240, prev + dir * 120)));
  };

  // Non-CSS-scroll-timeline browser fallback for opposite-row scrollytelling
  React.useEffect(() => {
    const stage = igStageRef.current;
    if (!stage || igPosts.length === 0) return;

    const prefersMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    ).matches;
    const nativeSupported =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

    if (!prefersMotion || nativeSupported) return;

    stage.classList.add("feed-scrolly-fallback");
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const raw = total > 0 ? (window.innerHeight - rect.top) / total : 0.5;
      const clamped = Math.min(1, Math.max(0, raw));
      stage.style.setProperty("--feed-progress", clamped.toFixed(4));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stage.classList.remove("feed-scrolly-fallback");
    };
  }, [igPosts.length]);

  const { row1Feed, row2Feed } = React.useMemo(() => {
    if (igPosts.length === 0) return { row1Feed: [], row2Feed: [] };
    const base1 = igPosts.filter((_, i) => i % 2 === 0);
    const base2 = igPosts.length > 1 ? igPosts.filter((_, i) => i % 2 === 1) : base1;

    const expandRow = (base: typeof igPosts) => {
      const out: Array<{ post: (typeof igPosts)[number]; isClone: boolean; key: string }> = [];
      const minCards = 10;
      let pass = 0;
      while (out.length < minCards) {
        for (let i = 0; i < base.length; i++) {
          out.push({
            post: base[i],
            isClone: pass > 0,
            key: `${base[i].id}-p${pass}-${i}`,
          });
        }
        pass += 1;
      }
      return out;
    };

    return {
      row1Feed: expandRow(base1),
      row2Feed: expandRow(base2),
    };
  }, [igPosts]);

  const openJoinWith = (constituency = "Malappuram", wing = "College Unit") => {
    setModalConstituency(constituency);
    setModalWing(wing);
    setModalOpen(true);
  };

  const scrollCarousel = (dir: -1 | 1) => {
    const runway = runwayRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!runway || !viewport || !track) return;

    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (maxOffset <= 0) return;

    const runwayTopInDoc = window.scrollY + runway.getBoundingClientRect().top;
    const currentOffset = Math.min(
      maxOffset,
      Math.max(0, window.scrollY - runwayTopInDoc),
    );
    const step = Math.max(320, viewport.clientWidth * 0.36);
    const targetOffset = Math.min(
      maxOffset,
      Math.max(0, currentOffset + dir * step),
    );

    window.scrollTo({
      top: runwayTopInDoc + targetOffset,
      behavior: "smooth",
    });
  };

  // Sticky page-scroll runway: keeps Featured Events pinned until all cards scroll past
  React.useEffect(() => {
    const runway = runwayRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (showAllFeatured || !runway || !viewport || !track) {
      setMaxScrollPx(0);
      if (track) track.style.transform = "";
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
      return;
    }

    const prefersMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    ).matches;

    const slides = Array.from(
      track.querySelectorAll<HTMLElement>(".programme-slide"),
    );
    const animations = new Map<HTMLElement, Animation>();

    if (prefersMotion) {
      slides.forEach((slide) => {
        const anim = slide.animate(
          [
            {
              offset: 0,
              transform: "translateY(26px) rotate(6.5deg) scale(0.94)",
              opacity: 0.72,
            },
            {
              offset: 0.24,
              transform: "translateY(0px) rotate(0deg) scale(1)",
              opacity: 1,
            },
            {
              offset: 0.76,
              transform: "translateY(0px) rotate(0deg) scale(1)",
              opacity: 1,
            },
            {
              offset: 1,
              transform: "translateY(26px) rotate(-6.5deg) scale(0.94)",
              opacity: 0.72,
            },
          ],
          { duration: 1, fill: "both" },
        );
        anim.pause();
        animations.set(slide, anim);
      });
    }

    let maxOffset = 0;
    let rafId = 0;

    const updateFrame = () => {
      rafId = 0;
      const rRect = runway.getBoundingClientRect();
      const progress =
        maxOffset > 0 ? Math.min(1, Math.max(0, -rRect.top / maxOffset)) : 0;

      track.style.transform = `translate3d(${-progress * maxOffset}px, 0, 0)`;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
      }

      if (prefersMotion) {
        const vRect = viewport.getBoundingClientRect();
        slides.forEach((slide) => {
          const anim = animations.get(slide);
          if (!anim) return;
          const sRect = slide.getBoundingClientRect();
          const total = vRect.width + sRect.width;
          if (total <= 0) return;
          const raw = (vRect.right - sRect.left) / total;
          anim.currentTime = Math.min(1, Math.max(0, raw));
        });
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateFrame);
    };

    const measure = () => {
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      maxOffset = nextMax;
      setMaxScrollPx((prev) => (Math.abs(prev - nextMax) > 1 ? nextMax : prev));
      updateFrame();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    measure();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      animations.forEach((anim) => anim.cancel());
    };
  }, [showAllFeatured, eventsList.length]);

  return (
    <div className="min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#f5cf00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0d1117]"
      >
        Skip to main content
      </a>

      {/* 1. Editorial Swiss-Kerala Hero + Scalloped Yellow Campaign Bar */}
      <div className="bg-[var(--surface-bg)] text-[var(--ink-primary)]">
        <SiteHeader onOpenJoin={() => openJoinWith()} />

        <section className="relative overflow-x-clip px-5 pt-12 pb-16 sm:px-8 lg:pt-16 lg:pb-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Left Column */}
            <div className="reveal-rise lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="inline-block rounded bg-[#1d56d4] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  16 Constituencies · MSF Malappuram District
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-12 rounded-full bg-amber-100/80 blur-[1px] sm:inline-block"
                />
              </div>

              <h1 className="mt-4 font-display text-5xl leading-[0.94] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)] sm:text-6xl lg:text-[4.5rem]">
                Learn. Struggle.
                <span className="block">Serve Together.</span>
              </h1>

              {/* Colorful Kerala-inspired illustration divider ribbon */}
              <div className="mt-5 max-w-md">
                <KeralaFolkRibbon className="h-7 w-full sm:h-8" />
              </div>

              {/* Bold Malayalam Motto */}
              <p className="mt-4 font-display text-2xl leading-[1.22] font-extrabold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl lg:text-[2.1rem]">
                അറിവ് · സമരം · സേവനം
                <span className="block">മലപ്പുറം ജില്ലാ കമ്മിറ്റി</span>
              </p>

              <div className="mt-5 h-[1.5px] w-full max-w-md bg-[var(--ink-primary)]/85" />

              <p className="mt-4 font-display text-xs font-extrabold uppercase tracking-wide sm:text-sm">
                <span className="text-[#e1341e]">2026–2027 Term</span>
                <span className="mx-2 text-slate-400">|</span>
                <span className="text-[var(--ink-primary)]">
                  Malappuram Campus Collective
                </span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openJoinWith()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e1341e] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#c82315] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
                >
                  <span>Join MSF Unit</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setSpotlightOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-5 py-2.5 text-xs font-bold text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Watch District Spotlight</span>
                </button>
              </div>
            </div>

            {/* Hero Right Column: Framed Tactile Showcase + Overlapping Cutout */}
            <div className="relative mx-auto w-full max-w-xl lg:col-span-6">
              <HeroAccentDragonfly className="pointer-events-none absolute -bottom-8 -left-9 z-20 hidden h-14 w-14 -rotate-12 sm:block" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#d8dade] shadow-sm">
                <img
                  src="/images/hero-showcase.jpg"
                  alt="MSF Malappuram editorial diorama featuring an emerald hardcover book, crimson megaphone, yellow pen nib, teal paper dove, and round glasses"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setSpotlightOpen(true)}
                  aria-label="Play MSF Malappuram District Spotlight"
                  className="absolute top-1/2 left-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#fde01c] text-[#141414] shadow-lg transition hover:scale-105 hover:bg-[#f5cf00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom-right overlapping leader stamp motif */}
              <div className="absolute -right-2 -bottom-6 z-20 w-18 overflow-hidden rounded-xl border-[1.5px] border-[#141414] bg-white p-1 shadow-md sm:-right-4 sm:w-22">
                <img
                  src="/images/leaders/ch-muhammed-koya.jpg"
                  alt="Prof. C.H. Muhammed Koya"
                  className="aspect-[4/4.6] w-full rounded-lg object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Two-Tier Scalloped Yellow Unit Campaign Banner */}
        <div className="relative">
          <div aria-hidden="true" className="scallop-row-cream" />
          <div aria-hidden="true" className="scallop-row-cream-deep" />
          <div aria-hidden="true" className="scallop-row-gold" />

          <div className="bg-[#fde01c] px-5 pt-4 pb-8 text-[#141414] sm:px-8 sm:pt-5 sm:pb-9">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
                  {formedUnits} Units
                </p>
                <p className="mt-1 text-xs font-bold">
                  to the {unitTarget}-unit district goal
                </p>
              </div>

              <div className="w-full max-w-md rounded-2xl border-[1.5px] border-[#141414] bg-white px-5 py-3 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-bold text-[#141414]">
                  <span>District Unit Campaign</span>
                  <span>
                    {unitTarget > 0
                      ? Math.min(100, Math.round((formedUnits / unitTarget) * 100))
                      : 0}
                    % Formed
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200"
                >
                  <div
                    className="h-full rounded-full bg-[#e1341e] transition-all duration-500"
                    style={{
                      width: `${
                        unitTarget > 0
                          ? Math.min(100, Math.round((formedUnits / unitTarget) * 100))
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <Link
                href="/units"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#141414] shadow-xs transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
              >
                Explore Unit Tally
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* 3-Column Quick-Action Bar Directly Below Hero */}
        <section
          aria-label="Quick navigation"
          className="border-b border-[var(--surface-border)] bg-[var(--surface-card)]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[var(--surface-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {QUICK_STRIP_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group flex items-center justify-between px-6 py-7 transition hover:bg-[var(--surface-muted)] sm:px-8 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ring-focus)]"
              >
                <div>
                  <span className="font-display block text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--ink-secondary)]">
                    {item.subtitle}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--accent-link)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* 2. Featured Events Sticky Horizontal Runway */}
        <section
          id="featured-events"
          ref={runwayRef}
          style={{
            height:
              !showAllFeatured && maxScrollPx > 0
                ? `calc(100dvh + ${Math.round(maxScrollPx)}px)`
                : undefined,
          }}
          className="relative"
        >
          <div
            className={
              !showAllFeatured && maxScrollPx > 0
                ? "sticky top-0 flex min-h-dvh flex-col justify-center overflow-x-clip py-12"
                : "py-16 lg:py-20"
            }
          >
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
                <h2 className="text-4xl font-extrabold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.75rem]">
                  Featured events
                </h2>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAllFeatured((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:border-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                  >
                    <span>{showAllFeatured ? "carousel view" : "grid view"}</span>
                  </button>

                  <Link
                    href="/events"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:border-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                  >
                    <span>all events</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {!showAllFeatured && (
                    <>
                      <button
                        type="button"
                        onClick={() => scrollCarousel(-1)}
                        aria-label="Previous featured events"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollCarousel(1)}
                        aria-label="Next featured events"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white transition hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {!showAllFeatured && (
                <div
                  aria-hidden="true"
                  className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-[var(--surface-border)]"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-[var(--brand-emerald)] transition-transform duration-75"
                    style={{ transform: "scaleX(0.06)" }}
                  />
                </div>
              )}

              <div
                ref={viewportRef}
                className={showAllFeatured ? "" : "-my-6 overflow-x-clip py-8"}
              >
                {eventsList.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center">
                    <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      No featured events published yet
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      Add events and reports in the Admin Portal to feature them here.
                    </p>
                    <Link
                      href="/admin"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                    >
                      <span>Open Admin</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                <div
                  ref={trackRef}
                  className={
                    showAllFeatured
                      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                      : "flex gap-6 will-change-transform"
                  }
                >
                  {eventsList.map((item) => (
                    <article
                      key={item.id}
                      className={`msf-card flex flex-col overflow-hidden rounded-[24px] border border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs ${
                        showAllFeatured
                          ? "transition hover:-translate-y-0.5 hover:shadow-md"
                          : "programme-slide w-[78%] shrink-0 sm:w-[44%] lg:w-[30.5%]"
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface-muted)]">
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00] backdrop-blur-sm">
                          {item.tag}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {item.subtitle}
                            </p>
                          </div>

                          <Link
                            href={`/events#${item.id}`}
                            aria-label={`Open full report for ${item.title}`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eff4ff] text-[#1d63dc] transition hover:bg-[#dbeafe] dark:bg-[#1e293b] dark:text-[#60a5fa] dark:hover:bg-[#334155] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[var(--surface-border)] pt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                          <span>{item.date}</span>
                          <span>{item.photos.length} photos · Report</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Section */}
        <section
          id="about"
          className="border-y border-[var(--surface-border)] bg-[var(--surface-card)]"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]">
                  {aboutData.eyebrow}
                </p>
                <h2 className="mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  {aboutData.headline}
                </h2>
              </div>
              <div className="space-y-4 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {aboutData.summary}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/committee"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                  >
                    <span>Meet District Committee</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/units"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] px-5 py-2.5 text-xs font-semibold hover:bg-[var(--surface-muted)]"
                  >
                    <span>Live Unit Campaign</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 divide-y divide-[var(--surface-border)] rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {aboutData.metrics.map((item) => (
                <div key={item.label} className="p-6">
                  <p className="font-mono text-3xl font-bold tracking-tight text-[var(--brand-emerald)] sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{item.label}</p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Events Highlight Cards */}
        <section
          id="events"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]">
                Reports &amp; Highlights
              </p>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Recent district events
              </h2>
            </div>

            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-5 py-2.5 text-xs font-semibold hover:border-[var(--ink-primary)]"
            >
              <span>View all event reports &amp; photos</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {eventsList.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center">
              <p className="font-display text-lg font-bold">
                No district event reports recorded yet
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                Publish event details, outcomes, and photographs via Admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {eventsList.slice(0, 3).map((ev) => (
                <article
                  key={ev.id}
                  className="msf-card flex flex-col justify-between rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-5 shadow-xs"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between text-xs">
                      <span className="rounded-full bg-[var(--brand-emerald)] px-3 py-0.5 font-semibold text-white">
                        {ev.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[var(--ink-secondary)]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.date}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {ev.report.overview}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--surface-border)] pt-4 text-xs">
                    <span className="inline-flex items-center gap-1 font-mono text-[var(--ink-secondary)]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.venue}
                    </span>
                    <Link
                      href={`/events#${ev.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-[var(--brand-emerald)] hover:underline"
                    >
                      <span>Report &amp; photos</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 5. Instagram Feed (@msf_malappuram_dc_official) */}
        <section
          id="instagram"
          className="overflow-x-clip border-y border-[var(--surface-border)] bg-[var(--surface-card)] py-16 lg:py-22"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e1306c]">
                  <InstagramIcon className="h-4 w-4" />
                  <span>
                    Instagram · {INSTAGRAM_HANDLE}
                    {igSource === "instagram-graph" ? " · Live Feed" : ""}
                  </span>
                </p>
                <h2 className="mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  From the district feed
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>{INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => scrollIgFeed(-1)}
                  aria-label="Nudge district feed tracks"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollIgFeed(1)}
                  aria-label="Nudge district feed tracks forward"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white transition hover:bg-[#1e293b]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {igPosts.length === 0 ? (
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-bg)] p-10 text-center">
                <p className="font-display text-lg font-bold">
                  No district feed posters uploaded yet
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  Upload posters in Admin or configure `INSTAGRAM_ACCESS_TOKEN` for live Instagram sync.
                </p>
              </div>
            </div>
          ) : (
            <div
              ref={igStageRef}
              className="feed-scrolly-stage space-y-6 overflow-x-clip py-1"
            >
              {[
                {
                  id: "row1",
                  items: row1Feed,
                  trackClass: "feed-row-right",
                  offsetPx: igNudgePx,
                },
                {
                  id: "row2",
                  items: row2Feed,
                  trackClass: "feed-row-left",
                  offsetPx: -igNudgePx,
                },
              ].map((row) => (
                <div
                  key={row.id}
                  className="transition-transform duration-500 ease-out"
                  style={{ transform: `translate3d(${row.offsetPx}px, 0, 0)` }}
                >
                  <div
                    className={`${row.trackClass} flex w-max gap-5 will-change-transform`}
                  >
                    {row.items.map(({ post, isClone, key }) => (
                      <a
                        key={key}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isClone ? -1 : undefined}
                        aria-hidden={isClone || undefined}
                        aria-label={
                          isClone
                            ? undefined
                            : `${post.caption} (${post.timestamp})`
                        }
                        className="group block w-[225px] shrink-0 sm:w-[255px] lg:w-[276px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-focus)]"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)] shadow-xs ring-1 ring-black/5">
                          <img
                            src={post.imageSrc}
                            alt={isClone ? "" : post.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111827]/75 text-white backdrop-blur-xs transition group-hover:bg-[#111827]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-medium text-[var(--ink-secondary)]">
                          {post.timestamp}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 6. Featured News & Articles */}
        <section
          id="news"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Featured news &amp; articles
            </h2>

            <button
              type="button"
              onClick={() => openJoinWith("Malappuram", "College Unit")}
              className="inline-flex items-center gap-2 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033]"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Join MSF Unit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="msf-card flex flex-col overflow-hidden rounded-[24px] border border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface-muted)]"
                >
                  <img
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </a>

                <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2">
                          <NewsOutletLogo publisher={article.publisherId} compact />
                        </div>
                        <h3 className="text-lg font-extrabold leading-snug tracking-tight text-[var(--ink-primary)] line-clamp-2">
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#1453d4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                          >
                            {article.title}
                          </a>
                        </h3>
                      </div>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read article on ${article.publisherName}: ${article.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1453d4] text-white transition hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <p className="mt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                    {article.date}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* District Visual Archive Film Reel (Home Page Only) */}
      <section
        aria-label="District Visual Archive"
        className="overflow-x-clip border-t border-[var(--surface-border)] bg-[var(--surface-bg)] pt-16 pb-10 text-[var(--ink-primary)] sm:pt-20 sm:pb-12"
      >
        <p className="mb-8 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-secondary)]">
          District Visual Archive · Drag or Swipe Sideways
        </p>
        <FilmReel
          items={ARCHIVE_REEL_ITEMS}
          label="MSF MALAPPURAM"
          bend={1}
          drift={20}
        />
      </section>

      <SiteFooter />

      <JoinModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultConstituency={modalConstituency}
        defaultWing={modalWing}
      />

      {/* District Spotlight Native Dialog */}
      <dialog
        ref={spotlightRef}
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        aria-labelledby={spotlightTitleId}
        className="w-full max-w-2xl rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-0 text-[var(--ink-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--surface-border)] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--brand-emerald)]">
              MSF Malappuram · District Spotlight
            </p>
            <h2 id={spotlightTitleId} className="font-display text-lg font-extrabold">
              Learn. Struggle. Serve Together.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => spotlightRef.current?.close()}
            aria-label="Close spotlight"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[#0b101b]">
            <img
              src="/images/hero-auditorium.jpg"
              alt="MSF Malappuram District Convention Auditorium"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {aboutData.summary}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href="/events"
              onClick={() => spotlightRef.current?.close()}
              className="rounded-full bg-[#056037] px-4 py-2 text-xs font-bold text-white"
            >
              Browse Event Reports
            </Link>
            <Link
              href="/units"
              onClick={() => spotlightRef.current?.close()}
              className="rounded-full bg-[#fde01c] px-4 py-2 text-xs font-bold text-[#141414]"
            >
              View Unit Campaign ({formedUnits}/{unitTarget})
            </Link>
            <Link
              href="/committee"
              onClick={() => spotlightRef.current?.close()}
              className="rounded-full border border-[var(--surface-border)] px-4 py-2 text-xs font-bold"
            >
              16 Constituency Directory
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}
