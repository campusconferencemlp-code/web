"use client";

import * as React from "react";
import { Check, Crop, RotateCw, ZoomIn, ZoomOut, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type CropAspectKey = "stamp" | "square" | "portrait";

const ASPECT_PRESETS: Record<
  CropAspectKey,
  { label: string; boxW: number; boxH: number; outW: number; outH: number }
> = {
  stamp: { label: "Stamp (4:4.2)", boxW: 300, boxH: 315, outW: 800, outH: 840 },
  square: { label: "Square (1:1)", boxW: 300, boxH: 300, outW: 800, outH: 800 },
  portrait: { label: "Portrait (3:4)", boxW: 270, boxH: 360, outW: 750, outH: 1000 },
};

export interface PhotoCropModalProps {
  src: string | null;
  onCancel: () => void;
  onApply: (croppedDataUrl: string) => void;
}

function getEffectiveDimensions(
  img: HTMLImageElement,
  boxW: number,
  boxH: number,
  zoom: number,
  rotation: number,
) {
  const natW = img.naturalWidth || 1;
  const natH = img.naturalHeight || 1;
  const swap = rotation % 180 !== 0;
  const rw = swap ? natH : natW;
  const rh = swap ? natW : natH;
  const baseScale = Math.max(boxW / rw, boxH / rh);
  const effScale = baseScale * zoom;
  const dispW = rw * effScale;
  const dispH = rh * effScale;
  const maxPanX = Math.max(0, (dispW - boxW) / 2);
  const maxPanY = Math.max(0, (dispH - boxH) / 2);
  return { natW, natH, effScale, maxPanX, maxPanY };
}

function renderCropToCanvas(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  boxW: number,
  boxH: number,
  outW: number,
  outH: number,
  zoom: number,
  panX: number,
  panY: number,
  rotation: number,
) {
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { natW, natH, effScale, maxPanX, maxPanY } = getEffectiveDimensions(
    img,
    boxW,
    boxH,
    zoom,
    rotation,
  );
  const clampedX = Math.max(-maxPanX, Math.min(maxPanX, panX));
  const clampedY = Math.max(-maxPanY, Math.min(maxPanY, panY));
  const outScaleX = outW / boxW;
  const outScaleY = outH / boxH;

  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, outW, outH);
  ctx.translate(
    (boxW / 2 + clampedX) * outScaleX,
    (boxH / 2 + clampedY) * outScaleY,
  );
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(effScale * outScaleX, effScale * outScaleY);
  ctx.drawImage(img, -natW / 2, -natH / 2, natW, natH);
  ctx.restore();
}

