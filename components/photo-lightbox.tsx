"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Download, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

function buildDownloadName(item: LightboxItem, index: number): string {
  const base = (item.title || item.alt || `msf-photo-${index + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  const cleanSrc = item.src.split("?")[0] || "";
  const extMatch = /\.(png|jpe?g|webp|gif)$/i.exec(cleanSrc);
  const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
  return `${base || "msf-photo"}-${index + 1}.${ext}`;
}

export function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const titleId = React.useId();
  const [downloading, setDownloading] = React.useState(false);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  React.useEffect(() => {
    if (activeIndex === null || items.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onChangeIndex]);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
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
      const down = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const up = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", down);
      dialog.addEventListener("pointerup", up);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", down);
        dialog.removeEventListener("pointerup", up);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupOutside?.();
    };
  }, [onClose]);

  const current =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  const handleDownload = async () => {
    if (!current || activeIndex === null || downloading) return;
    const filename = buildDownloadName(current, activeIndex);
    setDownloading(true);
    try {
      const res = await fetch(current.src);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement("a");
      a.href = current.src;
      a.download = filename;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl border border-slate-200 bg-white p-0 text-[#0f172a] shadow-2xl"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">
            <h1
              id={titleId}
              className="min-w-0 truncate font-display text-base font-bold text-[#0f172a] sm:text-lg"
            >
              {current.title || current.caption || "Event Photo"}
            </h1>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={downloading}
                onClick={handleDownload}
                title="Download photo"
                aria-label={downloading ? "Downloading photo..." : "Download photo"}
                className="rounded-full border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0f172a]"
              >
                {downloading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
              </Button>

              <form method="dialog">
                <Button
                  type="submit"
                  variant="outline"
                  size="icon"
                  aria-label="Close photo viewer"
                  className="rounded-full border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0f172a]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>

          <div className="relative flex items-center justify-center bg-[#f8fafc] p-4 sm:p-6">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[68dvh] w-auto rounded-2xl object-contain shadow-sm"
            />

            {items.length > 1 && (
              <>
                <Button
                  type="button"
                  size="icon-lg"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 rounded-full border border-slate-200 bg-white/95 text-[#0f172a] shadow-md hover:bg-white sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon-lg"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next photo"
                  className="absolute right-3 rounded-full border border-slate-200 bg-white/95 text-[#0f172a] shadow-md hover:bg-white sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </>
            )}
          </div>

          {(current.caption || items.length > 1) && (
            <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-3 text-xs text-slate-600">
              <span className="truncate">{current.caption || current.alt}</span>
              <span className="shrink-0 font-mono font-semibold text-[#0f172a]">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
