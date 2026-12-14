"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { CONSTITUENCY_COMMITTEES } from "@/data/msf-data";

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
              MSF Malappuram District Committee
            </p>
            <h1 id={titleId} className="mt-1 text-xl font-bold tracking-tight">
              {receipt
                ? "Enrollment Request Recorded"
                : "Join a Campus or Constituency Unit"}
            </h1>
          </div>

          <form method="dialog">
            <button
              type="submit"
              aria-label="Close membership dialog"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {receipt ? (
          <div className="space-y-5 p-6">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-muted)] p-4">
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
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--surface-border)] p-4 text-xs">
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

            <div className="flex justify-end gap-3 pt-1">
              <form method="dialog">
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-emerald-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                >
                  Done
                </button>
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
              <label
                htmlFor="msf-full-name"
                className="block text-sm font-semibold"
              >
                Student Full Name
              </label>
              <span
                id="msf-name-hint"
                className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
              >
                Enter at least 2 characters as on campus ID.
              </span>
              <input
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
                className="msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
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
                <label
                  htmlFor="msf-email"
                  className="block text-sm font-semibold"
                >
                  Email Address
                </label>
                <span
                  id="msf-email-hint"
                  className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
                >
                  Format: student@domain.com
                </span>
                <input
                  id="msf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="msf-email-hint"
                  data-error="msf-email-error"
                  placeholder="you@campus.edu.in"
                  className="msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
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
                <label
                  htmlFor="msf-constituency"
                  className="block text-sm font-semibold"
                >
                  Constituency
                </label>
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
                  {CONSTITUENCY_COMMITTEES.map((unit) => (
                    <option key={unit.id} value={unit.name}>
                      {unit.name} ({unit.zone})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="msf-campus"
                  className="block text-sm font-semibold"
                >
                  College or School Name
                </label>
                <span
                  id="msf-campus-hint"
                  className="mt-0.5 block text-xs text-[var(--ink-secondary)]"
                >
                  Your current campus or HSS
                </span>
                <input
                  id="msf-campus"
                  name="campus"
                  type="text"
                  required
                  minLength={3}
                  aria-describedby="msf-campus-hint"
                  data-error="msf-campus-error"
                  placeholder="e.g., PSMO College Tirurangadi"
                  className="msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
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
                <label
                  htmlFor="msf-wing"
                  className="block text-sm font-semibold"
                >
                  Preferred Wing
                </label>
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
              <button
                type="button"
                onClick={() => dialogRef.current?.requestClose()}
                className="rounded-xl border border-[var(--surface-border)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-emerald-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
              >
                Submit Unit Request
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
