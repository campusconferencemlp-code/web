"use client";

import * as React from "react";
import QRCode from "qrcode";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  Award,
  Download,
  Eye,
  EyeOff,
  FileImage,
  Grid3X3,
  Magnet,
  Move,
  Pencil,
  Pipette,
  Plus,
  QrCode,
  RotateCcw,
  Ruler,
  Type,
  Upload,
  X,
} from "lucide-react";
import type {
  CertificateLayoutConfig,
  Poster2LayoutConfig,
  PosterLayoutConfig,
  SchedulePosterLayoutConfig,
  TemplateFontKey,
  TemplateImageBoxConfig,
  TemplateTextFieldConfig,
  UnitTemplateSettings,
} from "@/data/msf-data";
import {
  downloadAffiliationCertificate,
  downloadSchedulePosterPng,
  downloadUnitCommitteePoster,
} from "@/lib/unit-document-generator";
import {
  DEFAULT_CERTIFICATE_LAYOUT,
  DEFAULT_POSTER2_LAYOUT,
  DEFAULT_POSTER_LAYOUT,
  DEFAULT_SCHEDULE_POSTER_LAYOUT,
  getTemplateFontCss,
  getUnitQrPayload,
  resolveCertificateLayout,
  resolveFieldSampleOrLiveText,
  resolvePoster2Layout,
  resolvePosterLayout,
  resolveSchedulePosterFieldText,
  resolveSchedulePosterLayout,
  SAMPLE_PREVIEW_CONFERENCE,
  SAMPLE_SCHEDULE_POSTER_PREVIEW,
  TEMPLATE_FONT_OPTIONS,
} from "@/lib/unit-template-defaults";
import { filesToUploadQueue } from "@/components/bulk-image-dropzone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "poster" | "poster2" | "certificate" | "schedulePoster";
type ImageSlotKey =
  | "presidentPhoto"
  | "secretaryPhoto"
  | "treasurerPhoto"
  | "vp1Photo"
  | "vp2Photo"
  | "vp3Photo"
  | "vp4Photo"
  | "js1Photo"
  | "js2Photo"
  | "js3Photo"
  | "js4Photo"
  | "qrBox";

interface UnitTemplateEditorProps {
  value: UnitTemplateSettings;
  posterPreviewDataUrl?: string;
  poster2PreviewDataUrl?: string;
  certificatePreviewDataUrl?: string;
  schedulePosterPreviewDataUrl?: string;
  onChange: (next: UnitTemplateSettings) => void;
  onPosterUpload: (dataUrl: string) => void;
  onPoster2Upload: (dataUrl: string) => void;
  onCertificateUpload: (dataUrl: string) => void;
  onSchedulePosterUpload: (dataUrl: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  saving?: boolean;
}

const IMAGE_SLOT_LABELS: Record<ImageSlotKey, string> = {
  presidentPhoto: "President Photo",
  secretaryPhoto: "Gen. Secretary Photo",
  treasurerPhoto: "Treasurer Photo",
  vp1Photo: "Vice President 1",
  vp2Photo: "Vice President 2",
  vp3Photo: "Vice President 3",
  vp4Photo: "Vice President 4",
  js1Photo: "Joint Secretary 1",
  js2Photo: "Joint Secretary 2",
  js3Photo: "Joint Secretary 3",
  js4Photo: "Joint Secretary 4",
  qrBox: "Unique Unit QR Code",
};

/**
 * Unconstrained while typing so Backspace clears cleanly; clamps & commits on blur/valid entry.
 */
function FreeNumberInput({
  value,
  min,
  max,
  step = 1,
  className = "",
  onCommit,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  className?: string;
  onCommit: (next: number) => void;
}) {
  const [draft, setDraft] = React.useState(String(value));
  const focusedRef = React.useRef(false);

  React.useEffect(() => {
    if (!focusedRef.current) {
      setDraft(String(value));
    }
  }, [value]);

  const commitClamped = (raw: string) => {
    const parsed = Number(raw);
    if (!raw.trim() || !Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.max(min, Math.min(max, parsed));
    setDraft(String(clamped));
    onCommit(clamped);
  };

  return (
    <Input
      type="text"
      inputMode="decimal"
      value={draft}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onChange={(e) => {
        const raw = e.target.value;
        // Allow partial typing including empty string and trailing decimal dot
        if (!/^-?\d*\.?\d*$/.test(raw)) return;
        setDraft(raw);
        const parsed = Number(raw);
        if (raw.trim() !== "" && !raw.endsWith(".") && Number.isFinite(parsed)) {
          onCommit(Math.max(min, Math.min(max, parsed)));
        }
      }}
      onBlur={() => {
        focusedRef.current = false;
        commitClamped(draft);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const cur = Number(draft);
          const base = Number.isFinite(cur) ? cur : value;
          const delta = e.key === "ArrowUp" ? step : -step;
          const next = Math.max(
            min,
            Math.min(max, Math.round((base + delta) * 100) / 100),
          );
          setDraft(String(next));
          onCommit(next);
        } else if (e.key === "Enter") {
          e.currentTarget.blur();
        }
      }}
      className={className}
    />
  );
}

export function UnitTemplateEditor({
  value,
  posterPreviewDataUrl,
  poster2PreviewDataUrl,
  certificatePreviewDataUrl,
  schedulePosterPreviewDataUrl,
  onChange,
  onPosterUpload,
  onPoster2Upload,
  onCertificateUpload,
  onSchedulePosterUpload,
  onSubmit,
  saving = false,
}: UnitTemplateEditorProps) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>("poster");
  const [selectedKind, setSelectedKind] = React.useState<"image" | "text">("image");
  const [selectedId, setSelectedId] = React.useState<string>("presidentPhoto");
  const [stageWidth, setStageWidth] = React.useState(440);
  const [sampleQrUrl, setSampleQrUrl] = React.useState<string>("");
  const [testingDownload, setTestingDownload] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [customColorOpen, setCustomColorOpen] = React.useState(false);
  const customColorInputRef = React.useRef<HTMLInputElement | null>(null);
  const [showGuides, setShowGuides] = React.useState(true);
  const [showRulers, setShowRulers] = React.useState(true);
  const [snapEnabled, setSnapEnabled] = React.useState(true);
  const [marginPct, setMarginPct] = React.useState(5);
  const [customGuides, setCustomGuides] = React.useState<
    Array<{ id: string; axis: "x" | "y"; pct: number }>
  >([]);
  const [activeGuides, setActiveGuides] = React.useState<{
    x: number | null;
    y: number | null;
  }>({ x: null, y: null });

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const dragStateRef = React.useRef<{
    pointerId: number;
    action: "move" | "resize";
    kind: "image" | "text" | "guide";
    id: string;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    originW: number;
    originH: number;
  } | null>(null);

  const posterLayout = React.useMemo(
    () => resolvePosterLayout(value.posterLayout),
    [value.posterLayout],
  );
  const poster2Layout = React.useMemo(
    () => resolvePoster2Layout(value.poster2Layout),
    [value.poster2Layout],
  );
  const certificateLayout = React.useMemo(
    () => resolveCertificateLayout(value.certificateLayout),
    [value.certificateLayout],
  );
  const schedulePosterLayout = React.useMemo(
    () => resolveSchedulePosterLayout(value.schedulePosterLayout),
    [value.schedulePosterLayout],
  );

  // Maintain responsive preview stage scale accurately
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(Math.max(240, el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode, isEditing]);

