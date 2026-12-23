"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  FileImage,
  Flag,
  Home,
  Images,
  Megaphone,
  Menu,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface SiteHeaderProps {
  onOpenJoin?: () => void;
  overlay?: boolean;
}

const PRIMARY_ROUTES = [
  { href: "/", label: "Home", subtitle: "Overview & Feed", icon: Home },
  { href: "/committee", label: "Committee", subtitle: "District & Blocks", icon: Users },
  { href: "/events", label: "Events", subtitle: "Reports & Photos", icon: Calendar },
  { href: "/gallery", label: "Gallery", subtitle: "Visual Archives", icon: Images },
  { href: "/posters", label: "Posters", subtitle: "District Feed", icon: FileImage },
  { href: "/campaigns", label: "Campaigns", subtitle: "Open Drives", icon: Megaphone },
  { href: "/units", label: "Units", subtitle: "Live Tally", icon: Flag },
] as const;

export function SiteHeader({ onOpenJoin }: SiteHeaderProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.dataset.theme = "light";
  }, []);

  React.useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#f0bd00] text-[#141414]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-7 lg:gap-9">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
            >
              <img
                src="/images/msf-malappuram-navbar.png"
                alt="msf Malappuram"
                className="h-5 w-auto sm:h-6"
              />
            </Link>

            {/* Left-Aligned Inline Navigation Links */}
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {PRIMARY_ROUTES.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-3.5 py-1.5 text-[13px] font-semibold tracking-tight transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] ${
                      active
                        ? "bg-[#141414] text-white"
                        : "text-[#141414]/80 hover:bg-[#141414]/10 hover:text-[#141414]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls: White Rounded Pill CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <Button
              asChild
              className="hidden h-auto rounded-[14px] bg-white px-5 py-2.5 text-xs font-bold tracking-tight text-[#141414] shadow-xs transition hover:bg-white/90 lg:inline-flex"
            >
              <Link href="/units?report=1">Unit Registration</Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="msf-nav-drawer"
              className="h-auto gap-2 rounded-[14px] border-[#141414]/15 bg-white py-1.5 pr-1.5 pl-3.5 text-xs font-bold text-[#141414] shadow-2xs hover:bg-white/90 lg:hidden"
            >
              <span>{drawerOpen ? "Close" : "Menu"}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#141414] text-white">
                {drawerOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Crisp Transparent Scalloped Bottom Wave Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[9px] w-full"
        style={{
          backgroundImage:
            "radial-gradient(circle at 9px 9px, transparent 6.5px, #f0bd00 7px)",
          backgroundSize: "18px 9px",
          backgroundRepeat: "repeat-x",
        }}
      />

      {/* Unique Mobile Floating Bento Menu Sheet */}
      {drawerOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 top-[72px] z-30 bg-black/25 backdrop-blur-[2px] lg:hidden"
          />

          <div
            id="msf-nav-drawer"
            className="absolute inset-x-3 top-[calc(100%+4px)] z-40 mx-auto max-w-md rounded-[28px] border border-slate-200 bg-white p-4 text-[#141414] shadow-[0_24px_56px_rgba(15,23,42,0.18)] lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Malappuram Directory
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#056037]">
                6 Pages
              </span>
            </div>

            <nav aria-label="Quick pages" className="grid grid-cols-2 gap-2">
              {PRIMARY_ROUTES.map((item, idx) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setDrawerOpen(false)}
                    className={`group flex flex-col justify-between gap-2.5 rounded-2xl border p-3.5 transition ${
                      active
                        ? "border-[#f0bd00] bg-[#f0bd00] text-[#141414] shadow-2xs"
                        : "border-slate-200/80 bg-[#f8fafc] text-[#141414] hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#141414] text-[#f0bd00]"
                            : "border border-slate-200/80 bg-white text-[#056037]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          active ? "text-[#141414]/65" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-sm font-bold tracking-tight">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? "text-[#141414]" : "text-slate-400"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p
                        className={`mt-0.5 text-[10.5px] ${
                          active ? "text-[#141414]/75" : "text-slate-500"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <Button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                if (onOpenJoin) onOpenJoin();
                else window.location.assign("/units?report=1");
              }}
              className="mt-3 h-auto w-full justify-between rounded-2xl bg-[#056037] px-4 py-3 text-xs font-bold text-white hover:bg-[#0a7f4b]"
            >
              <span>Report Unit Conference / Registration</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Button>
          </div>
        </>
      )}
    </header>
  );
}
