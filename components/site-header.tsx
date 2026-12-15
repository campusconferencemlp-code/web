"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface SiteHeaderProps {
  onOpenJoin?: () => void;
  overlay?: boolean;
}

const PRIMARY_ROUTES = [
  { href: "/", label: "Home" },
  { href: "/committee", label: "Committee" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/units", label: "Units" },
  { href: "/circulars", label: "Circulars" },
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
    <header className="sticky top-0 z-40">
      <div className="bg-[#fde01c] text-[#141414]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-7 lg:gap-9">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
            >
              <img
                src="/images/msf-malappuram-logo.png"
                alt="MSF Malappuram"
                className="h-8 w-auto brightness-0 sm:h-9"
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

          {/* Right Controls: White Rounded Pill CTA + Theme Toggle + Mobile Menu */}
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
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="rounded-xl border-[#141414]/20 bg-white/45 text-[#141414] hover:bg-white/80 hover:text-[#141414]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="msf-nav-drawer"
              className="h-auto gap-2 rounded-[14px] border-[#141414]/15 bg-white py-1.5 pr-1.5 pl-3.5 text-xs font-bold text-[#141414] hover:bg-white/90 lg:hidden"
            >
              <span>Menu</span>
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

        {/* Expandable Mobile Menu Drawer */}
        {drawerOpen && (
          <div
            id="msf-nav-drawer"
            className="border-t border-[#141414]/15 bg-[#f5d300] px-5 py-5 sm:px-8 lg:hidden"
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
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                        active
                          ? "border-[#141414] bg-[#141414] text-white"
                          : "border-[#141414]/20 bg-white/55 text-[#141414] hover:bg-white/85"
                      }`}
                    >
                      {item.label}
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
                className="h-auto gap-2 rounded-[14px] bg-white px-5 py-2.5 text-xs font-bold text-[#141414] hover:bg-white/90"
              >
                <span>Unit Registration</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Crisp Transparent Scalloped Bottom Wave Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[9px] w-full"
        style={{
          backgroundImage:
            "radial-gradient(circle at 9px 9px, transparent 6.5px, #fde01c 7px)",
          backgroundSize: "18px 9px",
          backgroundRepeat: "repeat-x",
        }}
      />
    </header>
  );
}