export function PhotoCropModal({
  src,
  onCancel,
  onApply,
}: PhotoCropModalProps) {
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const previewCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const imgRef = React.useRef<HTMLImageElement | null>(null);
  const dragRef = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originPanX: number;
    originPanY: number;
  } | null>(null);
  const titleId = React.useId();

  const [aspect, setAspect] = React.useState<CropAspectKey>("stamp");
  const [zoom, setZoom] = React.useState(1.15);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [rotation, setRotation] = React.useState(0);
  const [loaded, setLoaded] = React.useState(false);

  const preset = ASPECT_PRESETS[aspect];

  // Open/close native <dialog>
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (src && !dialog.open) {
      setZoom(1.1);
      setPan({ x: 0, y: 0 });
      setRotation(0);
      setLoaded(false);
      dialog.showModal();
    } else if (!src && dialog.open) {
      dialog.close();
    }
  }, [src]);

  // Native dialog close & Safari backdrop fallback
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = "";
      onCancel();
    };
    dialog.addEventListener("close", handleClose);

    let cleanupOutside: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = e.target === dialog && isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupOutside?.();
    };
  }, [onCancel]);

  // Load image cleanly
  React.useEffect(() => {
    if (!src) {
      imgRef.current = null;
      return;
    }
    let active = true;
    const img = new Image();
    if (!src.startsWith("data:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      if (!active) return;
      imgRef.current = img;
      setLoaded(true);
    };
    img.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  // Keep preview canvas in sync
  React.useEffect(() => {
    const canvas = previewCanvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !loaded) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderCropToCanvas(
      canvas,
      img,
      preset.boxW,
      preset.boxH,
      Math.round(preset.boxW * dpr),
      Math.round(preset.boxH * dpr),
      zoom,
      pan.x,
      pan.y,
      rotation,
    );
  }, [aspect, zoom, pan, rotation, loaded, preset.boxW, preset.boxH]);

  const clampPan = React.useCallback(
    (nextX: number, nextY: number, nextZoom = zoom, nextRot = rotation) => {
      const img = imgRef.current;
      if (!img) return { x: nextX, y: nextY };
      const { maxPanX, maxPanY } = getEffectiveDimensions(
        img,
        preset.boxW,
        preset.boxH,
        nextZoom,
        nextRot,
      );
      return {
        x: Math.max(-maxPanX, Math.min(maxPanX, nextX)),
        y: Math.max(-maxPanY, Math.min(maxPanY, nextY)),
      };
    },
    [preset.boxW, preset.boxH, zoom, rotation],
  );

  const handleApplyCrop = () => {
    const img = imgRef.current;
    if (!img) return;
    const outCanvas = document.createElement("canvas");
    renderCropToCanvas(
      outCanvas,
      img,
      preset.boxW,
      preset.boxH,
      preset.outW,
      preset.outH,
      zoom,
      pan.x,
      pan.y,
      rotation,
    );
    const dataUrl = outCanvas.toDataURL("image/jpeg", 0.9);
    onApply(dataUrl);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="w-[calc(100%-1.5rem)] max-w-lg max-h-[92dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl sm:rounded-3xl"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#056037]">
            <Crop className="h-3.5 w-3.5" />
            <span>Committee Portrait Cropper</span>
          </p>
          <h2 id={titleId} className="font-display text-lg font-extrabold">
            Adjust Photo Crop &amp; Size
          </h2>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cancel crop"
          className="rounded-full border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        {/* Aspect ratio selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(ASPECT_PRESETS) as CropAspectKey[]).map((key) => (
              <Button
                key={key}
                type="button"
                variant={aspect === key ? "default" : "outline"}
                onClick={() => {
                  setAspect(key);
                  setPan({ x: 0, y: 0 });
                }}
                className={`h-auto rounded-full px-3 py-1 text-xs font-bold ${
                  aspect === key
                    ? "bg-[#161616] text-white hover:bg-[#161616]/90"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {ASPECT_PRESETS[key].label}
              </Button>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              const nextRot = (rotation + 90) % 360;
              setRotation(nextRot);
              setPan((p) => clampPan(p.x, p.y, zoom, nextRot));
            }}
            className="h-auto rounded-full border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Rotate</span>
          </Button>
        </div>

        {/* Interactive drag-to-pan crop stage */}
        <div className="flex flex-col items-center rounded-2xl bg-[#0f172a] p-4">
          <div
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                pointerId: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                originPanX: pan.x,
                originPanY: pan.y,
              };
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              if (!d || d.pointerId !== e.pointerId) return;
              const dx = e.clientX - d.startX;
              const dy = e.clientY - d.startY;
              setPan(clampPan(d.originPanX + dx, d.originPanY + dy));
            }}
            onPointerUp={(e) => {
              if (dragRef.current?.pointerId === e.pointerId) {
                dragRef.current = null;
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
            onWheel={(e) => {
              e.preventDefault();
              const nextZoom = Math.max(
                1,
                Math.min(3.5, Math.round((zoom - e.deltaY * 0.002) * 100) / 100),
              );
              setZoom(nextZoom);
              setPan((p) => clampPan(p.x, p.y, nextZoom, rotation));
            }}
            style={{
              width: preset.boxW,
              maxWidth: "100%",
              aspectRatio: `${preset.boxW} / ${preset.boxH}`,
              touchAction: "none",
            }}
            className="relative cursor-grab overflow-hidden rounded-xl ring-2 ring-[#f5cf00] active:cursor-grabbing"
          >
            <canvas
              ref={previewCanvasRef}
              className="block h-full w-full"
            />
            {/* Rule-of-thirds overlay guides */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
            >
              <div className="border-r border-b border-white/25" />
              <div className="border-r border-b border-white/25" />
              <div className="border-b border-white/25" />
              <div className="border-r border-b border-white/25" />
              <div className="border-r border-b border-white/25" />
              <div className="border-b border-white/25" />
              <div className="border-r border-white/25" />
              <div className="border-r border-white/25" />
              <div />
            </div>
          </div>

          <p className="mt-2.5 font-mono text-[10px] text-white/75">
            Drag photo to reposition · Output {preset.outW}×{preset.outH} px
          </p>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Zoom out"
            onClick={() => {
              const next = Math.max(1, Math.round((zoom - 0.15) * 100) / 100);
              setZoom(next);
              setPan((p) => clampPan(p.x, p.y, next, rotation));
            }}
            className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>

          <input
            type="range"
            min={1}
            max={3.5}
            step={0.05}
            aria-label="Photo zoom"
            value={zoom}
            onChange={(e) => {
              const next = Number(e.target.value);
              setZoom(next);
              setPan((p) => clampPan(p.x, p.y, next, rotation));
            }}
            className="h-2 flex-1 cursor-pointer accent-[#056037]"
          />

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Zoom in"
            onClick={() => {
              const next = Math.min(3.5, Math.round((zoom + 0.15) * 100) / 100);
              setZoom(next);
              setPan((p) => clampPan(p.x, p.y, next, rotation));
            }}
            className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>

          <span className="w-12 text-right font-mono text-xs font-bold text-slate-600">
            {zoom.toFixed(2)}×
          </span>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => {
              setZoom(1.1);
              setPan({ x: 0, y: 0 });
              setRotation(0);
            }}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Reset framing
          </Button>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => dialogRef.current?.close()}
              className="h-auto rounded-full border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={!loaded}
              onClick={handleApplyCrop}
              className="h-auto rounded-full bg-[#056037] px-5 py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Apply Crop</span>
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
