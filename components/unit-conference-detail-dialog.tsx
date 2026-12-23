"use client";

import * as React from "react";
import QRCode from "qrcode";
import {
  Award,
  Calendar,
  Download,
  Droplet,
  Image as ImageIcon,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import type {
  UnitCommitteeMemberInput,
  UnitConferenceItem,
  UnitTemplateSettings,
} from "@/data/msf-data";
import {
  downloadAffiliationCertificate,
  renderUnitCommitteePosterDataUrl,
} from "@/lib/unit-document-generator";
import {
  PosterPreviewDialog,
  type PosterPreviewState,
} from "@/components/poster-preview-dialog";
import { getUnitQrPayload } from "@/lib/unit-template-defaults";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UnitConferenceDetailDialogProps {
  conference: UnitConferenceItem | null;
  templates?: UnitTemplateSettings;
  showCertificateDownload?: boolean;
  onClose: () => void;
}

export function UnitConferenceDetailDialog({
  conference,
  templates = {},
  showCertificateDownload = false,
  onClose,
}: UnitConferenceDetailDialogProps) {
  const [photoTab, setPhotoTab] = React.useState<"venue" | "audience">("venue");
  const [downloading, setDownloading] = React.useState<
    "poster" | "certificate" | null
  >(null);
  const [unitQrSrc, setUnitQrSrc] = React.useState<string>("");
  const [posterPreview, setPosterPreview] =
    React.useState<PosterPreviewState | null>(null);

  React.useEffect(() => {
    setPhotoTab("venue");
    if (!conference) {
      setUnitQrSrc("");
      return;
    }
    QRCode.toDataURL(getUnitQrPayload(conference), {
      width: 160,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then(setUnitQrSrc)
      .catch(() => setUnitQrSrc(""));
  }, [conference]);

  if (!conference) return null;

  const photos: Array<{ key: "venue" | "audience"; label: string; src: string }> =
    [];
  if (conference.photoSrc) {
    photos.push({ key: "venue", label: "Venue Photo", src: conference.photoSrc });
  }
  if (conference.audiencePhotoSrc) {
    photos.push({
      key: "audience",
      label: "Audience Photo",
      src: conference.audiencePhotoSrc,
    });
  }

  const activePhoto =
    photos.find((p) => p.key === photoTab) ||
    photos[0] || {
      key: "venue",
      label: "Conference Photo",
      src: "/images/unit-conference.jpg",
    };

  const pres: UnitCommitteeMemberInput = conference.committee?.president || {
    name: conference.president,
  };
  const gsec: UnitCommitteeMemberInput =
    conference.committee?.generalSecretary || {
      name: conference.secretary,
    };
  const treas: UnitCommitteeMemberInput | null = conference.committee?.treasurer
    ? conference.committee.treasurer
    : conference.treasurer
      ? { name: conference.treasurer }
      : null;

  const coreBearers = [
    { role: "President", data: pres },
    { role: "General Secretary", data: gsec },
    ...(treas ? [{ role: "Treasurer", data: treas }] : []),
  ];

  const vicePresidents = conference.committee?.vicePresidents || [];
  const jointSecretaries = conference.committee?.jointSecretaries || [];

  const locationLabel = [
    conference.wardNo ? `Ward ${conference.wardNo}` : null,
    conference.panchayath,
    conference.constituency ? `${conference.constituency} Constituency` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
    <Dialog
      open={Boolean(conference)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-2xl border-slate-200 bg-white p-0 text-[#111827] shadow-2xl sm:max-w-3xl sm:rounded-3xl">
        <DialogHeader className="shrink-0 border-b border-slate-200 bg-white px-5 py-4 text-left sm:px-6">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <Badge className="bg-[#056037] font-mono text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#056037]">
              Unit Conference
            </Badge>
            {conference.affiliationCode && (
              <Badge
                variant="secondary"
                className="font-mono text-[10px] font-semibold text-slate-600"
              >
                {conference.affiliationCode}
              </Badge>
            )}
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {conference.date}
            </span>
          </div>
          <DialogTitle className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
            {conference.unitName}
          </DialogTitle>
          {locationLabel && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#056037]" aria-hidden="true" />
              <span>{locationLabel}</span>
            </p>
          )}
        </DialogHeader>

        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {/* Photos Switcher */}
          <div className="space-y-2.5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img
                src={activePhoto.src}
                alt={`${conference.unitName} — ${activePhoto.label}`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {photos.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {photos.map((p) => (
                  <Button
                    key={p.key}
                    type="button"
                    size="xs"
                    variant={activePhoto.key === p.key ? "default" : "outline"}
                    onClick={() => setPhotoTab(p.key)}
                    className={
                      activePhoto.key === p.key
                        ? "rounded-full bg-[#056037] text-white hover:bg-[#044d2c]"
                        : "rounded-full border-slate-300 text-slate-700"
                    }
                  >
                    <ImageIcon className="h-3 w-3" aria-hidden="true" />
                    <span>{p.label}</span>
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Committee Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#056037]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#111827] sm:text-lg">
                Unit Committee Office Bearers
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {coreBearers.map((slot) => (
                <Card
                  key={slot.role}
                  className="flex-row items-center gap-3 rounded-2xl border-slate-200/90 bg-slate-50/70 p-3.5 shadow-none sm:flex-col sm:items-start"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white sm:h-16 sm:w-16">
                    {slot.data.photoSrc ? (
                      <img
                        src={slot.data.photoSrc}
                        alt={`${slot.data.name} (${slot.role})`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-emerald-50 font-display text-lg font-bold text-[#056037]">
                        {(slot.data.name || slot.role).slice(0, 1).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Badge className="bg-[#056037] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white hover:bg-[#056037]">
                      {slot.role}
                    </Badge>
                    <p className="font-display text-sm leading-snug font-bold break-words text-[#111827]">
                      {slot.data.name || "—"}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                      {slot.data.phone && (
                        <a
                          href={`tel:${slot.data.phone.replace(/\s+/g, "")}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium hover:text-[#056037]"
                        >
                          <Phone className="h-3 w-3 text-[#056037]" />
                          <span>{slot.data.phone}</span>
                        </a>
                      )}
                      {slot.data.bloodGroup && (
                        <Badge className="bg-rose-100 px-1.5 py-0 font-mono text-[10px] font-bold text-rose-700 hover:bg-rose-100">
                          <Droplet className="h-2.5 w-2.5" />
                          {slot.data.bloodGroup}
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {(vicePresidents.length > 0 || jointSecretaries.length > 0) && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {vicePresidents.length > 0 && (
                  <Card className="gap-2 rounded-2xl border-slate-200/90 bg-white p-3.5 shadow-none">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                        Vice Presidents
                      </h4>
                      <Badge variant="secondary" className="font-mono text-[10px]">
                        {vicePresidents.length}
                      </Badge>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {vicePresidents.map((vp, idx) => (
                        <div
                          key={`${vp.name}-${idx}`}
                          className="flex items-center justify-between gap-2 py-1.5 text-xs first:pt-0 last:pb-0"
                        >
                          <span className="font-semibold text-[#111827]">
                            {vp.name}
                          </span>
                          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-500">
                            {vp.phone && <span>{vp.phone}</span>}
                            {vp.bloodGroup && (
                              <Badge className="bg-rose-100 px-1.5 py-0 text-[9.5px] font-bold text-rose-700 hover:bg-rose-100">
                                {vp.bloodGroup}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {jointSecretaries.length > 0 && (
                  <Card className="gap-2 rounded-2xl border-slate-200/90 bg-white p-3.5 shadow-none">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                        Joint Secretaries
                      </h4>
                      <Badge variant="secondary" className="font-mono text-[10px]">
                        {jointSecretaries.length}
                      </Badge>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {jointSecretaries.map((js, idx) => (
                        <div
                          key={`${js.name}-${idx}`}
                          className="flex items-center justify-between gap-2 py-1.5 text-xs first:pt-0 last:pb-0"
                        >
                          <span className="font-semibold text-[#111827]">
                            {js.name}
                          </span>
                          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-500">
                            {js.phone && <span>{js.phone}</span>}
                            {js.bloodGroup && (
                              <Badge className="bg-rose-100 px-1.5 py-0 text-[9.5px] font-bold text-rose-700 hover:bg-rose-100">
                                {js.bloodGroup}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Fixed Modal Footer Downloads + Unique Unit QR */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-5 py-3.5 sm:px-6">
          {unitQrSrc ? (
            <div className="flex items-center gap-2.5">
              <img
                src={unitQrSrc}
                alt={`QR verification code for ${conference.unitName}`}
                className="h-10 w-10 rounded-lg border border-slate-200 bg-white p-0.5"
              />
              <div className="text-[10px] leading-tight text-slate-500">
                <p className="font-mono font-bold text-[#111827]">
                  {conference.affiliationCode || conference.id.toUpperCase()}
                </p>
                <p>Unit Verification QR</p>
              </div>
            </div>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={downloading === "poster"}
              onClick={async () => {
                setDownloading("poster");
                const safeName =
                  conference.unitName
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-+|-+$/g, "") || "unit";
                setPosterPreview({
                  title: `${conference.unitName} — Committee Poster`,
                  fileName: `${safeName}-committee-poster.png`,
                  dataUrl: null,
                  loading: true,
                });
                try {
                  const dataUrl = await renderUnitCommitteePosterDataUrl(
                    conference,
                    templates,
                  );
                  setPosterPreview({
                    title: `${conference.unitName} — Committee Poster`,
                    fileName: `${safeName}-committee-poster.png`,
                    dataUrl,
                    loading: false,
                  });
                } finally {
                  setDownloading(null);
                }
              }}
              className="rounded-full border-slate-300 bg-white text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {downloading === "poster"
                  ? "Generating Poster..."
                  : "Committee Poster"}
              </span>
            </Button>
            {showCertificateDownload && (
              <Button
                type="button"
                size="sm"
                disabled={downloading === "certificate"}
                onClick={async () => {
                  setDownloading("certificate");
                  try {
                    await downloadAffiliationCertificate(conference, templates);
                  } finally {
                    setDownloading(null);
                  }
                }}
                className="rounded-full bg-[#056037] text-xs font-bold text-white hover:bg-[#044d2c]"
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {downloading === "certificate"
                    ? "Generating Certificate..."
                    : "Affiliation Certificate"}
                </span>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>

    <PosterPreviewDialog
      preview={posterPreview}
      onClose={() => setPosterPreview(null)}
    />
    </>
  );
}
