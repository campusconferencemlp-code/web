"use client";

import * as React from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  Droplet,
  Mail,
  MapPin,
  Pencil,
  Phone,
  QrCode,
  X,
} from "lucide-react";
import type { CommitteeMemberRecord } from "@/data/msf-data";
import { FacebookIcon, InstagramIcon } from "@/components/msf-emblem";

export function MemberPortrait({
  member,
  className = "h-full w-full",
}: {
  member: Pick<CommitteeMemberRecord, "name" | "photoSrc" | "stampColor">;
  className?: string;
}) {
  if (member.photoSrc) {
    return (
      <img
        src={member.photoSrc}
        alt={member.name}
        className={`${className} object-cover object-top grayscale contrast-110 transition duration-300 group-hover:grayscale-0`}
      />
    );
  }

  const initials = member.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className={`${className} relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-200 to-slate-400 text-slate-800`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        className="h-full w-full text-slate-600/45"
        fill="currentColor"
      >
        <circle cx="60" cy="46" r="24" />
        <path d="M16 136c4-32 22-46 44-46s40 14 44 46" />
      </svg>
      <span
        aria-hidden="true"
        className="absolute bottom-2 right-2.5 font-mono text-[11px] font-bold tracking-widest text-slate-700/75"
      >
        {initials}
      </span>
    </div>
  );
}

export function MemberProfileModal({
  member,
  onClose,
}: {
  member: CommitteeMemberRecord | null;
  onClose: () => void;
}) {
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const titleId = React.useId();
  const [qrUrl, setQrUrl] = React.useState<string>("");

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (member && !dialog.open) {
      dialog.showModal();
    } else if (!member && dialog.open) {
      dialog.close();
    }
  }, [member]);

  React.useEffect(() => {
    if (!member) {
      setQrUrl("");
      return;
    }

    let cancelled = false;
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${member.name}`,
      `TITLE:${member.role} (${member.constituency})`,
      `ORG:MSF Malappuram District Committee`,
      `TEL;TYPE=CELL:${member.phone}`,
      `EMAIL:${member.email}`,
      `NOTE:Blood Group ${member.bloodGroup} | ID ${member.qrCodeId} | IG ${member.instagram}`,
      "END:VCARD",
    ].join("\n");

    QRCode.toDataURL(vcard, {
      width: 220,
      margin: 1,
      color: { dark: "#111827", light: "#ffffff" },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrUrl("");
      });

    return () => {
      cancelled = true;
    };
  }, [member]);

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
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const down = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const up = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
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

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-0 text-[#141414] shadow-2xl"
    >
      {member && (
        <div>
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#faf7ec] px-6 py-5">
            <div className="flex items-center gap-4">
              <div
                style={
                  {
                    "--stamp-color": member.stampColor,
                    "--stamp-cut": "#faf7ec",
                  } as React.CSSProperties
                }
                className="stamp-perforated h-20 w-18 shrink-0"
              >
                <div className="h-full w-full overflow-hidden bg-slate-200">
                  <MemberPortrait member={member} />
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#161616] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00]">
                  {member.level === "district"
                    ? "District Committee"
                    : "Constituency Committee"}
                </span>
                <h1
                  id={titleId}
                  className="mt-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
                >
                  {member.name}
                </h1>
                <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                  {member.role}
                </p>
              </div>
            </div>

            <form method="dialog">
              <button
                type="submit"
                aria-label="Close member profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056037]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Profile Details + Unique QR Code */}
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
            <div className="space-y-4 sm:col-span-7">
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="inline-flex items-center gap-2 font-medium text-slate-600">
                    <MapPin className="h-4 w-4 text-[#056037]" aria-hidden="true" />
                    Constituency
                  </dt>
                  <dd className="font-bold text-[#141414]">
                    {member.constituency}
                  </dd>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="inline-flex items-center gap-2 font-medium text-slate-600">
                    <Droplet className="h-4 w-4 text-rose-600" aria-hidden="true" />
                    Blood Group
                  </dt>
                  <dd className="rounded-full bg-rose-100 px-3 py-0.5 font-mono text-xs font-bold text-rose-700">
                    {member.bloodGroup}
                  </dd>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="inline-flex items-center gap-2 font-medium text-slate-600">
                    <Phone className="h-4 w-4 text-[#056037]" aria-hidden="true" />
                    Phone
                  </dt>
                  <dd>
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, "")}`}
                      className="font-mono text-xs font-bold text-[#141414] hover:text-[#056037] hover:underline sm:text-sm"
                    >
                      {member.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="inline-flex shrink-0 items-center gap-2 font-medium text-slate-600">
                    <Mail className="h-4 w-4 text-[#056037]" aria-hidden="true" />
                    Email
                  </dt>
                  <dd className="min-w-0 truncate">
                    <a
                      href={`mailto:${member.email}`}
                      className="font-mono text-xs font-semibold text-[#1d56d4] hover:underline"
                    >
                      {member.email}
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-pink-600 hover:text-pink-600"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href={member.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </a>
                <Link
                  href={`/admin?edit=${encodeURIComponent(member.id)}`}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit in Admin</span>
                </Link>
              </div>
            </div>

            {/* Unique QR Code Card */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-[#faf7ec] p-5 text-center sm:col-span-5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-600">
                <QrCode className="h-3.5 w-3.5 text-[#056037]" aria-hidden="true" />
                <span>Unique Digital ID</span>
              </div>

              <div className="mt-3 flex h-40 w-40 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs">
                {qrUrl ? (
                  <img
                    src={qrUrl}
                    alt={`Unique QR code for ${member.name}`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="font-mono text-xs text-slate-400">
                    Generating QR...
                  </span>
                )}
              </div>

              <p className="mt-3 font-mono text-xs font-bold tracking-wider text-[#141414]">
                {member.qrCodeId}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">
                Scan to save phone, email, blood group &amp; constituency contact
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
