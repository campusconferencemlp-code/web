"use client";

import * as React from "react";
import {
  Calendar,
  CalendarPlus,
  Clock,
  Download,
  MapPin,
  Trash2,
} from "lucide-react";
import type {
  UnitTemplateSettings,
  UpcomingScheduleItem,
} from "@/data/msf-data";
import {
  renderSchedulePosterDataUrl,
} from "@/lib/unit-document-generator";
import {
  PosterPreviewDialog,
  type PosterPreviewState,
} from "@/components/poster-preview-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function formatIsoToReadable(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function OrgScheduleUnitSection({
  role,
  scopeTitle,
  fixedPanchayathName,
  panchayathOptions = [],
  scheduledUnits,
  saving,
  onScheduleUnit,
  onDeleteScheduledUnit,
  unitTemplates,
}: {
  role: "constituency" | "localbody";
  scopeTitle: string;
  fixedPanchayathName?: string;
  panchayathOptions?: string[];
  scheduledUnits: UpcomingScheduleItem[];
  unitTemplates?: UnitTemplateSettings;
  saving?: boolean;
  onScheduleUnit: (payload: {
    unitName: string;
    unitNameMl?: string;
    wardNo?: string;
    panchayath: string;
    date: string;
    time?: string;
    venue: string;
    locationLink?: string;
    description?: string;
    posterDataUrl?: string;
  }) => Promise<boolean>;
  onDeleteScheduledUnit: (id: string, title: string) => Promise<void>;
}) {
  const [open, setOpen] = React.useState(false);
  const [unitName, setUnitName] = React.useState("");
  const [unitNameMl, setUnitNameMl] = React.useState("");
  const [wardNo, setWardNo] = React.useState("");
  const [panchayath, setPanchayath] = React.useState(
    fixedPanchayathName || panchayathOptions[0] || "",
  );
  const [rawDate, setRawDate] = React.useState("");
  const [time, setTime] = React.useState("04:00 PM");
  const [venue, setVenue] = React.useState("");
  const [locationLink, setLocationLink] = React.useState("");
  const [description, setDescription] = React.useState("");
  const downloadOnSaveRef = React.useRef(false);
  const [posterPreview, setPosterPreview] =
    React.useState<PosterPreviewState | null>(null);
  const [draftPosterUrl, setDraftPosterUrl] = React.useState<string | null>(
    null,
  );

  React.useEffect(() => {
    if (!open) {
      setDraftPosterUrl(null);
      return;
    }
    const cleanPanchayath = fixedPanchayathName || panchayath.trim();
    if (!unitName.trim() && !unitNameMl.trim() && !venue.trim() && !rawDate.trim()) {
      setDraftPosterUrl(null);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const url = await renderSchedulePosterDataUrl(
        {
          unitName: unitName.trim() || "Unit Conference",
          unitNameMl: unitNameMl.trim() || undefined,
          date: rawDate.trim() ? formatIsoToReadable(rawDate.trim()) : "",
          time: time.trim() || undefined,
          venue: venue.trim() || "",
          panchayath: cleanPanchayath,
          constituency: scopeTitle,
        },
        unitTemplates,
      );
      if (!cancelled) setDraftPosterUrl(url);
    }, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    open,
    unitName,
    unitNameMl,
    panchayath,
    fixedPanchayathName,
    rawDate,
    time,
    venue,
    scopeTitle,
    unitTemplates,
  ]);

  React.useEffect(() => {
    if (fixedPanchayathName) {
      setPanchayath(fixedPanchayathName);
    } else if (panchayathOptions.length > 0 && !panchayath) {
      setPanchayath(panchayathOptions[0]);
    }
  }, [fixedPanchayathName, panchayathOptions, panchayath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPanchayath = fixedPanchayathName || panchayath.trim();
    if (!unitName.trim() || !unitNameMl.trim() || !cleanPanchayath || !rawDate.trim() || !venue.trim()) {
      return;
    }
    const readableDate = formatIsoToReadable(rawDate.trim());
    const cleanTime = time.trim() || undefined;
    const posterInput = {
      unitName: unitName.trim(),
      unitNameMl: unitNameMl.trim(),
      date: readableDate,
      time: cleanTime,
      venue: venue.trim(),
      panchayath: cleanPanchayath,
      constituency: scopeTitle,
    };
    const posterDataUrl =
      (await renderSchedulePosterDataUrl(posterInput, unitTemplates)) ||
      undefined;
    const shouldDownload = downloadOnSaveRef.current;
    downloadOnSaveRef.current = false;

    const ok = await onScheduleUnit({
      unitName: unitName.trim(),
      unitNameMl: unitNameMl.trim(),
      wardNo: wardNo.trim() || undefined,
      panchayath: cleanPanchayath,
      date: readableDate,
      time: cleanTime,
      venue: venue.trim(),
      locationLink: locationLink.trim() || undefined,
      description: description.trim() || undefined,
      posterDataUrl,
    });
    if (ok) {
      if (shouldDownload && posterDataUrl) {
        const a = document.createElement("a");
        a.href = posterDataUrl;
        const safeName = posterInput.unitName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
        a.download = `${safeName || "unit-conference"}-schedule-poster.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setUnitName("");
      setUnitNameMl("");
      setWardNo("");
      setRawDate("");
      setVenue("");
      setLocationLink("");
      setDescription("");
      setOpen(false);
    }
  };

  return (
    <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Scheduled Unit Conferences ({scheduledUnits.length})
          </h2>
          <p className="text-xs text-slate-500">
            Upcoming unit conferences scheduled under {scopeTitle} appear live on the Home page.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="h-auto rounded-full bg-[#056037] px-4 py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
        >
          <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Schedule an Unit</span>
        </Button>
      </div>

      {scheduledUnits.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
          No upcoming unit conferences scheduled yet. Click &ldquo;Schedule an Unit&rdquo; to announce one.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {scheduledUnits.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 hover:bg-amber-100">
                    Unit Conference
                  </Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-[#056037]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {item.date}
                  </span>
                  {item.time && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {item.time}
                    </span>
                  )}
                </div>

                <p className="truncate font-display text-sm font-bold text-[#111827]">
                  {item.title}
                </p>

                <p className="truncate text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#056037]" aria-hidden="true" />
                    {item.venue}
                  </span>
                  {item.panchayath ? ` · ${item.panchayath}` : ""}
                  {item.wardNo ? ` (Ward ${item.wardNo})` : ""}
                </p>
                {item.locationLink && (
                  <a
                    href={item.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-xs font-semibold text-[#056037] underline underline-offset-2"
                  >
                    Open map
                  </a>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`Download poster for ${item.title}`}
                  onClick={async () => {
                    const safeName =
                      item.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "") || "unit-conference";
                    setPosterPreview({
                      title: `${item.title} — Schedule Poster`,
                      fileName: `${safeName}-schedule-poster.png`,
                      dataUrl: null,
                      loading: true,
                    });
                    const dataUrl = await renderSchedulePosterDataUrl(
                      {
                        unitName: item.title,
                        unitNameMl: item.unitNameMl,
                        date: item.date,
                        time: item.time,
                        venue: item.venue,
                        panchayath: item.panchayath,
                        constituency: item.constituency || scopeTitle,
                      },
                      unitTemplates,
                    );
                    setPosterPreview({
                      title: `${item.title} — Schedule Poster`,
                      fileName: `${safeName}-schedule-poster.png`,
                      dataUrl,
                      loading: false,
                    });
                  }}
                  className="h-8 rounded-full border-[#056037]/30 bg-emerald-50 px-3 text-xs font-semibold text-[#056037] hover:bg-emerald-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Poster</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={saving}
                  aria-label={`Remove scheduled unit ${item.title}`}
                  onClick={() => onDeleteScheduledUnit(item.id, item.title)}
                  className="h-8 rounded-full border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-3xl border-slate-200 bg-white p-6 text-[#111827]">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Schedule an Unit Conference
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <div>
              <Label className="text-xs font-bold">Unit / Ward Name *</Label>
              <Input
                type="text"
                required
                value={unitName}
                onChange={(e) => setUnitName(e.target.value)}
                placeholder="e.g. Nirapp Unit Conference"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">
                Unit Name in Malayalam *
              </Label>
              <Input
                type="text"
                required
                value={unitNameMl}
                onChange={(e) => setUnitNameMl(e.target.value)}
                placeholder="ഉദാ: നിറപ്പ് യൂണിറ്റ് സമ്മേളനം"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {role === "constituency" ? (
                <div>
                  <Label className="text-xs font-bold">
                    Panchayath / Municipality *
                  </Label>
                  {panchayathOptions.length > 0 ? (
                    <select
                      required
                      value={panchayath}
                      onChange={(e) => setPanchayath(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                    >
                      {panchayathOptions.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      type="text"
                      required
                      value={panchayath}
                      onChange={(e) => setPanchayath(e.target.value)}
                      placeholder="Local body name"
                      className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                    />
                  )}
                </div>
              ) : (
                <div>
                  <Label className="text-xs font-bold">Local Body</Label>
                  <Input
                    type="text"
                    readOnly
                    value={fixedPanchayathName || ""}
                    className="mt-1 h-auto rounded-xl border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600"
                  />
                </div>
              )}

              <div>
                <Label className="text-xs font-bold">Ward No. (Optional)</Label>
                <Input
                  type="text"
                  value={wardNo}
                  onChange={(e) => setWardNo(e.target.value)}
                  placeholder="e.g. 12"
                  className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-bold">Date *</Label>
                <Input
                  type="date"
                  required
                  value={rawDate}
                  onChange={(e) => setRawDate(e.target.value)}
                  className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <Label className="text-xs font-bold">Time (Optional)</Label>
                <Input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="04:00 PM"
                  className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-bold">Venue / Hall *</Label>
              <Input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. League House Hall, Valanchery"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Location Link (Optional)</Label>
              <Input
                type="url"
                value={locationLink}
                onChange={(e) => setLocationLink(e.target.value)}
                placeholder="https://maps.google.com/..."
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">
                Short Note (Optional)
              </Label>
              <Textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Chief guest or programme note..."
                className="mt-1 rounded-xl border-slate-300 px-3.5 py-2 text-xs"
              />
            </div>

            {draftPosterUrl && (
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-2.5">
                <img
                  src={draftPosterUrl}
                  alt="Schedule poster preview"
                  className="h-20 w-16 shrink-0 rounded-lg border border-slate-200 object-cover shadow-2xs"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111827]">
                    Live Schedule Poster Preview
                  </p>
                  <p className="text-[11px] text-slate-500">
                    This poster will be used as the Home thumbnail and PNG download.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="rounded-full text-xs font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="outline"
                loading={saving}
                disabled={saving}
                onClick={() => {
                  downloadOnSaveRef.current = true;
                }}
                className="rounded-full border-[#056037]/30 bg-emerald-50 px-4 text-xs font-bold text-[#056037] hover:bg-emerald-100"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{saving ? "Publishing..." : "Publish & Download Poster"}</span>
              </Button>
              <Button
                type="submit"
                loading={saving}
                disabled={saving}
                onClick={() => {
                  downloadOnSaveRef.current = false;
                }}
                className="rounded-full bg-[#056037] px-5 text-xs font-bold text-white hover:bg-[#0a7f4b]"
              >
                {saving ? "Scheduling..." : "Publish Schedule"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <PosterPreviewDialog
        preview={posterPreview}
        onClose={() => setPosterPreview(null)}
      />
    </Card>
  );
}