  // Generate sample QR preview image for certificate canvas
  React.useEffect(() => {
    QRCode.toDataURL(getUnitQrPayload(SAMPLE_PREVIEW_CONFERENCE), {
      width: 240,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then(setSampleQrUrl)
      .catch(() => {});
  }, []);

  // Switch active selection sensibly when toggling tabs
  React.useEffect(() => {
    if (mode === "poster" || mode === "poster2") {
      setSelectedKind("image");
      setSelectedId("presidentPhoto");
    } else if (mode === "certificate") {
      setSelectedKind("image");
      setSelectedId("qrBox");
    } else {
      setSelectedKind("text");
      setSelectedId("unitName");
    }
  }, [mode]);

  const exportW = mode === "certificate" ? 1600 : 1200;
  const exportH = mode === "certificate" ? 1131 : 1500;
  const scaleFactor = stageWidth / exportW;

  const activeBgSrc =
    mode === "poster"
      ? posterPreviewDataUrl || value.posterTemplateSrc
      : mode === "poster2"
        ? poster2PreviewDataUrl || value.posterTemplate2Src
        : mode === "certificate"
          ? certificatePreviewDataUrl || value.certificateTemplateSrc
          : schedulePosterPreviewDataUrl || value.schedulePosterTemplateSrc;

  const updatePosterLayout = (updater: (prev: PosterLayoutConfig) => PosterLayoutConfig) => {
    onChange({
      ...value,
      posterLayout: updater(posterLayout),
    });
  };

  const updatePoster2Layout = (
    updater: (prev: Poster2LayoutConfig) => Poster2LayoutConfig,
  ) => {
    onChange({
      ...value,
      poster2Layout: updater(poster2Layout),
    });
  };

  const updateCertificateLayout = (
    updater: (prev: CertificateLayoutConfig) => CertificateLayoutConfig,
  ) => {
    onChange({
      ...value,
      certificateLayout: updater(certificateLayout),
    });
  };

  const updateSchedulePosterLayout = (
    updater: (prev: SchedulePosterLayoutConfig) => SchedulePosterLayoutConfig,
  ) => {
    onChange({
      ...value,
      schedulePosterLayout: updater(schedulePosterLayout),
    });
  };

  const imageSlots: Array<{ key: ImageSlotKey; box: TemplateImageBoxConfig }> =
    mode === "poster"
      ? [
          { key: "presidentPhoto", box: posterLayout.presidentPhoto },
          { key: "secretaryPhoto", box: posterLayout.secretaryPhoto },
          { key: "treasurerPhoto", box: posterLayout.treasurerPhoto },
        ]
      : mode === "poster2"
        ? [
            { key: "presidentPhoto", box: poster2Layout.presidentPhoto },
            { key: "secretaryPhoto", box: poster2Layout.secretaryPhoto },
            { key: "treasurerPhoto", box: poster2Layout.treasurerPhoto },
            { key: "vp1Photo", box: poster2Layout.vp1Photo },
            { key: "vp2Photo", box: poster2Layout.vp2Photo },
            { key: "vp3Photo", box: poster2Layout.vp3Photo },
            { key: "vp4Photo", box: poster2Layout.vp4Photo },
            { key: "js1Photo", box: poster2Layout.js1Photo },
            { key: "js2Photo", box: poster2Layout.js2Photo },
            { key: "js3Photo", box: poster2Layout.js3Photo },
            { key: "js4Photo", box: poster2Layout.js4Photo },
          ]
        : mode === "certificate"
          ? [{ key: "qrBox", box: certificateLayout.qrBox }]
          : [];

  const textFields: TemplateTextFieldConfig[] =
    mode === "poster"
      ? posterLayout.fields
      : mode === "poster2"
        ? poster2Layout.fields
        : mode === "certificate"
          ? certificateLayout.fields
          : schedulePosterLayout.fields;

  const activeImageSlot =
    selectedKind === "image"
      ? imageSlots.find((s) => s.key === selectedId)
      : undefined;
  const activeTextField =
    selectedKind === "text"
      ? textFields.find((f) => f.id === selectedId)
      : undefined;

  const patchImageBox = (
    key: ImageSlotKey,
    patch: Partial<TemplateImageBoxConfig>,
  ) => {
    if (
      mode === "poster" &&
      (key === "presidentPhoto" ||
        key === "secretaryPhoto" ||
        key === "treasurerPhoto")
    ) {
      updatePosterLayout((prev) => ({
        ...prev,
        [key]: { ...prev[key], ...patch },
      }));
    } else if (mode === "poster2" && key !== "qrBox") {
      updatePoster2Layout((prev) => ({
        ...prev,
        [key]: { ...prev[key], ...patch },
      }));
    } else if (mode === "certificate" && key === "qrBox") {
      updateCertificateLayout((prev) => ({
        ...prev,
        qrBox: { ...prev.qrBox, ...patch },
      }));
    }
  };

  const patchTextField = (
    fieldId: string,
    patch: Partial<TemplateTextFieldConfig>,
  ) => {
    if (mode === "poster") {
      updatePosterLayout((prev) => ({
        ...prev,
        fields: prev.fields.map((f) =>
          f.id === fieldId ? { ...f, ...patch } : f,
        ),
      }));
    } else if (mode === "poster2") {
      updatePoster2Layout((prev) => ({
        ...prev,
        fields: prev.fields.map((f) =>
          f.id === fieldId ? { ...f, ...patch } : f,
        ),
      }));
    } else if (mode === "certificate") {
      updateCertificateLayout((prev) => ({
        ...prev,
        fields: prev.fields.map((f) =>
          f.id === fieldId ? { ...f, ...patch } : f,
        ),
      }));
    } else {
      updateSchedulePosterLayout((prev) => ({
        ...prev,
        fields: prev.fields.map((f) =>
          f.id === fieldId ? { ...f, ...patch } : f,
        ),
      }));
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const stage = stageRef.current;
    if (!drag || !stage || drag.pointerId !== e.pointerId) return;

    const rect = stage.getBoundingClientRect();
    const dxPct = ((e.clientX - drag.startClientX) / rect.width) * 100;
    const dyPct = ((e.clientY - drag.startClientY) / rect.height) * 100;

    const snapXTargets: number[] = [50];
    const snapYTargets: number[] = [50];
    if (marginPct > 0) {
      snapXTargets.push(marginPct, 100 - marginPct);
      snapYTargets.push(marginPct, 100 - marginPct);
    }
    for (const g of customGuides) {
      if (g.axis === "x") snapXTargets.push(g.pct);
      else snapYTargets.push(g.pct);
    }
    for (const f of textFields) {
      if (!f.visible || (drag.kind === "text" && f.id === drag.id)) continue;
      snapXTargets.push(f.x);
      snapYTargets.push(f.y);
    }
    for (const s of imageSlots) {
      if (s.box.visible === false || (drag.kind === "image" && s.key === drag.id))
        continue;
      snapXTargets.push(s.box.x, s.box.x + s.box.w / 2, s.box.x + s.box.w);
      snapYTargets.push(s.box.y, s.box.y + s.box.h / 2, s.box.y + s.box.h);
    }

    const findNearestSnap = (val: number, targets: number[], threshold = 1.1) => {
      let bestDist = threshold;
      let snapped: number | null = null;
      for (const t of targets) {
        const d = Math.abs(val - t);
        if (d < bestDist) {
          bestDist = d;
          snapped = t;
        }
      }
      return snapped;
    };

    if (drag.kind === "guide") {
      const nextX = Math.max(1, Math.min(99, Math.round((drag.originX + dxPct) * 10) / 10));
      const nextY = Math.max(1, Math.min(99, Math.round((drag.originY + dyPct) * 10) / 10));
      setCustomGuides((prev) =>
        prev.map((g) =>
          g.id === drag.id
            ? { ...g, pct: g.axis === "x" ? nextX : nextY }
            : g,
        ),
      );
      return;
    }

    if (drag.kind === "image") {
      if (drag.action === "move") {
        let nextX = Math.max(
          0,
          Math.min(100 - drag.originW, Math.round((drag.originX + dxPct) * 10) / 10),
        );
        let nextY = Math.max(
          0,
          Math.min(100 - drag.originH, Math.round((drag.originY + dyPct) * 10) / 10),
        );
        let guideX: number | null = null;
        let guideY: number | null = null;

        if (snapEnabled) {
          // Check left, center, and right edges of box
          const leftSnap = findNearestSnap(nextX, snapXTargets);
          const centerXSnap = findNearestSnap(
            nextX + drag.originW / 2,
            snapXTargets,
          );
          const rightSnap = findNearestSnap(
            nextX + drag.originW,
            snapXTargets,
          );
          if (centerXSnap !== null) {
            nextX = Math.round((centerXSnap - drag.originW / 2) * 10) / 10;
            guideX = centerXSnap;
          } else if (leftSnap !== null) {
            nextX = Math.round(leftSnap * 10) / 10;
            guideX = leftSnap;
          } else if (rightSnap !== null) {
            nextX = Math.round((rightSnap - drag.originW) * 10) / 10;
            guideX = rightSnap;
          }

          const topSnap = findNearestSnap(nextY, snapYTargets);
          const centerYSnap = findNearestSnap(
            nextY + drag.originH / 2,
            snapYTargets,
          );
          const bottomSnap = findNearestSnap(
            nextY + drag.originH,
            snapYTargets,
          );
          if (centerYSnap !== null) {
            nextY = Math.round((centerYSnap - drag.originH / 2) * 10) / 10;
            guideY = centerYSnap;
          } else if (topSnap !== null) {
            nextY = Math.round(topSnap * 10) / 10;
            guideY = topSnap;
          } else if (bottomSnap !== null) {
            nextY = Math.round((bottomSnap - drag.originH) * 10) / 10;
            guideY = bottomSnap;
          }
        }
        setActiveGuides({ x: guideX, y: guideY });
        patchImageBox(drag.id as ImageSlotKey, { x: nextX, y: nextY });
      } else {
        setActiveGuides({ x: null, y: null });
        const nextW = Math.max(
          5,
          Math.min(80, Math.round((drag.originW + dxPct) * 10) / 10),
        );
        const nextH = Math.max(
          5,
          Math.min(80, Math.round((drag.originH + dyPct) * 10) / 10),
        );
        patchImageBox(drag.id as ImageSlotKey, { w: nextW, h: nextH });
      }
    } else {
      let nextX = Math.max(
        2,
        Math.min(98, Math.round((drag.originX + dxPct) * 10) / 10),
      );
      let nextY = Math.max(
        2,
        Math.min(98, Math.round((drag.originY + dyPct) * 10) / 10),
      );
      let guideX: number | null = null;
      let guideY: number | null = null;
      if (snapEnabled) {
        const sx = findNearestSnap(nextX, snapXTargets);
        const sy = findNearestSnap(nextY, snapYTargets);
        if (sx !== null) {
          nextX = Math.round(sx * 10) / 10;
          guideX = sx;
        }
        if (sy !== null) {
          nextY = Math.round(sy * 10) / 10;
          guideY = sy;
        }
      }
      setActiveGuides({ x: guideX, y: guideY });
      patchTextField(drag.id, { x: nextX, y: nextY });
    }
  };

  const stopDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current?.pointerId === e.pointerId) {
      dragStateRef.current = null;
      setActiveGuides({ x: null, y: null });
    }
  };

  const previewSettings: UnitTemplateSettings = {
    ...value,
    posterTemplateSrc: posterPreviewDataUrl || value.posterTemplateSrc,
    posterTemplate2Src: poster2PreviewDataUrl || value.posterTemplate2Src,
    certificateTemplateSrc:
      certificatePreviewDataUrl || value.certificateTemplateSrc,
    schedulePosterTemplateSrc:
      schedulePosterPreviewDataUrl || value.schedulePosterTemplateSrc,
  };

  const activeFontMeta = activeTextField
    ? TEMPLATE_FONT_OPTIONS.find((f) => f.key === activeTextField.fontFamily) ||
      TEMPLATE_FONT_OPTIONS[0]
    : TEMPLATE_FONT_OPTIONS[0];

  return (
    <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-5 shadow-none sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold">
            <Award className="h-5 w-5 text-[#056037]" />
            <span>
              Poster &amp; Affiliation Certificate Template Designer
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Upload your custom templates, drag image boxes &amp; text placeholders into position, adjust corner radius, and pick fonts (including Anek Malayalam variants) &amp; colors. Each unit certificate automatically gets a unique scannable QR code.
          </p>
        </div>

        {!isEditing ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="rounded-full border-slate-300 bg-white px-4 text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit Templates</span>
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1">
              <Button
                type="button"
                size="sm"
                variant={mode === "poster" ? "default" : "ghost"}
                onClick={() => setMode("poster")}
                className={
                  mode === "poster"
                    ? "rounded-xl bg-[#056037] text-xs font-bold text-white"
                    : "rounded-xl text-xs font-semibold text-slate-600"
                }
              >
                <FileImage className="h-3.5 w-3.5" />
                <span>Poster 1 (Names)</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "poster2" ? "default" : "ghost"}
                onClick={() => setMode("poster2")}
                className={
                  mode === "poster2"
                    ? "rounded-xl bg-[#056037] text-xs font-bold text-white"
                    : "rounded-xl text-xs font-semibold text-slate-600"
                }
              >
                <FileImage className="h-3.5 w-3.5" />
                <span>Poster 2 (4+4 Photos)</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "certificate" ? "default" : "ghost"}
                onClick={() => setMode("certificate")}
                className={
                  mode === "certificate"
                    ? "rounded-xl bg-[#056037] text-xs font-bold text-white"
                    : "rounded-xl text-xs font-semibold text-slate-600"
                }
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>Affiliation Certificate (A4)</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "schedulePoster" ? "default" : "ghost"}
                onClick={() => setMode("schedulePoster")}
                className={
                  mode === "schedulePoster"
                    ? "rounded-xl bg-[#056037] text-xs font-bold text-white"
                    : "rounded-xl text-xs font-semibold text-slate-600"
                }
              >
                <FileImage className="h-3.5 w-3.5" />
                <span>Schedule Poster (4:5)</span>
              </Button>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(false)}
              className="rounded-full border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-3.5 w-3.5" />
              <span>Close</span>
            </Button>
          </div>
        )}
      </div>

      {!isEditing ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
              {previewSettings.posterTemplateSrc ? (
                <img
                  src={previewSettings.posterTemplateSrc}
                  alt="Committee Poster 1 template"
                  className="h-full w-full object-cover"
                />
              ) : (
                <FileImage className="h-6 w-6 text-[#056037]" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <Badge className="bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037] hover:bg-[#e8f4ee]">
                Poster 1 (Names)
              </Badge>
              <p className="truncate font-display text-sm font-bold text-[#111827]">
                {previewSettings.posterTemplateSrc
                  ? "Custom Template Active"
                  : "Default Emerald Layout"}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {posterLayout.fields.filter((f) => f.visible).length} fields · VP &amp; JS names
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
              {previewSettings.posterTemplate2Src ? (
                <img
                  src={previewSettings.posterTemplate2Src}
                  alt="Committee Poster 2 template"
                  className="h-full w-full object-cover"
                />
              ) : (
                <FileImage className="h-6 w-6 text-[#056037]" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <Badge className="bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037] hover:bg-[#e8f4ee]">
                Poster 2 (4+4 Photos)
              </Badge>
              <p className="truncate font-display text-sm font-bold text-[#111827]">
                {previewSettings.posterTemplate2Src
                  ? "Custom Template Active"
                  : "Auto when 4 VP & 4 JS"}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {poster2Layout.fields.filter((f) => f.visible).length} fields · 11 photo boxes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
              {previewSettings.certificateTemplateSrc ? (
                <img
                  src={previewSettings.certificateTemplateSrc}
                  alt="Affiliation Certificate template"
                  className="h-full w-full object-cover"
                />
              ) : (
                <QrCode className="h-6 w-6 text-[#056037]" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <Badge className="bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037] hover:bg-[#e8f4ee]">
                Affiliation Certificate (A4)
              </Badge>
              <p className="truncate font-display text-sm font-bold text-[#111827]">
                {previewSettings.certificateTemplateSrc
                  ? "Custom Template Active"
                  : "Default A4 Certificate Layout"}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {certificateLayout.fields.filter((f) => f.visible).length} active text fields · Auto unique QR
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
              {previewSettings.schedulePosterTemplateSrc ? (
                <img
                  src={previewSettings.schedulePosterTemplateSrc}
                  alt="Schedule Poster template"
                  className="h-full w-full object-cover"
                />
              ) : (
                <FileImage className="h-6 w-6 text-[#056037]" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <Badge className="bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037] hover:bg-[#e8f4ee]">
                Schedule Poster (4:5)
              </Badge>
              <p className="truncate font-display text-sm font-bold text-[#111827]">
                {previewSettings.schedulePosterTemplateSrc
                  ? "Custom Template Active"
                  : "Default Emerald Layout"}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {schedulePosterLayout.fields.filter((f) => f.visible).length} active text fields · Schedule Banner
              </p>
            </div>
          </div>
        </div>
      ) : (
      <form
        onSubmit={(e) => {
          onSubmit(e);
          setIsEditing(false);
        }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Interactive Drag-and-Drop Template Canvas */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor={`tpl-upload-${mode}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161616] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {activeBgSrc
                      ? `Change ${mode === "poster" ? "Poster 1" : mode === "poster2" ? "Poster 2" : mode === "certificate" ? "Certificate" : "Schedule Poster"} Image`
                      : `Upload ${mode === "poster" ? "Poster 1" : mode === "poster2" ? "Poster 2" : mode === "certificate" ? "Certificate" : "Schedule Poster"} Template`}
                  </span>
                </label>
                <input
                  id={`tpl-upload-${mode}`}
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (!file) return;
                    setUploadError(null);
                    try {
                      let url: string | undefined;
                      if (file.type.startsWith("image/")) {
                        const prepared = await filesToUploadQueue([file]);
                        url = prepared[0]?.dataUrl;
                      }
                      if (!url) {
                        url = await new Promise<string>((resolve, reject) => {
                          const objectUrl = URL.createObjectURL(file);
                          const img = new Image();
                          img.onload = () => {
                            URL.revokeObjectURL(objectUrl);
                            const maxDim = 2200;
                            const scale = Math.min(
                              1,
                              maxDim / Math.max(img.width, img.height),
                            );
                            const c = document.createElement("canvas");
                            c.width = Math.max(1, Math.round(img.width * scale));
                            c.height = Math.max(1, Math.round(img.height * scale));
                            const ctx = c.getContext("2d");
                            if (!ctx) {
                              reject(new Error("Canvas unavailable"));
                              return;
                            }
                            ctx.drawImage(img, 0, 0, c.width, c.height);
                            resolve(c.toDataURL("image/jpeg", 0.9));
                          };
                          img.onerror = () => {
                            URL.revokeObjectURL(objectUrl);
                            reject(new Error("Unsupported image file"));
                          };
                          img.src = objectUrl;
                        });
                      }
                      if (mode === "poster") onPosterUpload(url);
                      else if (mode === "poster2") onPoster2Upload(url);
                      else if (mode === "certificate") onCertificateUpload(url);
                      else onSchedulePosterUpload(url);
                    } catch {
                      setUploadError(
                        "Could not read selected image. Please choose a valid PNG, JPG, or WebP file.",
                      );
                    }
                  }}
                  className="sr-only"
                />

                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    if (mode === "poster") {
                      onChange({
                        ...value,
                        posterLayout: structuredClone(DEFAULT_POSTER_LAYOUT),
                      });
                    } else if (mode === "poster2") {
                      onChange({
                        ...value,
                        poster2Layout: structuredClone(DEFAULT_POSTER2_LAYOUT),
                      });
                    } else if (mode === "certificate") {
                      onChange({
                        ...value,
                        certificateLayout: structuredClone(
                          DEFAULT_CERTIFICATE_LAYOUT,
                        ),
                      });
                    } else {
                      onChange({
                        ...value,
                        schedulePosterLayout: structuredClone(
                          DEFAULT_SCHEDULE_POSTER_LAYOUT,
                        ),
                      });
                    }
                  }}
                  className="rounded-full"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Positions</span>
                </Button>

                <Button
                  type="button"
                  variant={showRulers ? "default" : "outline"}
                  size="xs"
                  onClick={() => setShowRulers((v) => !v)}
                  className={
                    showRulers
                      ? "rounded-full bg-[#111827] text-white"
                      : "rounded-full"
                  }
                >
                  <Ruler className="h-3 w-3" />
                  <span>Rulers</span>
                </Button>

                <Button
                  type="button"
                  variant={showGuides ? "default" : "outline"}
                  size="xs"
                  onClick={() => setShowGuides((v) => !v)}
                  className={
                    showGuides
                      ? "rounded-full bg-[#056037] text-white"
                      : "rounded-full"
                  }
                >
                  <Grid3X3 className="h-3 w-3" />
                  <span>Guides</span>
                </Button>

                <Button
                  type="button"
                  variant={snapEnabled ? "default" : "outline"}
                  size="xs"
                  onClick={() => setSnapEnabled((v) => !v)}
                  className={
                    snapEnabled
                      ? "rounded-full bg-slate-800 text-white"
                      : "rounded-full"
                  }
                >
                  <Magnet className="h-3 w-3" />
                  <span>Snap</span>
                </Button>

                <select
                  value={marginPct}
                  onChange={(e) => setMarginPct(Number(e.target.value))}
                  aria-label="Safe margin percentage"
                  className="h-7 rounded-full border border-slate-300 bg-white px-2.5 font-mono text-[10.5px] font-semibold text-slate-700"
                >
                  <option value={0}>Margin: Off</option>
                  <option value={4}>Margin: 4%</option>
                  <option value={5}>Margin: 5%</option>
                  <option value={8}>Margin: 8%</option>
                  <option value={10}>Margin: 10%</option>
                </select>

                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    setCustomGuides((prev) => [
                      ...prev,
                      { id: `gx-${Date.now()}`, axis: "x", pct: 50 },
                    ])
                  }
                  className="rounded-full bg-white"
                  title="Add draggable vertical guide"
                >
                  <Plus className="h-3 w-3" />
                  <span>V-Guide</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    setCustomGuides((prev) => [
                      ...prev,
                      { id: `gy-${Date.now()}`, axis: "y", pct: 50 },
                    ])
                  }
                  className="rounded-full bg-white"
                  title="Add draggable horizontal guide"
                >
                  <Plus className="h-3 w-3" />
                  <span>H-Guide</span>
                </Button>

                {selectedKind === "text" && activeTextField ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => patchTextField(activeTextField.id, { x: 50 })}
                      className="rounded-full bg-white"
                      title="Center selected element horizontally"
                    >
                      <AlignCenterHorizontal className="h-3 w-3" />
                      <span>Center X</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => patchTextField(activeTextField.id, { y: 50 })}
                      className="rounded-full bg-white"
                      title="Center selected element vertically"
                    >
                      <AlignCenterVertical className="h-3 w-3" />
                      <span>Center Y</span>
                    </Button>
                  </>
                ) : selectedKind === "image" && activeImageSlot ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() =>
                        patchImageBox(activeImageSlot.key, {
                          x: Math.round((50 - activeImageSlot.box.w / 2) * 10) / 10,
                        })
                      }
                      className="rounded-full bg-white"
                      title="Center image box horizontally"
                    >
                      <AlignCenterHorizontal className="h-3 w-3" />
                      <span>Center X</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() =>
                        patchImageBox(activeImageSlot.key, {
                          y: Math.round((50 - activeImageSlot.box.h / 2) * 10) / 10,
                        })
                      }
                      className="rounded-full bg-white"
                      title="Center image box vertically"
                    >
                      <AlignCenterVertical className="h-3 w-3" />
                      <span>Center Y</span>
                    </Button>
                  </>
                ) : null}

                {customGuides.length > 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => setCustomGuides([])}
                    className="rounded-full text-rose-600 hover:bg-rose-50"
                  >
                    <X className="h-3 w-3" />
                    <span>Clear Guides</span>
                  </Button>
                )}
              </div>

              <span className="font-mono text-[10px] text-slate-400">
                Drag boxes &amp; text to position
              </span>
            </div>

            {uploadError && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {uploadError}
              </p>
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-3 sm:p-4">
              <div className="mx-auto w-full max-w-[566px]">
                {showRulers && (
                  <div className="mb-1 flex items-end pl-6">
                    <div
                      role="button"
                      tabIndex={0}
                      title="Click ruler to add a vertical guide"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const pct = Math.max(
                          2,
                          Math.min(
                            98,
                            Math.round(((e.clientX - rect.left) / rect.width) * 1000) /
                              10,
                          ),
                        );
                        setCustomGuides((prev) => [
                          ...prev,
                          { id: `gx-${Date.now()}`, axis: "x", pct },
                        ]);
                      }}
                      className="relative h-5 w-full cursor-crosshair overflow-hidden rounded-t-lg border border-slate-300 bg-white font-mono text-[8px] text-slate-500"
                    >
                      {[0, 20, 40, 50, 60, 80, 100].map((pct) => (
                        <div
                          key={pct}
                          style={{ left: `${pct}%` }}
                          className="absolute inset-y-0 flex flex-col justify-between border-l border-slate-300 pl-0.5"
                        >
                          <span>{Math.round((pct / 100) * exportW)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-stretch">
                  {showRulers && (
                    <div
                      role="button"
                      tabIndex={0}
                      title="Click ruler to add a horizontal guide"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const pct = Math.max(
                          2,
                          Math.min(
                            98,
                            Math.round(((e.clientY - rect.top) / rect.height) * 1000) /
                              10,
                          ),
                        );
                        setCustomGuides((prev) => [
                          ...prev,
                          { id: `gy-${Date.now()}`, axis: "y", pct },
                        ]);
                      }}
                      className="relative mr-1 w-5 shrink-0 cursor-crosshair overflow-hidden rounded-l-lg border border-slate-300 bg-white font-mono text-[8px] text-slate-500"
                    >
                      {[0, 20, 40, 50, 60, 80].map((pct) => (
                        <div
                          key={pct}
                          style={{ top: `${pct}%` }}
                          className="absolute inset-x-0 border-t border-slate-300 pt-0.5 text-center leading-none"
                        >
                          <span className="block -rotate-90 origin-center text-[7px]">
                            {Math.round((pct / 100) * exportH)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    ref={stageRef}
                    onPointerMove={handleStagePointerMove}
                    onPointerUp={stopDrag}
                    onPointerCancel={stopDrag}
                    style={{
                      aspectRatio: `${exportW} / ${exportH}`,
                      touchAction: "none",
                    }}
                    className="relative w-full select-none overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm"
                  >
                {activeBgSrc ? (
                  <img
                    src={activeBgSrc}
                    alt={`${mode} template canvas`}
                    onError={() =>
                      setUploadError(
                        "Saved template image could not load. Click Upload / Change to re-upload.",
                      )
                    }
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <div className="pointer-events-none flex h-full w-full flex-col items-center justify-between border-[8px] border-[#056037]/20 bg-gradient-to-br from-white via-slate-50 to-emerald-50/60 p-6 text-center">
                    <span className="rounded-full bg-[#056037]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#056037]">
                      {mode === "poster"
                        ? "Default msf Poster 1 Frame (4:5)"
                        : mode === "poster2"
                          ? "Default msf Poster 2 Frame (4 VP + 4 JS Photos)"
                          : mode === "certificate"
                            ? "Default msf Affiliation Certificate Frame (A4)"
                            : "Default msf Schedule Poster Frame (4:5)"}
                    </span>
                    <p className="font-mono text-[10px] text-slate-400">
                      Upload custom background image or customize placeholder layout directly
                    </p>
                  </div>
                )}

                {/* Safe Margin & Alignment Guides Overlay */}
                {showGuides && (
                  <div className="pointer-events-none absolute inset-0 z-10">
                    {/* Safe Margin Box */}
                    {marginPct > 0 && (
                      <div
                        style={{
                          top: `${marginPct}%`,
                          right: `${marginPct}%`,
                          bottom: `${marginPct}%`,
                          left: `${marginPct}%`,
                        }}
                        className="absolute border border-dashed border-emerald-600/60"
                      >
                        <span className="absolute -top-4 left-0 rounded bg-emerald-700/80 px-1 font-mono text-[8.5px] font-bold text-white">
                          {marginPct}% margin
                        </span>
                      </div>
                    )}

                    {/* Center Crosshairs */}
                    <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-sky-500/60" />
                    <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-sky-500/60" />

                    {/* Rule-of-Thirds Guides */}
                    <div className="absolute inset-y-0 left-1/3 w-px border-l border-dotted border-slate-400/40" />
                    <div className="absolute inset-y-0 left-2/3 w-px border-l border-dotted border-slate-400/40" />
                    <div className="absolute inset-x-0 top-1/3 h-px border-t border-dotted border-slate-400/40" />
                    <div className="absolute inset-x-0 top-2/3 h-px border-t border-dotted border-slate-400/40" />
                  </div>
                )}

                {/* Active Smart Snap Guides while dragging */}
                {activeGuides.x !== null && (
                  <div
                    style={{ left: `${activeGuides.x}%` }}
                    className="pointer-events-none absolute inset-y-0 z-30 w-px -translate-x-1/2 bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.65)]"
                  />
                )}
                {activeGuides.y !== null && (
                  <div
                    style={{ top: `${activeGuides.y}%` }}
                    className="pointer-events-none absolute inset-x-0 z-30 h-px -translate-y-1/2 bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.65)]"
                  />
                )}

                {/* User-Added Draggable Ruler Guides */}
                {customGuides.map((g) => (
                  <div
                    key={g.id}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      e.currentTarget.setPointerCapture(e.pointerId);
                      dragStateRef.current = {
                        pointerId: e.pointerId,
                        action: "move",
                        kind: "guide",
                        id: g.id,
                        startClientX: e.clientX,
                        startClientY: e.clientY,
                        originX: g.axis === "x" ? g.pct : 0,
                        originY: g.axis === "y" ? g.pct : 0,
                        originW: 0,
                        originH: 0,
                      };
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      setCustomGuides((prev) =>
                        prev.filter((item) => item.id !== g.id),
                      );
                    }}
                    style={
                      g.axis === "x"
                        ? { left: `${g.pct}%` }
                        : { top: `${g.pct}%` }
                    }
                    title="Drag to move guide · Double-click to remove"
                    className={`group absolute z-20 ${
                      g.axis === "x"
                        ? "inset-y-0 w-2 -translate-x-1/2 cursor-ew-resize"
                        : "inset-x-0 h-2 -translate-y-1/2 cursor-ns-resize"
                    }`}
                  >
                    <div
                      className={
                        g.axis === "x"
                          ? "mx-auto h-full w-px bg-cyan-500 group-hover:w-0.5"
                          : "my-auto h-px w-full bg-cyan-500 group-hover:h-0.5"
                      }
                    />
                  </div>
                ))}

                {/* Draggable & Resizable Image / QR Boxes */}
                {imageSlots.map(({ key, box }) => {
                  if (box.visible === false) return null;
                  const active =
                    selectedKind === "image" && selectedId === key;
                  const scaledRadius = Math.max(
                    0,
                    Math.round(box.radius * scaleFactor),
                  );
                  return (
                    <div
                      key={key}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setSelectedKind("image");
                        setSelectedId(key);
                        dragStateRef.current = {
                          pointerId: e.pointerId,
                          action: "move",
                          kind: "image",
                          id: key,
                          startClientX: e.clientX,
                          startClientY: e.clientY,
                          originX: box.x,
                          originY: box.y,
                          originW: box.w,
                          originH: box.h,
                        };
                      }}
                      style={{
                        left: `${box.x}%`,
                        top: `${box.y}%`,
                        width: `${box.w}%`,
                        height: `${box.h}%`,
                        borderRadius: `${scaledRadius}px`,
                      }}
                      className={`group absolute flex cursor-grab items-center justify-center bg-white/85 shadow-xs backdrop-blur-[1px] active:cursor-grabbing ${
                        active
                          ? "ring-2 ring-[#f5cf00] ring-offset-1 border-2 border-[#056037]"
                          : "border border-dashed border-[#056037]/70 hover:border-[#056037]"
                      }`}
                    >
                      {key === "qrBox" && sampleQrUrl ? (
                        <img
                          src={sampleQrUrl}
                          alt="Unique Unit QR Code Preview"
                          className="pointer-events-none h-[88%] w-[88%] object-contain"
                          draggable={false}
                        />
                      ) : (
                        <span className="pointer-events-none px-1 text-center font-mono text-[9px] font-bold uppercase leading-tight text-[#056037]">
                          {IMAGE_SLOT_LABELS[key]}
                        </span>
                      )}

                      {/* Bottom-right corner resize knob */}
                      <button
                        type="button"
                        aria-label={`Resize ${IMAGE_SLOT_LABELS[key]}`}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          e.currentTarget.setPointerCapture(e.pointerId);
                          setSelectedKind("image");
                          setSelectedId(key);
                          dragStateRef.current = {
                            pointerId: e.pointerId,
                            action: "resize",
                            kind: "image",
                            id: key,
                            startClientX: e.clientX,
                            startClientY: e.clientY,
                            originX: box.x,
                            originY: box.y,
                            originW: box.w,
                            originH: box.h,
                          };
                        }}
                        className="absolute -right-1.5 -bottom-1.5 h-3.5 w-3.5 cursor-nwse-resize rounded-full border-2 border-white bg-[#056037] shadow"
                      />
                    </div>
                  );
                })}

                {/* Draggable Text Placeholders */}
                {textFields.map((field) => {
                  if (!field.visible) return null;
                  const active =
                    selectedKind === "text" && selectedId === field.id;
                  const text =
                    mode === "schedulePoster"
                      ? resolveSchedulePosterFieldText(
                          field.id,
                          SAMPLE_SCHEDULE_POSTER_PREVIEW,
                        )
                      : resolveFieldSampleOrLiveText(
                          field.id,
                          SAMPLE_PREVIEW_CONFERENCE,
                          previewSettings,
                          mode === "poster" || mode === "poster2",
                        );
                  const scaledFontSize = Math.max(
                    8,
                    field.fontSize * scaleFactor,
                  );
                  const translateX =
                    field.align === "center"
                      ? "-50%"
                      : field.align === "right"
                        ? "-100%"
                        : "0%";

                  return (
                    <div
                      key={field.id}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setSelectedKind("text");
                        setSelectedId(field.id);
                        dragStateRef.current = {
                          pointerId: e.pointerId,
                          action: "move",
                          kind: "text",
                          id: field.id,
                          startClientX: e.clientX,
                          startClientY: e.clientY,
                          originX: field.x,
                          originY: field.y,
                          originW: 0,
                          originH: 0,
                        };
                      }}
                      style={{
                        left: `${field.x}%`,
                        top: `${field.y}%`,
                        transform: `translate(${translateX}, -50%)`,
                        fontFamily: getTemplateFontCss(field.fontFamily),
                        fontWeight:
                          field.fontFamily === "vaaka"
                            ? 400
                            : Number(field.fontWeight),
                        fontSize: `${scaledFontSize}px`,
                        lineHeight: field.lineHeight ?? 1.25,
                        color: field.color,
                        textAlign: field.align,
                        maxWidth: "84%",
                      }}
                      className={`absolute cursor-grab rounded px-1 py-0.5 whitespace-pre transition-shadow active:cursor-grabbing ${
                        active
                          ? "bg-white/60 ring-2 ring-[#f5cf00] outline-1 outline-[#056037]"
                          : "hover:bg-white/40 hover:ring-1 hover:ring-slate-400"
                      }`}
                    >
                      {text || field.label}
                    </div>
                  );
                })}
              </div>
              </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Element Picker + Styling Controls */}
          <div className="space-y-4 lg:col-span-5">
            {/* Element Selector List */}
            <Card className="gap-3 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  1. Select Element to Edit
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {imageSlots.map(({ key, box }) => {
                    const active =
                      selectedKind === "image" && selectedId === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSelectedKind("image");
                          setSelectedId(key);
                        }}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                          active
                            ? "border-[#056037] bg-[#056037] text-white"
                            : box.visible === false
                              ? "border-slate-200 bg-white text-slate-400 line-through"
                              : "border-slate-300 bg-white text-slate-700 hover:border-[#056037]"
                        }`}
                      >
                        {key === "qrBox" ? (
                          <QrCode className="h-3 w-3" />
                        ) : (
                          <FileImage className="h-3 w-3" />
                        )}
                        <span>{IMAGE_SLOT_LABELS[key]}</span>
                      </button>
                    );
                  })}
                  {textFields.map((f) => {
                    const active =
                      selectedKind === "text" && selectedId === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setSelectedKind("text");
                          setSelectedId(f.id);
                        }}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                          active
                            ? "border-[#111827] bg-[#111827] text-white"
                            : !f.visible
                              ? "border-slate-200 bg-white text-slate-400 line-through"
                              : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                        }`}
                      >
                        <Type className="h-3 w-3" />
                        <span>{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Inspector for Selected Element */}
            {activeImageSlot ? (
              <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <Badge className="bg-[#056037] text-[10px] text-white">
                      Image / QR Box
                    </Badge>
                    <h3 className="mt-1 font-display text-base font-bold">
                      {IMAGE_SLOT_LABELS[activeImageSlot.key]}
                    </h3>
                  </div>
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() =>
                      patchImageBox(activeImageSlot.key, {
                        visible: activeImageSlot.box.visible === false,
                      })
                    }
                    className="rounded-full"
                  >
                    {activeImageSlot.box.visible === false ? (
                      <>
                        <EyeOff className="h-3 w-3" />
                        <span>Hidden</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3 w-3 text-[#056037]" />
                        <span>Visible</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        X Position (px)
                      </Label>
                      <FreeNumberInput
                        min={0}
                        max={exportW}
                        value={Math.round((activeImageSlot.box.x / 100) * exportW)}
                        onCommit={(pxVal) =>
                          patchImageBox(activeImageSlot.key, {
                            x: Math.max(0, Math.min(100, (pxVal / exportW) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        Y Position (px)
                      </Label>
                      <FreeNumberInput
                        min={0}
                        max={exportH}
                        value={Math.round((activeImageSlot.box.y / 100) * exportH)}
                        onCommit={(pxVal) =>
                          patchImageBox(activeImageSlot.key, {
                            y: Math.max(0, Math.min(100, (pxVal / exportH) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        Width (px)
                      </Label>
                      <FreeNumberInput
                        min={1}
                        max={exportW}
                        value={Math.round((activeImageSlot.box.w / 100) * exportW)}
                        onCommit={(pxVal) =>
                          patchImageBox(activeImageSlot.key, {
                            w: Math.max(1, Math.min(95, (pxVal / exportW) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        Height (px)
                      </Label>
                      <FreeNumberInput
                        min={1}
                        max={exportH}
                        value={Math.round((activeImageSlot.box.h / 100) * exportH)}
                        onCommit={(pxVal) =>
                          patchImageBox(activeImageSlot.key, {
                            h: Math.max(1, Math.min(95, (pxVal / exportH) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                      <span>Corner Radius (px)</span>
                      <FreeNumberInput
                        min={0}
                        max={400}
                        value={activeImageSlot.box.radius}
                        onCommit={(r) =>
                          patchImageBox(activeImageSlot.key, { radius: r })
                        }
                        className="h-7 w-20 rounded-lg border-slate-300 px-2 font-mono text-xs font-bold"
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={220}
                      step={2}
                      value={Math.min(220, activeImageSlot.box.radius)}
                      onChange={(e) =>
                        patchImageBox(activeImageSlot.key, {
                          radius: Number(e.target.value),
                        })
                      }
                      className="w-full accent-[#056037]"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {[
                        { label: "Square", r: 0 },
                        { label: "Soft (18px)", r: 18 },
                        { label: "Rounded (42px)", r: 42 },
                        { label: "Circle (220px)", r: 220 },
                      ].map((preset) => (
                        <Button
                          key={preset.label}
                          type="button"
                          size="xs"
                          variant="outline"
                          onClick={() =>
                            patchImageBox(activeImageSlot.key, {
                              radius: preset.r,
                            })
                          }
                          className="h-auto rounded-full px-2.5 py-0.5 text-[10px]"
                        >
                          {preset.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ) : activeTextField ? (
              <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <Badge className="bg-[#111827] text-[10px] text-white">
                      Text Placeholder
                    </Badge>
                    <h3 className="mt-1 font-display text-base font-bold">
                      {activeTextField.label}
                    </h3>
                  </div>
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() =>
                      patchTextField(activeTextField.id, {
                        visible: !activeTextField.visible,
                      })
                    }
                    className="rounded-full"
                  >
                    {activeTextField.visible ? (
                      <>
                        <Eye className="h-3 w-3 text-[#056037]" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" />
                        <span>Hidden</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <Label className="mb-1 block text-[11px] font-bold">
                      Font Family
                    </Label>
                    <select
                      value={activeTextField.fontFamily}
                      onChange={(e) => {
                        const nextFont = e.target.value as TemplateFontKey;
                        const opt = TEMPLATE_FONT_OPTIONS.find(
                          (o) => o.key === nextFont,
                        );
                        const validWeight = opt?.weights.some(
                          (w) => w.value === activeTextField.fontWeight,
                        )
                          ? activeTextField.fontWeight
                          : opt?.weights[0]?.value || "700";
                        patchTextField(activeTextField.id, {
                          fontFamily: nextFont,
                          fontWeight: validWeight,
                        });
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                    >
                      {TEMPLATE_FONT_OPTIONS.map((f) => (
                        <option key={f.key} value={f.key}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label className="mb-1 block text-[11px] font-bold">
                      Font Variant / Weight
                    </Label>
                    <select
                      value={activeTextField.fontWeight}
                      onChange={(e) =>
                        patchTextField(activeTextField.id, {
                          fontWeight: e.target
                            .value as TemplateTextFieldConfig["fontWeight"],
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                    >
                      {activeFontMeta.weights.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        X Position (px)
                      </Label>
                      <FreeNumberInput
                        min={0}
                        max={exportW}
                        value={Math.round((activeTextField.x / 100) * exportW)}
                        onCommit={(pxVal) =>
                          patchTextField(activeTextField.id, {
                            x: Math.max(0, Math.min(100, (pxVal / exportW) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <Label className="mb-1 block font-mono text-[10.5px] font-bold">
                        Y Position (px)
                      </Label>
                      <FreeNumberInput
                        min={0}
                        max={exportH}
                        value={Math.round((activeTextField.y / 100) * exportH)}
                        onCommit={(pxVal) =>
                          patchTextField(activeTextField.id, {
                            y: Math.max(0, Math.min(100, (pxVal / exportH) * 100)),
                          })
                        }
                        className="h-8 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                      <span>Font Size (px)</span>
                      <FreeNumberInput
                        min={4}
                        max={220}
                        value={activeTextField.fontSize}
                        onCommit={(sz) =>
                          patchTextField(activeTextField.id, { fontSize: sz })
                        }
                        className="h-7 w-20 rounded-lg border-slate-300 px-2 font-mono text-xs font-bold"
                      />
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={92}
                      step={1}
                      value={Math.min(92, activeTextField.fontSize)}
                      onChange={(e) =>
                        patchTextField(activeTextField.id, {
                          fontSize: Number(e.target.value),
                        })
                      }
                      className="w-full accent-[#056037]"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                      <span>Line Spacing</span>
                      <FreeNumberInput
                        min={0.6}
                        max={4}
                        step={0.05}
                        value={activeTextField.lineHeight ?? 1.25}
                        onCommit={(lh) =>
                          patchTextField(activeTextField.id, { lineHeight: lh })
                        }
                        className="h-7 w-20 rounded-lg border-slate-300 px-2 font-mono text-xs font-bold"
                      />
                    </div>
                    <input
                      type="range"
                      min={0.8}
                      max={2.8}
                      step={0.05}
                      value={activeTextField.lineHeight ?? 1.25}
                      onChange={(e) =>
                        patchTextField(activeTextField.id, {
                          lineHeight: Number(e.target.value),
                        })
                      }
                      className="w-full accent-[#056037]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <Label className="block text-[11px] font-bold">
                          Text Color
                        </Label>
                        <button
                          type="button"
                          onClick={() => setCustomColorOpen((v) => !v)}
                          className="font-mono text-[10px] font-bold text-[#056037] hover:underline"
                        >
                          {customColorOpen ? "Hide Picker" : "Custom Picker"}
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          ref={customColorInputRef}
                          type="color"
                          value={
                            /^#[0-9a-f]{6}$/i.test(activeTextField.color)
                              ? activeTextField.color
                              : "#111827"
                          }
                          onChange={(e) =>
                            patchTextField(activeTextField.id, {
                              color: e.target.value,
                            })
                          }
                          aria-label="Pick text color"
                          className="h-9 w-10 shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5"
                        />
                        <Input
                          type="text"
                          value={activeTextField.color}
                          onChange={(e) =>
                            patchTextField(activeTextField.id, {
                              color: e.target.value,
                            })
                          }
                          placeholder="#111827"
                          className="h-9 min-w-0 rounded-xl border-slate-300 px-2.5 font-mono text-xs"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-xs"
                          title="Pick custom / screen color"
                          aria-label="Pick custom or screen color"
                          onClick={async () => {
                            const win = window as unknown as {
                              EyeDropper?: new () => {
                                open: () => Promise<{ sRGBHex: string }>;
                              };
                            };
                            if (win.EyeDropper) {
                              try {
                                const res = await new win.EyeDropper().open();
                                if (res?.sRGBHex) {
                                  patchTextField(activeTextField.id, {
                                    color: res.sRGBHex,
                                  });
                                  return;
                                }
                              } catch {
                                // user cancelled eyedropper
                              }
                            }
                            customColorInputRef.current?.click();
                          }}
                          className="h-9 w-9 shrink-0 rounded-xl border-slate-300 bg-white text-slate-600 hover:border-[#056037] hover:text-[#056037]"
                        >
                          <Pipette className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {[
                          "#ffffff",
                          "#111827",
                          "#056037",
                          "#ffd41c",
                          "#dc2626",
                          "#1d4ed8",
                          "#475569",
                        ].map((swatch) => {
                          const selected =
                            activeTextField.color.toLowerCase() ===
                            swatch.toLowerCase();
                          return (
                            <button
                              key={swatch}
                              type="button"
                              aria-label={`Set color ${swatch}`}
                              onClick={() =>
                                patchTextField(activeTextField.id, {
                                  color: swatch,
                                })
                              }
                              style={{ backgroundColor: swatch }}
                              className={`h-5 w-5 rounded-full border transition ${
                                selected
                                  ? "scale-110 border-[#056037] ring-2 ring-[#056037]/30"
                                  : "border-slate-300 hover:scale-105"
                              }`}
                            />
                          );
                        })}
                      </div>

                      {customColorOpen && (() => {
                        const cleanHex = /^#[0-9a-f]{6}$/i.test(
                          activeTextField.color,
                        )
                          ? activeTextField.color
                          : "#111827";
                        const r = parseInt(cleanHex.slice(1, 3), 16);
                        const g = parseInt(cleanHex.slice(3, 5), 16);
                        const b = parseInt(cleanHex.slice(5, 7), 16);
                        const setRgb = (nr: number, ng: number, nb: number) => {
                          const toHex = (n: number) =>
                            Math.max(0, Math.min(255, n))
                              .toString(16)
                              .padStart(2, "0");
                          patchTextField(activeTextField.id, {
                            color: `#${toHex(nr)}${toHex(ng)}${toHex(nb)}`,
                          });
                        };
                        return (
                          <div className="mt-2.5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[10px]">
                            <div className="flex items-center gap-2">
                              <span className="w-4 font-mono font-bold text-rose-600">
                                R
                              </span>
                              <input
                                type="range"
                                min={0}
                                max={255}
                                value={r}
                                onChange={(e) =>
                                  setRgb(Number(e.target.value), g, b)
                                }
                                className="w-full accent-rose-600"
                              />
                              <span className="w-6 text-right font-mono">
                                {r}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-4 font-mono font-bold text-emerald-700">
                                G
                              </span>
                              <input
                                type="range"
                                min={0}
                                max={255}
                                value={g}
                                onChange={(e) =>
                                  setRgb(r, Number(e.target.value), b)
                                }
                                className="w-full accent-emerald-600"
                              />
                              <span className="w-6 text-right font-mono">
                                {g}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-4 font-mono font-bold text-blue-600">
                                B
                              </span>
                              <input
                                type="range"
                                min={0}
                                max={255}
                                value={b}
                                onChange={(e) =>
                                  setRgb(r, g, Number(e.target.value))
                                }
                                className="w-full accent-blue-600"
                              />
                              <span className="w-6 text-right font-mono">
                                {b}
                              </span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    <div>
                      <Label className="mb-1 block text-[11px] font-bold">
                        Alignment
                      </Label>
                      <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                        {(["left", "center", "right"] as const).map((al) => (
                          <button
                            key={al}
                            type="button"
                            onClick={() =>
                              patchTextField(activeTextField.id, { align: al })
                            }
                            className={`rounded-lg py-1.5 text-[11px] font-bold capitalize transition ${
                              activeTextField.align === al
                                ? "bg-[#056037] text-white"
                                : "text-slate-600 hover:bg-white"
                            }`}
                          >
                            {al}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ) : null}

            {/* Signatories & Save Controls */}
            <Card className="gap-3 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <Label className="text-[11px] font-bold">
                    District President Signatory
                  </Label>
                  <Input
                    type="text"
                    value={value.districtPresidentName ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...value,
                        districtPresidentName: e.target.value,
                      })
                    }
                    placeholder="District President Name"
                    className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <Label className="text-[11px] font-bold">
                    District Secretary Signatory
                  </Label>
                  <Input
                    type="text"
                    value={value.districtSecretaryName ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...value,
                        districtSecretaryName: e.target.value,
                      })
                    }
                    placeholder="District General Secretary Name"
                    className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={testingDownload}
                  onClick={async () => {
                    setTestingDownload(true);
                    try {
                      if (mode === "poster") {
                        await downloadUnitCommitteePoster(
                          {
                            ...SAMPLE_PREVIEW_CONFERENCE,
                            committee: {
                              ...SAMPLE_PREVIEW_CONFERENCE.committee!,
                              vicePresidents:
                                SAMPLE_PREVIEW_CONFERENCE.committee!.vicePresidents.slice(
                                  0,
                                  3,
                                ),
                              jointSecretaries:
                                SAMPLE_PREVIEW_CONFERENCE.committee!.jointSecretaries.slice(
                                  0,
                                  3,
                                ),
                            },
                          },
                          previewSettings,
                        );
                      } else if (mode === "poster2") {
                        await downloadUnitCommitteePoster(
                          SAMPLE_PREVIEW_CONFERENCE,
                          previewSettings,
                        );
                      } else if (mode === "certificate") {
                        await downloadAffiliationCertificate(
                          SAMPLE_PREVIEW_CONFERENCE,
                          previewSettings,
                        );
                      } else {
                        await downloadSchedulePosterPng(
                          SAMPLE_SCHEDULE_POSTER_PREVIEW,
                          previewSettings,
                        );
                      }
                    } finally {
                      setTestingDownload(false);
                    }
                  }}
                  className="rounded-full bg-white text-xs font-bold"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {testingDownload
                      ? "Rendering PNG..."
                      : `Test ${mode === "poster" ? "Poster 1" : mode === "poster2" ? "Poster 2" : mode === "certificate" ? "Certificate" : "Schedule Poster"} PNG`}
                  </span>
                </Button>

                <Button
                  type="submit"
                  loading={saving}
                  disabled={saving}
                  className="h-auto rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#044d2c]"
                >
                  <Move className="h-3.5 w-3.5" />
                  <span>Save Template &amp; Layout</span>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
      )}
    </Card>
  );
}
