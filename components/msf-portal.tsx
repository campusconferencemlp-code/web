"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";
import { InstagramIcon, NewsOutletLogo } from "@/components/msf-emblem";
import {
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
  const igScrollRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((cms) => {
        if (!active || !cms) return;
        if (cms.about) setAboutData(cms.about);
        if (Array.isArray(cms.events) && cms.events.length > 0) {
          setEventsList(cms.events);
        }
        if (Array.isArray(cms.feedPosts) && cms.feedPosts.length > 0) {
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
    const el = igScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 560, behavior: "smooth" });
  };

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

      {/* 1. Hero + Overlaying Glass Header */}
      <div className="relative bg-[#0a0f18] text-white">
        <SiteHeader overlay onOpenJoin={() => openJoinWith()} />

        <section className="relative flex min-h-[540px] items-center overflow-hidden sm:min-h-[600px] lg:min-h-[640px]">
          <img
            src="/images/hero-auditorium.jpg"
            alt="Students gathered inside an auditorium at an MSF Malappuram leadership convention"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(9, 13, 21, 0.90) 0%, rgba(9, 13, 21, 0.72) 48%, rgba(9, 13, 21, 0.30) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="reveal-rise max-w-3xl">
              <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-wide text-white/90 sm:text-sm">
                <span className="inline-block h-[2px] w-5 bg-[#f5cf00]" />
                <span>MSF Malappuram District Committee</span>
              </p>

              <h1 className="mt-4 text-5xl leading-[0.98] font-extrabold tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.25rem] xl:text-[5.75rem]">
                Learn. Struggle.
                <span className="mt-1.5 block text-[#f5cf00]">Serve.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-[17px]">
                MSF Malappuram unites students across 16 constituencies to learn,
                lead, and serve. Explore district committees, campus units,
                event reports, and ongoing student solidarity programmes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#featured-events"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5cf00] px-6 py-3 text-xs font-bold text-[#0d1117] shadow-lg transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  <span>Explore events</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00] sm:text-sm"
                >
                  <span>About us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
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
        </section>

        {/* 5. Instagram Feed (@msf_malappuram_dc_official) */}
        <section
          id="instagram"
          className="border-y border-[var(--surface-border)] bg-[var(--surface-card)]"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-22">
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
                  aria-label="Scroll Instagram feed left"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollIgFeed(1)}
                  aria-label="Scroll Instagram feed right"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white transition hover:bg-[#1e293b]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 2-Row Horizontal Poster Grid matching reference card aesthetic */}
            <div
              ref={igScrollRef}
              className="grid grid-flow-col grid-rows-2 auto-cols-[225px] gap-x-5 gap-y-7 overflow-x-auto pb-2 sm:auto-cols-[255px] lg:auto-cols-[276px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {igPosts.map((post) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${post.caption} (${post.timestamp})`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-focus)]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)] shadow-xs ring-1 ring-black/5">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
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

      <SiteFooter />

      <JoinModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultConstituency={modalConstituency}
        defaultWing={modalWing}
      />
    </div>
  );
}
