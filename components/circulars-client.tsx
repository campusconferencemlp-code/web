"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Calendar,
  Download,
  FileText,
  Search,
} from "lucide-react";
import type { CircularItem } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function CircularsClient({
  initialCirculars,
}: {
  initialCirculars: CircularItem[];
}) {
  const [circulars, setCirculars] = React.useState(initialCirculars);
  const [category, setCategory] = React.useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [joinOpen, setJoinOpen] = React.useState(false);

  React.useEffect(() => {
    setCirculars(initialCirculars);
  }, [initialCirculars]);

  const categories = React.useMemo(() => {
    const unique = new Set<string>();
    for (const c of circulars) {
      if (c.category?.trim()) unique.add(c.category.trim());
    }
    return ["All", ...Array.from(unique)];
  }, [circulars]);

  const visibleCirculars = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return circulars.filter((item) => {
      if (
        category !== "All" &&
        (item.category?.trim() || "General") !== category
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.refNumber || "").toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        item.issuedDate.toLowerCase().includes(q) ||
        item.fileName.toLowerCase().includes(q)
      );
    });
  }, [circulars, category, searchQuery]);

  return (
    <div className="min-h-dvh bg-white text-[#0f172a]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title="Circulars"
        subtitle="Official notices, organizational circulars, campaign guidelines, and downloadable directives issued by MSF Malappuram District Committee."
        heroImageSrc="/images/page-hero-banner.jpg"
        heroImageAlt="MSF Malappuram District Committee circulars and official notices"
        anchorLabel="browse circulars"
        anchorHref="#circulars-archive"
        links={[
          {
            label: `All Circulars (${circulars.length})`,
            href: "#circulars-archive",
            active: true,
          },
        ]}
        subBarRight={
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter circulars by category">
            {categories.map((cat) => (
              <Button
                key={cat}
                type="button"
                variant={category === cat ? "default" : "ghost"}
                onClick={() => setCategory(cat)}
                className={`h-auto rounded-full px-3 py-1 text-[11px] font-semibold ${
                  category === cat
                    ? "bg-[#0f172a] text-white hover:bg-[#1e293b]"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        }
      />

      <main id="circulars-archive" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Official circulars &amp; notices
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              View online or download the official document files directly.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, ref no., or date..."
              className="h-auto rounded-full border-slate-300 bg-slate-50 py-2 pr-4 pl-9 text-xs focus-visible:border-[#056037]"
            />
          </div>
        </div>

        {visibleCirculars.length === 0 ? (
          <Card className="gap-0 rounded-3xl border-dashed border-slate-300 bg-slate-50/70 p-12 text-center shadow-none">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#056037] shadow-xs">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-display text-xl font-bold text-[#0f172a]">
              {circulars.length === 0
                ? "No official circulars published yet"
                : "No circulars match your filter"}
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs text-slate-500">
              {circulars.length === 0
                ? "Official notices, directives, and downloadable PDFs uploaded by the District Secretariat will appear here."
                : "Try clearing the search query or switching to the All category."}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCirculars.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-[24px] border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge className="rounded-full bg-[#e8f4ee] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#056037] hover:bg-[#e8f4ee]">
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        <span>{item.fileType || "DOC"}</span>
                      </Badge>
                      {item.category && (
                        <Badge
                          variant="outline"
                          className="rounded-full border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600"
                        >
                          {item.category}
                        </Badge>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      <span>{item.issuedDate}</span>
                    </span>
                  </div>

                  {item.refNumber && (
                    <p className="mt-3 font-mono text-[11px] font-semibold tracking-wider text-[#1d56d4]">
                      {item.refNumber}
                    </p>
                  )}

                  <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug tracking-tight text-[#0f172a]">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="border-t border-slate-100 pt-3.5">
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-500">
                    <span className="truncate">{item.fileName}</span>
                    {item.fileSizeLabel && (
                      <span className="shrink-0 font-semibold">
                        {item.fileSizeLabel}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="h-auto flex-1 rounded-full border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0f172a] hover:border-[#0f172a]"
                    >
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="h-auto flex-1 rounded-full bg-[#056037] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      <a href={item.fileUrl} download={item.fileName}>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        defaultWing="College Unit"
      />
    </div>
  );
}
