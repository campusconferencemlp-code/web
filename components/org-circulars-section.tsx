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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function OrgCircularsSection({
  circulars,
  scopeLabel,
}: {
  circulars: CircularItem[];
  scopeLabel: string;
}) {
  const [searchQuery, setSearchQuery] = React.useState("");

  const visible = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return circulars;
    return circulars.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.refNumber || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        item.issuedDate.toLowerCase().includes(q) ||
        item.fileName.toLowerCase().includes(q),
    );
  }, [circulars, searchQuery]);

  return (
    <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Official Circulars &amp; Directives
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Official documents dispatched by the District Secretariat to {scopeLabel}.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search circular, ref no..."
            className="h-auto rounded-full border-slate-300 bg-slate-50 py-1.5 pr-3.5 pl-8 text-xs focus-visible:border-[#056037]"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center">
          <FileText
            className="mx-auto mb-2 h-8 w-8 text-slate-300"
            aria-hidden="true"
          />
          <p className="font-display text-sm font-bold text-[#111827]">
            {circulars.length === 0
              ? "No circulars issued to your dashboard yet"
              : "No circulars match your search"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {circulars.length === 0
              ? "District circulars and official instructions will appear here as soon as Admin dispatches them."
              : "Try clearing the search query to see all received circulars."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge className="rounded-full bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#056037] hover:bg-[#e8f4ee]">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      <span>{item.fileType || "DOC"}</span>
                    </Badge>
                    {item.category && (
                      <Badge
                        variant="outline"
                        className="rounded-full border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600"
                      >
                        {item.category}
                      </Badge>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    <span>{item.issuedDate}</span>
                  </span>
                </div>

                {item.refNumber && (
                  <p className="mt-2.5 font-mono text-[10.5px] font-semibold tracking-wider text-[#1d56d4]">
                    {item.refNumber}
                  </p>
                )}

                <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#111827]">
                  {item.title}
                </h3>

                {item.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="border-t border-slate-200/80 pt-3">
                <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-500">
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
                    size="xs"
                    className="h-auto flex-1 rounded-full border-slate-300 bg-white py-2 text-xs font-bold text-[#111827] hover:bg-slate-100"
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
                    size="xs"
                    className="h-auto flex-1 rounded-full bg-[#056037] py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
                  >
                    <a href={item.fileUrl} download={item.fileName}>
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
