"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";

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

export function SiteHeader({ onOpenJoin }: SiteHeaderProps) {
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
    <header className="sticky top-0 z-40 border-b border-[var(--surface-border)] bg-[var(--surface-bg)]/95 text-[var(--ink-primary)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="inline-flex flex-col items-start gap-0.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-focus)]"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-display text-sm font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-base">
              MSF Malappuram
            </span>
          </div>
          <span className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--brand-emerald)]">
            Learn · Struggle · Serve
          </span>
        </Link>

        {/* Centered Editorial Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border-[1.5px] border-[#141414]/85 bg-[var(--surface-card)] px-1.5 py-1 shadow-2xs dark:border-white/25 lg:flex"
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
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] ${
                  active
                    ? "bg-[#fde01c] text-[#141414] shadow-2xs"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)]"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-primary)] transition hover:border-[#141414] dark:hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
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
            className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#141414] bg-[var(--surface-card)] py-1 pr-1 pl-4 text-xs font-bold text-[var(--ink-primary)] transition hover:bg-[var(--surface-muted)] dark:border-white/30 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
          >
            <span>Menu</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#e1341e] text-white">
              {drawerOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Menu Drawer */}
      {drawerOpen && (
        <div
          id="msf-nav-drawer"
          className="border-t border-[var(--surface-border)] bg-[var(--surface-card)] px-5 py-5 shadow-md sm:px-8 lg:hidden"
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
                    className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                      active
                        ? "border-[#141414] bg-[#fde01c] text-[#141414]"
                        : "border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--ink-primary)] hover:border-[#141414]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setDrawerOpen(false)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  pathname.startsWith("/admin")
                    ? "border-[#141414] bg-[#fde01c] text-[#141414]"
                    : "border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--ink-primary)] hover:border-[#141414]"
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e1341e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#c82315]"
            >
              <span>Join MSF Unit</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
