"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { PUBLIC_CONSTITUENCY_COMMITTEES } from "@/data/msf-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface JoinModalProps {
  open: boolean;
  onClose: () => void;
  defaultConstituency?: string;
  defaultWing?: string;
}

interface SubmissionReceipt {
  name: string;
  constituency: string;
  wing: string;
  campus: string;
  referenceId: string;
}

export function JoinModal({
  open,
  onClose,
  defaultConstituency = "Malappuram",
  defaultWing = "College Unit",
}: JoinModalProps) {
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const formRef = React.useRef<HTMLFormElement | null>(null);
  const titleId = React.useId();

  const [constituency, setConstituency] = React.useState(defaultConstituency);
  const [wing, setWing] = React.useState(defaultWing);
  const [receipt, setReceipt] = React.useState<SubmissionReceipt | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = React.useState("");

  React.useEffect(() => {
    setConstituency(defaultConstituency);
  }, [defaultConstituency]);

  React.useEffect(() => {
    setWing(defaultWing);
  }, [defaultWing]);

  // Open/close native <dialog> via showModal() / close()
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setReceipt(null);
      formRef.current?.reset();
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Handle native close + reset returnValue + closedby="any" fallback
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Mandatory fallback for browsers without native dialog.closedBy (e.g. Safari)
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
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupOutside?.();
    };
  }, [onClose]);

  // Sync ARIA invalid/describedby state after interaction (matching :user-invalid)
  React.useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncControl = (
      control: HTMLInputElement | HTMLSelectElement,
      shouldAnnounce: boolean,
    ) => {
      const valid = control.validity.valid;
      if (!supportsUserInvalid) {
        control.classList.toggle("user-invalid-fallback", !valid);
        control.classList.toggle("user-valid-fallback", valid);
      }
      control.setAttribute("aria-invalid", valid ? "false" : "true");
      linkError(control, !valid);

      if (!valid && shouldAnnounce && control.dataset.error) {
        const errorEl = document.getElementById(control.dataset.error);
        const msg = errorEl?.textContent?.trim();
        if (msg) {
          clearTimeout(announceTimer);
          setLiveAnnouncement("");
          announceTimer = setTimeout(() => setLiveAnnouncement(msg), 350);
        }
      } else if (valid) {
        setLiveAnnouncement("");
      }
    };

    form
      .querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select")
      .forEach((el) => {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      });

    const onBlur = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement;
      if (!target.matches?.("input, select")) return;
      const st = dirtyState.get(target) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      st.hasBlurred = true;
      dirtyState.set(target, st);
      if (st.hasInteracted) syncControl(target, true);
    };

    const onInputOrChange = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement;
      if (!target.matches?.("input, select")) return;
      const st = dirtyState.get(target) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      st.hasInteracted = true;
      dirtyState.set(target, st);
      if (st.hasBlurred || e.type === "change") {
        syncControl(target, e.type === "change");
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement;
      if (!target.matches?.("input, select")) return;
      dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      syncControl(target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInputOrChange);
    form.addEventListener("change", onInputOrChange);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInputOrChange);
      form.removeEventListener("change", onInputOrChange);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [receipt]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid =
        form.querySelector<HTMLElement>(":invalid") ?? undefined;
      firstInvalid?.focus();
      return;
    }

    const fd = new FormData(form);
    const name = String(fd.get("fullName") || "").trim();
    const campus = String(fd.get("campus") || "").trim();
    const selConstituency = String(fd.get("constituency") || constituency);
    const selWing = String(fd.get("wing") || wing);

    const code = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      name,
      campus,
      constituency: selConstituency,
      wing: selWing,
      referenceId: `MSF-MLP-${code}`,
    });
  };

  return (
    <>
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      {/* Native top-layer modal without redundant role="dialog" or aria-modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        aria-labelledby={titleId}
        className="w-full rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-0 text-[var(--ink-primary)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--surface-border)] px-6 py-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]">
              msf Malappuram District Committee
            </p>
            <h1 id={titleId} className="mt-1 text-xl font-bold tracking-tight">
              {receipt
                ? "Enrollment Request Recorded"
                : "Join a Campus or Constituency Unit"}
            </h1>
          </div>

          <form method="dialog">
            <Button
              type="submit"
              variant="outline"
              size="icon"
              aria-label="Close membership dialog"
              className="rounded-full border-[var(--surface-border)] text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </div>

        {receipt ? (
          <div className="space-y-5 p-6">
            <Card className="flex-row items-start gap-3.5 rounded-2xl border-[var(--surface-border)] bg-[var(--surface-muted)] p-4 shadow-none">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-emerald)]"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-semibold">
                  Welcome, {receipt.name}. Your unit inquiry is ready.
                </p>
                <p className="text-[var(--ink-secondary)]">
                  The {receipt.constituency} committee coordinator for{" "}
                  <span className="font-medium text-[var(--ink-primary)]">
                    {receipt.wing}
                  </span>{" "}
                  will connect with your unit at {receipt.campus}.
                </p>
              </div>
            </Card>

            <Card className="gap-0 rounded-2xl border-[var(--surface-border)] p-4 shadow-none">
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[var(--ink-secondary)]">Reference ID</dt>
                  <dd className="mt-0.5 font-mono font-semibold">
                    {receipt.referenceId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-secondary)]">Constituency</dt>
                  <dd className="mt-0.5 font-semibold">{receipt.constituency}</dd>
                </div>
              </dl>
            </Card>

            <div className="flex justify-end gap-3 pt-1">
              <form method="dialog">
                <Button
                  type="submit"
                  className="h-auto rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-emerald-bright)]"
                >
                  Done
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 p-6"
          >
            <div>
              <Label htmlFor="msf-full-name" className="text-sm font-semibold">
                Student Full Name
              </Label>
              <span
                id="msf-name-hint"
                className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
              >
                Enter at least 2 characters as on campus ID.
              </span>
              <Input
                id="msf-full-name"
                name="fullName"
                type="text"
                required
                minLength={2}
                autoFocus
                autoComplete="name"
                aria-describedby="msf-name-hint"
                data-error="msf-name-error"
                placeholder="e.g., Muhammed Fasil P."
                className="msf-input mt-1.5 h-auto rounded-xl border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm focus-visible:border-[var(--brand-emerald)]"
              />
              <div id="msf-name-error" className="msf-error-msg">
                <AlertCircle
                  className="h-4 w-4 shrink-0"
                  role="img"
                  aria-label="Error"
                />
                <span>Please enter your full name (minimum 2 characters).</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="msf-email" className="text-sm font-semibold">
                  Email Address
                </Label>
                <span
                  id="msf-email-hint"
                  className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
                >
                  Format: student@domain.com
                </span>
                <Input
                  id="msf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="msf-email-hint"
                  data-error="msf-email-error"
                  placeholder="you@campus.edu.in"
                  className="msf-input mt-1.5 h-auto rounded-xl border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm focus-visible:border-[var(--brand-emerald)]"
                />
                <div id="msf-email-error" className="msf-error-msg">
                  <AlertCircle
                    className="h-4 w-4 shrink-0"
                    role="img"
                    aria-label="Error"
                  />
                  <span>Enter an email address in the format you@domain.com.</span>
                </div>
              </div>

              <div>
                <Label htmlFor="msf-constituency" className="text-sm font-semibold">
                  Constituency
                </Label>
                <span className="mt-0.5 block text-xs text-[var(--ink-secondary)]">
                  Select Malappuram block
                </span>
                <select
                  id="msf-constituency"
                  name="constituency"
                  required
                  value={constituency}
                  onChange={(e) => setConstituency(e.target.value)}
                  className="msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  {PUBLIC_CONSTITUENCY_COMMITTEES.map((unit) => (
                    <option key={unit.id} value={unit.name}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="msf-campus" className="text-sm font-semibold">
                  College or School Name
                </Label>
                <span
                  id="msf-campus-hint"
                  className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
                >
                  Your current campus or HSS
                </span>
                <Input
                  id="msf-campus"
                  name="campus"
                  type="text"
                  required
                  minLength={3}
                  aria-describedby="msf-campus-hint"
                  data-error="msf-campus-error"
                  placeholder="e.g., PSMO College Tirurangadi"
                  className="msf-input mt-1.5 h-auto rounded-xl border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm focus-visible:border-[var(--brand-emerald)]"
                />
                <div id="msf-campus-error" className="msf-error-msg">
                  <AlertCircle
                    className="h-4 w-4 shrink-0"
                    role="img"
                    aria-label="Error"
                  />
                  <span>Enter the name of your school or college.</span>
                </div>
              </div>

              <div>
                <Label htmlFor="msf-wing" className="text-sm font-semibold">
                  Preferred Wing
                </Label>
                <span className="mt-0.5 block text-xs text-[var(--ink-secondary)]">
                  Student wing or desk
                </span>
                <select
                  id="msf-wing"
                  name="wing"
                  value={wing}
                  onChange={(e) => setWing(e.target.value)}
                  className="msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  <option value="College Unit">College &amp; University Unit</option>
                  <option value="Haritha Wing">Haritha (Women&apos;s Wing)</option>
                  <option value="Higher Secondary">School &amp; +2 Unit</option>
                  <option value="Vidya Helpdesk">Vidya Academic Helpdesk</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--surface-border)] pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => dialogRef.current?.requestClose()}
                className="h-auto rounded-xl border-[var(--surface-border)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-auto rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-emerald-bright)]"
              >
                Submit Unit Request
              </Button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
