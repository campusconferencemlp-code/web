import * as React from "react";

/**
 * Multi-facet geometric ribbon + crescent mark inspired by the header brand motif
 * adapted for MSF Malappuram (emerald, sky-blue, golden-yellow).
 */
export function MsfPrismMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 38"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Left emerald/cyan chevron-arch */}
      <path
        d="M8 31L22 8c2.6-4.2 8.7-4.2 11.3 0L46 29a5.5 5.5 0 0 1-4.7 8.4H12.7A5.5 5.5 0 0 1 8 31Z"
        fill="#0ea5e9"
      />
      {/* Center MSF emerald + crescent core */}
      <path
        d="M34 31L48 8c2.6-4.2 8.7-4.2 11.3 0L72 29a5.5 5.5 0 0 1-4.7 8.4H38.7A5.5 5.5 0 0 1 34 31Z"
        fill="#10b981"
        fillOpacity="0.92"
      />
      {/* Warm gold diamond/play beacon */}
      <path
        d="M50 13.5l11 6.5-11 6.5V13.5Z"
        fill="#f5cf00"
      />
      {/* Right indigo/violet wing */}
      <path
        d="M62 31L76 8c2.6-4.2 8.7-4.2 11.3 0L100 29a5.5 5.5 0 0 1-4.7 8.4H66.7A5.5 5.5 0 0 1 62 31Z"
        fill="#6366f1"
        fillOpacity="0.82"
      />
      {/* Small crescent dot accent */}
      <circle cx="84" cy="21" r="4.5" fill="#f5cf00" />
    </svg>
  );
}

export function MsfEmblem({
  className = "h-9 w-9",
  decorative = true,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "MSF Malappuram Emblem"}
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M27.5 11.2a11.8 11.8 0 1 0 9.1 17.5A9.4 9.4 0 0 1 27.5 11.2Z"
        fill="currentColor"
      />
      <path
        d="M32.4 13.8l1.1 2.4 2.6.4-1.9 1.8.4 2.6-2.2-1.2-2.3 1.2.5-2.6-1.9-1.8 2.6-.4 1.1-2.4Z"
        fill="#f5cf00"
      />
      <path
        d="M11 33.5c4.2-2 8.6-2 13 0 4.4-2 8.8-2 13 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export type NewsPublisherId = "newindianexpress" | "onmanorama" | "thehindu";

export function NewsOutletLogo({
  publisher,
  compact = false,
}: {
  publisher: NewsPublisherId;
  compact?: boolean;
}) {
  if (publisher === "newindianexpress") {
    return (
      <span className="inline-flex h-7 items-center rounded-md bg-white px-2 py-1 ring-1 ring-slate-200/80">
        <img
          src="/images/logos/tnie.png"
          alt="The New Indian Express"
          className={compact ? "h-4 w-auto object-contain" : "h-5 w-auto object-contain"}
        />
      </span>
    );
  }

  if (publisher === "onmanorama") {
    return (
      <span className="inline-flex h-7 items-center gap-1.5 rounded-md bg-white px-2 py-1 ring-1 ring-slate-200/80">
        <img
          src="/images/logos/onmanorama.png"
          alt=""
          aria-hidden="true"
          className={compact ? "h-4 w-4 rounded-full object-cover" : "h-5 w-5 rounded-full object-cover"}
        />
        <span
          className={`font-display font-bold tracking-tight text-[#1e1b4b] ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          Onmanorama
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex h-7 items-center rounded-md bg-white px-2.5 py-1 ring-1 ring-slate-200/80">
      <img
        src="/images/logos/thehindu.png"
        alt="The Hindu"
        className={compact ? "h-3.5 w-auto object-contain" : "h-4 w-auto object-contain"}
      />
    </span>
  );
}

/** Colorful Kerala-inspired horizontal folk motif ribbon separating English & Malayalam hero titles. */
export function KeralaFolkRibbon({ className = "h-7 w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 44"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Emerald palm leaves left */}
      <path d="M6 34C10 18 22 10 38 8c-4 14-14 24-32 26Z" fill="#059669" />
      <path d="M20 38c6-12 16-20 30-22-4 12-12 20-30 22Z" fill="#10b981" />
      {/* Sunburst */}
      <circle cx="68" cy="22" r="9" fill="#f5cf00" />
      <path
        d="M68 6v5M68 33v5M52 22h5M79 22h5M57 11l3.5 3.5M75.5 29.5L79 33M79 11l-3.5 3.5M60.5 29.5L57 33"
        stroke="#e1341e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Lamp / crescent arc */}
      <path d="M100 30c8 6 20 6 28 0-4 8-10 12-14 12s-10-4-14-12Z" fill="#e1341e" />
      <circle cx="114" cy="18" r="5" fill="#f5cf00" />
      {/* Swirl & geometric loops */}
      <path
        d="M142 30c0-10 10-16 18-10 6 5 2 14-6 14-5 0-8-4-6-8"
        stroke="#eab308"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Dove / bird */}
      <path d="M180 26c10-10 22-14 34-10-6 8-14 14-26 16l-8-6Z" fill="#1d56d4" />
      <path d="M214 16l8-4-4 7-4-3Z" fill="#f5cf00" />
      {/* Botanical blossoms */}
      <circle cx="246" cy="22" r="6" fill="#ec4899" />
      <circle cx="246" cy="22" r="2.5" fill="#fef08a" />
      <path d="M236 12l5 5M256 12l-5 5M236 32l5-5M256 32l-5-5" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
      {/* Origami boat */}
      <path d="M276 28h36l-8 10h-20l-8-10Z" fill="#e1341e" />
      <path d="M286 28l8-16 10 16h-18Z" fill="#1d56d4" />
      {/* Starburst & pencil nib */}
      <path d="M332 10l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2 5-10Z" fill="#f5cf00" />
      <path d="M372 28l18-16 8 8-18 16-10 2 2-10Z" fill="#059669" />
      <path d="M390 12l8 8-4 4-8-8 4-4Z" fill="#141414" />
    </svg>
  );
}

/** Tiny sculptural dragonfly & pencil accent overlapping the hero showcase corner. */
export function HeroAccentDragonfly({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M18 46L44 20" stroke="#e1341e" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 26C14 16 18 6 28 14c4 3 4 8 2 12Z" fill="#ec4899" fillOpacity="0.9" />
      <path d="M38 38c10 12 20 8 12-2-3-4-8-4-12-2Z" fill="#f97316" fillOpacity="0.9" />
      <path d="M31 23c2-12 12-16 14-6 1 5-4 8-14 6Z" fill="#0ea5e9" fillOpacity="0.8" />
    </svg>
  );
}
