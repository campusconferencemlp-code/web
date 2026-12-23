"use client";

import * as React from "react";
import { Download, Loader2 } from "lucide-react";
import { downloadDataUrlPng } from "@/lib/unit-document-generator";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface PosterPreviewState {
  title: string;
  fileName: string;
  dataUrl: string | null;
  loading?: boolean;
}

export function PosterPreviewDialog({
  preview,
  onClose,
}: {
  preview: PosterPreviewState | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(preview)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border-slate-200 bg-white p-5 text-[#111827]">
        <DialogHeader>
          <DialogTitle className="font-display text-base font-bold">
            {preview?.title || "Poster Preview"}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 pt-1">
          <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
            {preview?.loading ? (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-5 w-5 animate-spin text-[#056037]" />
                <span>Generating poster preview...</span>
              </div>
            ) : preview?.dataUrl ? (
              <img
                src={preview.dataUrl}
                alt={preview.title}
                className="max-h-72 w-auto rounded-xl object-contain shadow-sm"
              />
            ) : (
              <p className="py-12 text-xs text-slate-500">
                Could not render poster preview.
              </p>
            )}
          </div>

          <div className="flex w-full justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="rounded-full text-xs font-semibold"
            >
              Close
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={!preview?.dataUrl || Boolean(preview?.loading)}
              onClick={() => {
                if (!preview?.dataUrl) return;
                downloadDataUrlPng(preview.dataUrl, preview.fileName);
                onClose();
              }}
              className="rounded-full bg-[#056037] px-4 text-xs font-bold text-white hover:bg-[#044d2b]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PNG</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
