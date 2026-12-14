"use client";

import * as React from "react";
import { Upload, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export interface QueuedUpload {
  id: string;
  name: string;
  label: string;
  customized: boolean;
  dataUrl: string;
  sizeKb: number;
}

const MAX_UPLOAD_BYTES = 3.4 * 1024 * 1024;
const SUPPORTED_IMAGE_PREFIX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i;

export function filenameToLabel(filename: string): string {
  const stem = filename.replace(/\.[^.]+$/, "").trim();
  const clean = stem.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return "MSF Upload";
  return clean.replace(/\b\w/g, (c) => c.toUpperCase());
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 2000;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error(`Canvas unavailable for ${file.name}`));
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.86));
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Unsupported image file: ${file.name}`));
    };
    img.src = objectUrl;
  });
}

function estimateBytes(dataUrl: string): number {
  const idx = dataUrl.indexOf(",");
  if (idx < 0) return 0;
  return Math.floor((dataUrl.length - idx - 1) * 0.75);
}

export async function filesToUploadQueue(
  files: FileList | File[],
): Promise<QueuedUpload[]> {
  const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
  const results: QueuedUpload[] = [];

  for (const file of list) {
    let dataUrl = await readAsDataUrl(file);
    if (
      !SUPPORTED_IMAGE_PREFIX.test(dataUrl) ||
      estimateBytes(dataUrl) > MAX_UPLOAD_BYTES
    ) {
      dataUrl = await compressImageToDataUrl(file);
    }

    const bytes = estimateBytes(dataUrl);
    results.push({
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name,
      label: filenameToLabel(file.name),
      customized: false,
      dataUrl,
      sizeKb: Math.max(1, Math.round(bytes / 1024)),
    });
  }

  return results;
}

export function BulkImageDropzone({
  queue,
  onChangeQueue,
  progress,
  chooseLabel = "Choose Photos (Single or Multiple)",
  hint = "Drag & drop multiple images here, or click to select from device.",
  aspectClass = "aspect-[4/3]",
  labelPlaceholder = "Caption / title",
}: {
  queue: QueuedUpload[];
  onChangeQueue: React.Dispatch<React.SetStateAction<QueuedUpload[]>>;
  progress: { done: number; total: number } | null;
  chooseLabel?: string;
  hint?: string;
  aspectClass?: string;
  labelPlaceholder?: string;
}) {
  const inputId = React.useId();
  const [dragging, setDragging] = React.useState(false);
  const [preparing, setPreparing] = React.useState(false);

  const appendFiles = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0) return;
    setPreparing(true);
    try {
      const prepared = await filesToUploadQueue(files);
      if (prepared.length > 0) {
        onChangeQueue((prev) => [...prev, ...prepared]);
      }
    } finally {
      setPreparing(false);
    }
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void appendFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-4 text-center transition ${
          dragging
            ? "border-[#056037] bg-emerald-50/70"
            : "border-slate-300 bg-slate-50/70 hover:border-slate-400"
        }`}
      >
        <label
          htmlFor={inputId}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{preparing ? "Preparing images..." : chooseLabel}</span>
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            void appendFiles(e.target.files);
            e.target.value = "";
          }}
          className="sr-only"
        />
        <p className="mt-2 text-[11px] text-slate-500">{hint}</p>
      </div>

      {progress && (
        <Card className="gap-0 rounded-xl border-emerald-200 bg-emerald-50 p-3 shadow-none">
          <div className="flex items-center justify-between font-mono text-[11px] font-bold text-emerald-900">
            <span>Uploading to Cloudflare R2 &amp; D1...</span>
            <span>
              {progress.done} / {progress.total}
            </span>
          </div>
          <Progress
            value={Math.round((progress.done / Math.max(1, progress.total)) * 100)}
            className="mt-1.5 h-2 bg-emerald-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
          />
        </Card>
      )}

      {queue.length > 0 && (
        <Card className="gap-2 rounded-2xl border-slate-200 bg-slate-50/60 p-3 shadow-none">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-slate-700">
              {queue.length} photo{queue.length === 1 ? "" : "s"} queued
            </span>
            <Button
              type="button"
              variant="link"
              size="xs"
              disabled={Boolean(progress)}
              onClick={() => onChangeQueue([])}
              className="h-auto p-0 font-mono text-[11px] font-semibold text-rose-600"
            >
              Clear all
            </Button>
          </div>

          <div className="grid max-h-64 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3">
            {queue.map((item) => (
              <Card
                key={item.id}
                className="relative gap-0 rounded-xl border-slate-200 bg-white p-1.5 shadow-2xs"
              >
                <div className="relative">
                  <img
                    src={item.dataUrl}
                    alt={item.label}
                    className={`${aspectClass} w-full rounded-lg object-cover`}
                  />
                  <Badge className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-white hover:bg-black/70">
                    {item.sizeKb} KB
                  </Badge>
                  <Button
                    type="button"
                    size="icon-xs"
                    disabled={Boolean(progress)}
                    aria-label={`Remove ${item.name}`}
                    onClick={() =>
                      onChangeQueue((prev) =>
                        prev.filter((q) => q.id !== item.id),
                      )
                    }
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 text-white hover:bg-rose-600"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>

                <Input
                  type="text"
                  disabled={Boolean(progress)}
                  value={item.label}
                  onChange={(e) => {
                    const next = e.target.value;
                    onChangeQueue((prev) =>
                      prev.map((q) =>
                        q.id === item.id
                          ? { ...q, label: next, customized: true }
                          : q,
                      ),
                    );
                  }}
                  placeholder={labelPlaceholder}
                  className="mt-1.5 h-auto rounded-lg border-slate-200 px-2 py-1 text-[11px] text-slate-800 focus-visible:border-[#056037]"
                />
              </Card>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
