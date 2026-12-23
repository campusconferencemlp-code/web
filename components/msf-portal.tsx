"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Play,
  Users,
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
  formatCampaignProgress,
  INITIAL_UPCOMING_EVENTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_POSTS,
  INSTAGRAM_URL,
  isPublicConstituency,
  NEWS_ARTICLES,
  QUICK_STRIP_ITEMS,
  type GalleryFolder,
  type GalleryPhoto,
  type UpcomingScheduleItem,
} from "@/data/msf-data";
import type {
  AboutSettings,
  CmsSnapshot,
  UnitConferenceArchiveImage,
} from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FilmReel, type ReelItem } from "@/components/ui/film-reel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const ARCHIVE_REEL_ITEMS: ReelItem[] = DISTRICT_ARCHIVE_LEADERS.map((leader) => ({
  src: leader.photoSrc,
  alt: `${leader.name} (${leader.duration})`,
  title: leader.name,
  caption: leader.duration,
}));

export function MsfPortal({
  initialCms,
}: {
  initialCms?: Pick<
    CmsSnapshot,
    "about" | "events" | "feedPosts" | "upcomingEvents" | "constituencies"
  > & {
    unitConferencesCount?: number;
    panchayathsCount?: number;
    unitConferenceArchiveImages?: UnitConferenceArchiveImage[];
    galleryFolders?: GalleryFolder[];
    galleryPhotos?: GalleryPhoto[];
  };
}) {
  const router = useRouter();
  const [showAllFeatured, setShowAllFeatured] = React.useState(false);
  const [maxScrollPx, setMaxScrollPx] = React.useState(0);
  const runwayRef = React.useRef<HTMLElement | null>(null);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);

  const [aboutData, setAboutData] = React.useState<AboutSettings>(() => ({
    eyebrow: "About msf Malappuram",
    headline:
      "Standing with every student across Malappuram's schools, colleges & universities.",
    summary:
      "Inspired by the educational renaissance championed by Prof. C.H. Muhammed Koya, msf Malappuram works for Plus One seat parity, transparent Calicut University governance, Haritha women's empowerment, and grassroots student solidarity across 16 constituencies.",
    unitCampaignTarget: 2000,
    heroImageSrc: "/images/hero-showcase.jpg",
    heroCtaLabel: "Unit Registration",
    heroCtaHref: "/units?report=1",
    campaignCtaLabel: "Explore Unit Tally",
    campaignCtaHref: "/units",
    metrics: [...DISTRICT_METRICS],
    ...initialCms?.about,
  }));
  const [eventsList, setEventsList] = React.useState(
    () => initialCms?.events ?? EVENTS_DATA,
  );
  const [igPosts, setIgPosts] = React.useState(
    () => initialCms?.feedPosts ?? INSTAGRAM_POSTS,
  );
  const [upcomingList, setUpcomingList] = React.useState<UpcomingScheduleItem[]>(
    () => initialCms?.upcomingEvents ?? INITIAL_UPCOMING_EVENTS,
  );
  const galleryFolders = initialCms?.galleryFolders ?? [];
  const galleryPhotos = initialCms?.galleryPhotos ?? [];
  const [upcomingFilter, setUpcomingFilter] = React.useState<
    "all" | "event" | "unit"
  >("all");
  const archiveReelItems = React.useMemo(() => {
    const conferenceImages = initialCms?.unitConferenceArchiveImages ?? [];
    if (conferenceImages.length === 0) return ARCHIVE_REEL_ITEMS;
    return conferenceImages.map((image) => ({
      src: image.photoSrc,
      alt: image.photoAlt,
    }));
  }, [initialCms?.unitConferenceArchiveImages]);
  const igStageRef = React.useRef<HTMLDivElement | null>(null);
  const [igNudgePx, setIgNudgePx] = React.useState(0);
  const [formedUnits, setFormedUnits] = React.useState(() =>
    (initialCms?.constituencies ?? []).filter((c) => isPublicConstituency(c.id)).reduce(
      (sum, c) => sum + Number(c.charteredUnits ?? 0),
      0,
    ),
  );
  const [constituenciesCount, setConstituenciesCount] = React.useState(
    () => initialCms?.constituencies?.filter((c) => isPublicConstituency(c.id)).length ?? 16,
  );
  const [unitTarget, setUnitTarget] = React.useState(() => {
    const constSum = (initialCms?.constituencies ?? []).filter((c) => isPublicConstituency(c.id)).reduce(
      (s, c) => s + Number(c.targetUnits ?? 0),
      0,
    );
    return constSum > 0
      ? constSum
      : Number(initialCms?.about?.unitCampaignTarget ?? 0);
  });
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0, active: false });

  const aboutHighlightMetrics = [
    {
      label: "Assembly Constituencies",
      value: String(constituenciesCount),
      detail: "Malappuram district network",
    },
    {
      label: "Panchayaths",
      value: "94",
      detail: "Across Malappuram district",
    },
    {
      label: "Municipalities",
      value: "12",
      detail: "Urban local bodies",
    },
  ];

  const renderConfiguredCta = (
    label: string,
    href: string,
    className: string,
    withArrow = false,
  ) => {
    const cleanHref = href.trim();
    const content = (
      <>
        <span>{label}</span>
        {withArrow && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
      </>
    );

    if (!cleanHref || cleanHref === "#join") {
      return (
        <Button asChild className={className}>
          <Link href="/units?report=1">{content}</Link>
        </Button>
      );
    }

    if (/^https?:\/\//i.test(cleanHref)) {
      return (
        <Button asChild className={className}>
          <a href={cleanHref} target="_blank" rel="noopener noreferrer">
            {content}
          </a>
        </Button>
      );
    }

    if (cleanHref.startsWith("#")) {
      return (
        <Button asChild className={className}>
          <a href={cleanHref}>{content}</a>
        </Button>
      );
    }

    return (
      <Button asChild className={className}>
        <Link href={cleanHref}>{content}</Link>
      </Button>
    );
  };

  React.useEffect(() => {
    if (!initialCms) return;
    if (initialCms.about) {
      setAboutData(initialCms.about);
      if (initialCms.about.unitCampaignTarget) {
        setUnitTarget(Number(initialCms.about.unitCampaignTarget));
      }
    }
    if (Array.isArray(initialCms.constituencies)) {
      const publicConstituencies = initialCms.constituencies.filter((c) => isPublicConstituency(c.id));
      setConstituenciesCount(publicConstituencies.length);
      setFormedUnits(
        publicConstituencies.reduce(
          (sum, c) => sum + Number(c.charteredUnits ?? 0),
          0,
        ),
      );
    }
    if (Array.isArray(initialCms.events)) {
      setEventsList(initialCms.events);
    }
    if (Array.isArray(initialCms.feedPosts)) {
      setIgPosts(initialCms.feedPosts);
    }
    if (Array.isArray(initialCms.upcomingEvents)) {
      setUpcomingList(initialCms.upcomingEvents);
    }
  }, [initialCms]);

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
          const publicConstituencies = (
            cms.constituencies as Array<{ id: string; charteredUnits?: number; targetUnits?: number }>
          ).filter((c) => isPublicConstituency(c.id));
          setConstituenciesCount(publicConstituencies.length);
          const total = publicConstituencies.reduce(
            (sum, c) => sum + Number(c.charteredUnits ?? 0),
            0,
          );
          setFormedUnits(total);
          const panList = Array.isArray(cms.panchayaths)
            ? (
                cms.panchayaths as Array<{
                  constituencyId?: string;
                  targetUnits?: number;
                }>
              ).filter((p) => isPublicConstituency(p.constituencyId ?? ""))
            : [];
          const panTarget = panList.reduce(
            (sum, p) => sum + Number(p.targetUnits ?? 0),
            0,
          );
          const constTarget = publicConstituencies.reduce(
            (sum, c) => sum + Number(c.targetUnits ?? 0),
            0,
          );
          if (panTarget > 0 || constTarget > 0) {
            setUnitTarget(panTarget > 0 ? panTarget : constTarget);
          }
        }
        if (Array.isArray(cms.events)) {
          setEventsList(cms.events);
        }
        if (Array.isArray(cms.feedPosts)) {
          setIgPosts(cms.feedPosts);
        }
        if (Array.isArray(cms.upcomingEvents)) {
          setUpcomingList(cms.upcomingEvents);
        }
      })
      .catch(() => { });

    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.posts?.length) return;
        if (data.source === "instagram-graph") {
          setIgPosts(data.posts);
        }
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, [initialCms]);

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
        <SiteHeader onOpenJoin={() => router.push("/units?report=1")} />

        <section className="relative overflow-x-clip px-4 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
            {/* Hero Left Column */}
            <div className="reveal-rise lg:col-span-6">
              <h1 className="font-mizhav text-[2.6rem] leading-[1.16] font-normal tracking-normal text-[var(--ink-primary)] sm:text-6xl lg:text-[4.5rem]">
                അതിജീവനത്തിന്റെ
                <span className="block">ഇന്നലെകൾ</span>
                <span className="block">നിറമുള്ള നാളെകൾ...</span>
              </h1>

              {/* Colorful Kerala-inspired illustration divider ribbon */}
              <div className="mt-5 max-w-md">
                <KeralaFolkRibbon className="h-7 w-full sm:h-8" />
              </div>

              {/* District Committee Malayalam Subheading */}
              <p className="font-anek mt-4 text-xl leading-[1.28] font-normal tracking-[-0.02em] text-[var(--ink-primary)] sm:text-2xl lg:text-[1.75rem]">
                msf മലപ്പുറം ജില്ലാ കമ്മിറ്റി
              </p>

              <div className="mt-6 h-[1.5px] w-full max-w-md bg-[var(--ink-primary)]/85" />

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                {renderConfiguredCta(
                  aboutData.heroCtaLabel?.trim() &&
                    aboutData.heroCtaLabel.trim() !== "Join msf Unit" &&
                    aboutData.heroCtaLabel.trim() !== "Register A unit"
                    ? aboutData.heroCtaLabel.trim()
                    : "Unit Registration",
                  aboutData.heroCtaHref?.trim() || "#join",
                  "h-auto rounded-full bg-[#e1341e] px-6 py-3 text-xs font-bold text-white shadow-xs hover:bg-[#c82315] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]",
                  true,
                )}
              </div>
            </div>

            {/* Hero Right Column: 3D Perspective Portrait Poster Frame */}
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[410px] lg:col-span-6">
              <HeroAccentDragonfly className="pointer-events-none absolute -bottom-8 -left-9 z-20 hidden h-14 w-14 -rotate-12 sm:block" />

              <div
                style={{ perspective: "1200px" }}
                onPointerMove={(e) => {
                  if (
                    window.matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                  ) {
                    return;
                  }
                  const rect = e.currentTarget.getBoundingClientRect();
                  const px = (e.clientX - rect.left) / rect.width - 0.5;
                  const py = (e.clientY - rect.top) / rect.height - 0.5;
                  setTilt({
                    rx: Math.round(-py * 12 * 100) / 100,
                    ry: Math.round(px * 14 * 100) / 100,
                    active: true,
                  });
                }}
                onPointerLeave={() =>
                  setTilt({ rx: 0, ry: 0, active: false })
                }
                className="relative"
              >
                {/* Offset 3D Yellow & Cobalt Depth Layer */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-[1.5px] border-[#141414] bg-[#f0bd00]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-1.5 -translate-y-1.5 rounded-2xl border border-[#141414]/25 bg-[#1d56d4]/15"
                />

                {/* Interactive Tilted Foreground Frame */}
                <div
                  style={{
                    transform: tilt.active
                      ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(12px)`
                      : "rotateX(2deg) rotateY(-4deg) translateZ(0px)",
                    transformStyle: "preserve-3d",
                  }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#d8dade] shadow-[0_24px_48px_-14px_rgba(15,23,42,0.3)] transition-transform duration-300 ease-out"
                >
                  <img
                    src={aboutData.heroImageSrc || "/images/hero-showcase.jpg"}
                    alt="msf Malappuram featured campaign poster"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  {/* Subtle 3D glass sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/25"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Tier Scalloped Yellow Unit Campaign Banner */}
        <div className="relative">
          <div aria-hidden="true" className="scallop-row-cream" />
          <div aria-hidden="true" className="scallop-row-cream-deep" />
          <div aria-hidden="true" className="scallop-row-gold" />

          <div className="bg-[#f0bd00] px-5 pt-4 pb-8 text-[#141414] sm:px-8 sm:pt-5 sm:pb-9">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
                  <span className="font-anek font-normal">നിറം</span>
                </p>
                <p className="mt-1 text-xs font-bold">
                  District Unit Conference
                </p>
              </div>

              {(() => {
                const { label, barValue } = formatCampaignProgress(
                  formedUnits,
                  unitTarget,
                );
                return (
                  <Card className="w-full max-w-md gap-0 rounded-2xl border-[1.5px] border-[#141414] bg-white px-5 py-3 shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-[#141414]">
                      <span>District Unit Campaign</span>
                      <span>{label}% Formed</span>
                    </div>
                    <Progress
                      aria-label="District unit campaign progress"
                      value={barValue}
                      className="mt-2 h-3 bg-slate-200 [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#e1341e]"
                    />
                  </Card>
                );
              })()}

              {renderConfiguredCta(
                aboutData.campaignCtaLabel?.trim() || "Explore Unit Tally",
                aboutData.campaignCtaHref?.trim() || "/units",
                "h-auto shrink-0 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#141414] shadow-xs hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]",
              )}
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
                className="group flex items-center justify-between px-5 py-4 transition hover:bg-[var(--surface-muted)] sm:px-8 sm:py-7 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ring-focus)]"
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
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAllFeatured((prev) => !prev)}
                    className="h-auto rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs hover:border-[var(--ink-primary)]"
                  >
                    <span>{showAllFeatured ? "carousel view" : "grid view"}</span>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="h-auto rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs hover:border-[var(--ink-primary)]"
                  >
                    <Link href="/events">
                      <span>all events</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>

                  {!showAllFeatured && (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => scrollCarousel(-1)}
                        aria-label="Previous featured events"
                        className="rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        onClick={() => scrollCarousel(1)}
                        aria-label="Next featured events"
                        className="rounded-full bg-[#0f172a] text-white hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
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
                  <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center shadow-none">
                    <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      No featured events published yet
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      Featured district events and campaign reports will appear here soon.
                    </p>
                    <Button
                      asChild
                      className="mx-auto mt-4 h-auto rounded-full bg-[#0f172a] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                    >
                      <Link href="/events">
                        <span>Explore Events</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>
                  </Card>
                ) : (
                  <div
                    ref={trackRef}
                    className={
                      showAllFeatured
                        ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        : "flex gap-6 will-change-transform"
                    }
                  >
                    {eventsList.map((item, idx) => (
                      <Card
                        key={item.id}
                        className={`msf-card gap-0 overflow-hidden rounded-[24px] border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs ${showAllFeatured
                          ? "transition hover:-translate-y-0.5 hover:shadow-md"
                          : "programme-slide w-[78%] shrink-0 sm:w-[44%] lg:w-[30.5%]"
                          }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface-muted)]">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            loading={idx < 3 ? "eager" : "lazy"}
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                          <Badge className="absolute top-3 left-3 bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00] backdrop-blur-sm hover:bg-[#0b101b]/80">
                            {item.tag}
                          </Badge>
                        </div>

                        <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                                {item.title}
                              </h3>
                            </div>

                            <Button
                              asChild
                              variant="ghost"
                              size="icon"
                              className="shrink-0 rounded-full bg-[#eff4ff] text-[#1d63dc] hover:bg-[#dbeafe] dark:bg-[#1e293b] dark:text-[#60a5fa] dark:hover:bg-[#334155]"
                            >
                              <Link
                                href={`/events#${item.id}`}
                                aria-label={`Open full report for ${item.title}`}
                              >
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </Link>
                            </Button>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-[var(--surface-border)] pt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                            <span>{item.date}</span>
                            <span>{item.photos.length} photos · Report</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2B. Upcoming Events & Scheduled Unit Conferences */}
        <section
          id="upcoming-events"
          className="border-t border-[var(--surface-border)] bg-[var(--surface-bg)] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  Upcoming events
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
                  Upcoming district events scheduled by msf Malappuram District Committee and scheduled unit conferences from constituencies and panchayaths.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter upcoming schedule"
                className="flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] p-1"
              >
                {[
                  {
                    id: "all" as const,
                    label: `All (${upcomingList.length})`,
                  },
                  {
                    id: "event" as const,
                    label: `Upcoming Events (${upcomingList.filter((u) => u.kind === "event").length})`,
                  },
                  {
                    id: "unit" as const,
                    label: `Unit Conferences (${upcomingList.filter((u) => u.kind === "unit").length})`,
                  },
                ].map((opt) => (
                  <Button
                    key={opt.id}
                    type="button"
                    variant={upcomingFilter === opt.id ? "default" : "ghost"}
                    onClick={() => setUpcomingFilter(opt.id)}
                    className={`h-auto rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      upcomingFilter === opt.id
                        ? "bg-[#141414] text-white hover:bg-[#141414]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            </div>

            {(() => {
              const visibleUpcoming =
                upcomingFilter === "all"
                  ? upcomingList
                  : upcomingList.filter((u) => u.kind === upcomingFilter);

              if (visibleUpcoming.length === 0) {
                return (
                  <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center shadow-none">
                    <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      No upcoming{" "}
                      {upcomingFilter === "event"
                        ? "district events"
                        : upcomingFilter === "unit"
                          ? "unit conferences"
                          : "events or unit conferences"}{" "}
                      scheduled yet
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      Scheduled programmes from the District Committee, Constituencies, and Panchayaths will appear here.
                    </p>
                  </Card>
                );
              }

              return (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visibleUpcoming.map((item) => {
                    const isUnit = item.kind === "unit";
                    const locationParts = [
                      item.venue,
                      item.wardNo ? `Ward ${item.wardNo}` : null,
                      item.panchayath,
                      item.constituency ? `${item.constituency} Constituency` : null,
                    ].filter(Boolean);

                    return (
                      <Card
                        key={item.id}
                        className="msf-card flex flex-col justify-between gap-0 overflow-hidden rounded-[24px] border-[var(--surface-border)] bg-[var(--surface-card)] p-0 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                      >
                        {item.posterSrc && (
                          <img
                            src={item.posterSrc}
                            alt={`${item.title} poster`}
                            className="aspect-[16/9] w-full object-cover"
                            loading="lazy"
                          />
                        )}
                        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                          <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Badge
                              className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                                isUnit
                                  ? "bg-[#f0bd00] text-[#141414] hover:bg-[#f0bd00]"
                                  : "bg-[#056037] text-white hover:bg-[#056037]"
                              }`}
                            >
                              {isUnit ? "Unit Conference" : "Upcoming Event"}
                            </Badge>

                            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-[#056037]" aria-hidden="true" />
                                {item.date}
                              </span>
                              {item.time && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  {item.time}
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-extrabold leading-snug tracking-tight text-[var(--ink-primary)]">
                            {item.title}
                          </h3>

                          <p className="mt-2 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                            <MapPin
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#056037]"
                              aria-hidden="true"
                            />
                            <span>{locationParts.join(" · ")}</span>
                          </p>

                          {item.locationLink && (
                            <a
                              href={item.locationLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex text-xs font-semibold text-[#056037] underline underline-offset-2"
                            >
                              Open location map
                            </a>
                          )}

                          {item.description && (
                            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
                              {item.description}
                            </p>
                          )}
                          </div>

                          <div className="flex items-center justify-between border-t border-[var(--surface-border)] pt-3 font-mono text-[10.5px] text-[var(--ink-secondary)]">
                            <span className="truncate font-semibold">
                              {item.organizerLabel}
                            </span>
                            <span className="shrink-0 uppercase tracking-wider text-[#056037]">
                              {isUnit ? "Scheduled Unit" : "Scheduled"}
                            </span>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </section>

        {/* 3. About Section */}
        <section
          id="about"
          className="border-t border-[var(--surface-border)] bg-[var(--surface-card)]"
        >
          <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 pb-0 sm:px-8 lg:pt-22">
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
                  <Button
                    asChild
                    className="h-auto rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117]"
                  >
                    <Link href="/committee">
                      <span>Meet District Committee</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-auto rounded-full border-[var(--surface-border)] px-5 py-2.5 text-xs font-semibold hover:bg-[var(--surface-muted)]"
                  >
                    <Link href="/units">
                      <span>Live Unit Campaign</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--surface-border)] rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {aboutHighlightMetrics.map((item) => (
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

          <div className="pointer-events-none relative z-0 -mt-[7%] w-full overflow-hidden sm:-mt-[9%] lg:-mt-[10.5%]">
            <img
              src="/images/about-rally-banner.png"
              alt="msf student rally with green and white flags"
              loading="lazy"
              className="mx-auto block h-auto w-full max-w-[1600px] select-none"
            />
          </div>
        </section>

        {/* 4. District Feed (@msf_malappuram_dc_official) */}
        <section
          id="instagram"
          className="overflow-x-clip border-y border-[var(--surface-border)] bg-[var(--surface-card)] py-16 lg:py-22"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  From the district feed
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  asChild
                  variant="outline"
                  className="h-auto rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                >
                  <Link href="/posters">
                    <span>View All Posters</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-auto rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                >
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>{INSTAGRAM_HANDLE}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => scrollIgFeed(-1)}
                  aria-label="Nudge district feed tracks"
                  className="rounded-full border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  onClick={() => scrollIgFeed(1)}
                  aria-label="Nudge district feed tracks forward"
                  className="rounded-full bg-[#0f172a] text-white hover:bg-[#1e293b]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          {igPosts.length === 0 ? (
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Card className="gap-0 rounded-3xl border-dashed border-[var(--surface-border)] bg-[var(--surface-bg)] p-10 text-center shadow-none">
                <p className="font-display text-lg font-bold">
                  No district feed posters uploaded yet
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  District updates and campaign posters will appear here soon.
                </p>
              </Card>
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
                    className={`${row.trackClass} flex w-max gap-4 will-change-transform`}
                  >
                    {row.items.map(({ post, isClone, key }, idx) => (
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
                        className="group block w-[190px] shrink-0 sm:w-[220px] lg:w-[240px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-focus)]"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)] shadow-xs ring-1 ring-black/5">
                          <img
                            src={post.imageSrc}
                            alt={isClone ? "" : post.imageAlt}
                            loading={idx < 6 ? "eager" : "lazy"}
                            decoding="async"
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

        {galleryFolders.length > 0 && (
          <section
            aria-labelledby="home-gallery-heading"
            className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-secondary)]">
                  From the archive
                </p>
                <h2 id="home-gallery-heading" className="mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  Gallery collections
                </h2>
              </div>
              <Button
                asChild
                className="h-auto self-start rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] hover:bg-[#ffe033] sm:self-auto"
              >
                <Link href="/gallery">View all galleries</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {galleryFolders.slice(0, 4).map((folder, index) => {
                const folderPhotos = galleryPhotos.filter(
                  (photo) =>
                    photo.folderId === folder.id ||
                    (!photo.folderId && photo.album.toLowerCase() === folder.name.toLowerCase()),
                );
                const cover = folder.coverSrc || folderPhotos[0]?.src;
                return (
                  <Link
                    key={folder.id}
                    href={`/gallery?folder=${encodeURIComponent(folder.id)}`}
                    className="group overflow-hidden rounded-[26px] border border-[var(--surface-border)] bg-[var(--surface-card)] p-2.5 shadow-xs transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-focus)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface-muted)]">
                      {cover ? (
                        <img
                          src={cover}
                          alt={folder.name}
                          loading={index < 2 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--ink-secondary)]">
                          Gallery collection
                        </div>
                      )}
                    </div>
                    <div className="px-2.5 pt-4 pb-2">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[var(--ink-secondary)]">
                        {folderPhotos.length} {folderPhotos.length === 1 ? "photo" : "photos"}
                        {folder.location ? ` · ${folder.location}` : ""}
                      </p>
                      <h3 className="mt-1.5 line-clamp-2 font-display text-lg font-bold text-[var(--ink-primary)]">
                        {folder.name}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. Featured News & Articles */}
        <section
          id="news"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Featured news &amp; articles
            </h2>

            <Button
              asChild
              className="h-auto self-center rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] hover:bg-[#ffe033] sm:self-auto"
            >
              <Link href="/units?report=1">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Unit Registration</span>
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NEWS_ARTICLES.map((article) => (
              <Card
                key={article.id}
                className="msf-card gap-0 overflow-hidden rounded-[24px] border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={article.video ? "Watch featured video on YouTube" : undefined}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface-muted)]"
                >
                  <img
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  {article.video && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition group-hover:bg-black/30">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-red-600 shadow-lg">
                        <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  )}
                </a>

                <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2">
                          {article.video ? (
                            <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-red-700">
                              Featured video · YouTube
                            </span>
                          ) : (
                            <NewsOutletLogo publisher={article.publisherId} compact />
                          )}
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

                      <Button
                        asChild
                        size="icon"
                        className="shrink-0 rounded-full bg-[#1453d4] text-white hover:bg-[#1e40af]"
                      >
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                            aria-label={article.video ? "Watch featured video on YouTube" : `Read article on ${article.publisherName}: ${article.title}`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <p className="mt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                    {article.date}
                  </p>
                </div>
              </Card>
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
          District Visual Archive · Weekly Unit Conference Inaugurations · Drag or Swipe Sideways
        </p>
        <FilmReel
          items={archiveReelItems}
          label="msf MALAPPURAM"
          bend={1}
          drift={20}
          showCaption={!initialCms?.unitConferenceArchiveImages?.length}
        />
      </section>

      <SiteFooter />
    </div>
  );
}
