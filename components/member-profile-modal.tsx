"use client";

import * as React from "react";
import QRCode from "qrcode";
import {
  Droplet,
  Mail,
  MapPin,
  Phone,
  QrCode,
  User,
  X,
} from "lucide-react";
import type { CommitteeMemberRecord } from "@/data/msf-data";
import { FacebookIcon, InstagramIcon } from "@/components/msf-emblem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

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
      <User
        aria-hidden="true"
        className="h-3/5 w-3/5 text-slate-600/50"
        strokeWidth={1.6}
      />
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
  const [qrUrl, setQrUrl] = React.useState<string>("");

  React.useEffect(() => {
    if (!member) {
      setQrUrl("");
      return;
    }

    let cancelled = false;
    const isConstituency = member.level === "constituency";
    const noteParts = [
      member.bloodGroup ? `Blood Group ${member.bloodGroup}` : "",
      `ID ${member.qrCodeId}`,
      !isConstituency && member.instagram ? `IG ${member.instagram}` : "",
    ].filter(Boolean);
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${member.name}`,
      `TITLE:${member.role} (${member.constituency})`,
      `ORG:MSF Malappuram District Committee`,
      `TEL;TYPE=CELL:${member.phone}`,
      member.email ? `EMAIL:${member.email}` : "",
      `NOTE:${noteParts.join(" | ")}`,
      "END:VCARD",
    ]
      .filter(Boolean)
      .join("\n");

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

  return (
    <Dialog
      open={Boolean(member)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-2xl gap-0 overflow-hidden rounded-3xl border-slate-200 bg-white p-0 text-[#141414] shadow-2xl sm:max-w-2xl"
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
                  <Badge className="bg-[#161616] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00] hover:bg-[#161616]">
                    {member.level === "district"
                      ? "District Committee"
                      : "Constituency Committee"}
                  </Badge>
                  <DialogTitle className="mt-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {member.name}
                  </DialogTitle>
                  <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                    {member.role}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onClose}
                aria-label="Close member profile"
                className="rounded-full border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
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

                  {member.unitName ? (
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <dt className="inline-flex items-center gap-2 font-medium text-slate-600">
                        <MapPin className="h-4 w-4 text-[#1d56d4]" aria-hidden="true" />
                        Unit
                      </dt>
                      <dd className="text-right font-semibold text-[#141414]">
                        {member.unitName}
                        {member.panchayath ? (
                          <span className="ml-1 text-xs font-normal text-slate-500">
                            ({member.panchayath})
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  ) : null}

                  {member.bloodGroup ? (
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <dt className="inline-flex items-center gap-2 font-medium text-slate-600">
                        <Droplet className="h-4 w-4 text-rose-600" aria-hidden="true" />
                        Blood Group
                      </dt>
                      <dd>
                        <Badge className="bg-rose-100 px-3 py-0.5 font-mono text-xs font-bold text-rose-700 hover:bg-rose-100">
                          {member.bloodGroup}
                        </Badge>
                      </dd>
                    </div>
                  ) : null}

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

                  {member.email ? (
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
                  ) : null}
                </dl>

                {/* Social Links (collected for District Committee members only) */}
                {member.level !== "constituency" &&
                (member.instagram || member.facebook) ? (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {member.instagram ? (
                      <Button
                        asChild
                        variant="outline"
                        className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-pink-600 hover:bg-white hover:text-pink-600"
                      >
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <InstagramIcon className="h-3.5 w-3.5" />
                          <span>Instagram</span>
                        </a>
                      </Button>
                    ) : null}
                    {member.facebook ? (
                      <Button
                        asChild
                        variant="outline"
                        className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:bg-white hover:text-blue-600"
                      >
                        <a
                          href={member.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FacebookIcon className="h-3.5 w-3.5" />
                          <span>Facebook</span>
                        </a>
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {/* Unique QR Code Card */}
              <Card className="items-center justify-center gap-0 rounded-2xl border-slate-200 bg-[#faf7ec] p-5 text-center shadow-none sm:col-span-5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  <QrCode className="h-3.5 w-3.5 text-[#056037]" aria-hidden="true" />
                  <span>Unique Digital ID</span>
                </div>

                <Card className="mt-3 h-40 w-40 items-center justify-center gap-0 rounded-2xl border-slate-200 bg-white p-2.5 shadow-2xs">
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
                </Card>

                <p className="mt-3 font-mono text-xs font-bold tracking-wider text-[#141414]">
                  {member.qrCodeId}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-slate-600">
                  Scan to save phone, email, blood group &amp; constituency contact
                </p>
              </Card>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
