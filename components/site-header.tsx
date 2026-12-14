"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { MsfPrismMark } from "@/components/msf-emblem";

export interface SiteHeaderProps {
  onOpenJoin: () => void;
  overlay?: boolean;
}

const PRIMARY_ROUTES = [
  { href: "/", label: "Home" },
  { href: "/committee", label: "Committee" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/units", label: "Units" },
] as const;

export function SiteHeader({ onOpenJoin, overlay = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    const saved = window.localStorage.getItem("msf-theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("msf-theme", next);
  };

  return (
    <header
      className={`relative z-30 border-b border-white/10 ${
        overlay ? "bg-[#0b101b]/75" : "bg-[#0b101b]"
      } text-white backdrop-blur-md`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="inline-flex flex-col items-start gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]"
        >
          <div className="flex items-center gap-2.5">
            <MsfPrismMark className="h-7 w-auto" />
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              MSF Malappuram
            </span>
          </div>
          <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.24em] text-white/70">
            Learn · Struggle · Serve
          </span>
        </Link>

        {/* Centered Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-1 backdrop-blur-md lg:flex"
        >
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
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00] ${
                  active
                    ? "bg-white/15 text-[#f5cf00] underline decoration-2 underline-offset-4"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="msf-nav-drawer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white transition hover:border-white/45 hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]"
          >
            <span>Menu</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f5cf00] text-[#0d1117]">
              {drawerOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Menu Drawer */}
      {drawerOpen && (
        <div
          id="msf-nav-drawer"
          className="border-t border-white/10 bg-[#0d1422]/95 px-5 py-5 backdrop-blur-lg sm:px-8"
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <nav
              aria-label="Quick pages"
              className="flex flex-wrap items-center gap-2"
            >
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
                    onClick={() => setDrawerOpen(false)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#f5cf00] bg-[#f5cf00]/15 text-[#f5cf00]"
                        : "border-white/15 bg-white/5 text-white/90 hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setDrawerOpen(false)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                  pathname.startsWith("/admin")
                    ? "border-[#f5cf00] bg-[#f5cf00]/15 text-[#f5cf00]"
                    : "border-white/15 bg-white/5 text-white/90 hover:bg-white/15"
                }`}
              >
                Admin
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenJoin();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033]"
            >
              <span>Join MSF Unit</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
