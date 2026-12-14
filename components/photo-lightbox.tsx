"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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
              <button
                type="submit"
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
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
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next photo"
                  className="absolute right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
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
