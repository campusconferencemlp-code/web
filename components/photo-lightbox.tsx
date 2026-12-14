"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  caption?: string;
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

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0b101b] p-0 text-white shadow-2xl"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
            <h1 id={titleId} className="font-display text-base font-bold sm:text-lg">
              {current.title || current.caption || "Event Photo"}
            </h1>
            <form method="dialog">
              <Button
                type="submit"
                variant="outline"
                size="icon"
                aria-label="Close photo viewer"
                className="rounded-full border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </div>

          <div className="relative flex items-center justify-center bg-black p-4">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[68dvh] w-auto rounded-xl object-contain"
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
                  className="absolute left-4 rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon-lg"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next photo"
                  className="absolute right-4 rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </>
            )}
          </div>

          {current.caption && (
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-xs text-white/75">
              <span>{current.caption}</span>
              <span className="font-mono">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
