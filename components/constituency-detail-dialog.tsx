"use client";

import * as React from "react";
import {
  Building2,
  CalendarCheck,
  Download,
  Flag,
  Mail,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  isUnitConferenceApproved,
  type CommitteeMemberRecord,
  type UnitCommitteeMemberInput,
  type UnitConferenceItem,
} from "@/data/msf-data";
import type { ConstituencyRecord, PanchayathRecord } from "@/lib/cms-db";
import { downloadCsvFile, slugifyFilename } from "@/lib/csv-export";
import type { PublicOrgAccount, UnitWardRecord } from "@/lib/org-portal-db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type DetailTab = "localbodies" | "committee" | "wards" | "conferences";

export function ConstituencyDetailDialog({
  constituency,
  account,
  localBodyAccounts,
  panchayaths,
  unitsWards,
  conferences,
  committeeMembers,
  onSelectConference,
  onClose,
}: {
  constituency: ConstituencyRecord | null;
  account?: PublicOrgAccount;
  localBodyAccounts: PublicOrgAccount[];
  panchayaths: PanchayathRecord[];
  unitsWards: UnitWardRecord[];
  conferences: UnitConferenceItem[];
  committeeMembers: CommitteeMemberRecord[];
  onSelectConference: (uc: UnitConferenceItem) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = React.useState<DetailTab>("localbodies");

  React.useEffect(() => {
    setTab("localbodies");
  }, [constituency?.id]);

  if (!constituency) return null;

  const constPanchayaths = panchayaths.filter(
    (p) =>
      p.constituencyId === constituency.id ||
      p.constituencyName.trim().toLowerCase() ===
        constituency.name.trim().toLowerCase(),
  );
  const constWards = unitsWards.filter(
    (w) =>
      w.constituencyId === constituency.id ||
      w.constituencyName.trim().toLowerCase() ===
        constituency.name.trim().toLowerCase(),
  );
  const constConfs = conferences.filter(
    (uc) =>
      uc.constituency.trim().toLowerCase() ===
      constituency.name.trim().toLowerCase(),
  );
  const constPublicMembers = committeeMembers.filter(
    (m) =>
      m.level === "constituency" &&
      m.constituency.trim().toLowerCase() ===
        constituency.name.trim().toLowerCase(),
  );

  const totalTarget =
    constPanchayaths.reduce((acc, p) => acc + p.targetUnits, 0) ||
    constituency.targetUnits;
  const formedWardsCount = constWards.filter((w) => w.formed).length;
  const formedTotal = Math.max(
    constPanchayaths.reduce((acc, p) => acc + p.formedUnits, 0),
    formedWardsCount,
    constituency.charteredUnits,
  );
  const progressPct =
    totalTarget > 0 ? Math.min(100, Math.round((formedTotal / totalTarget) * 100)) : 0;

  const committee = account?.committee;
  const officeBearers: Array<{
    roleLabel: string;
    member: UnitCommitteeMemberInput;
  }> = committee
    ? [
        { roleLabel: "President", member: committee.president },
        { roleLabel: "General Secretary", member: committee.generalSecretary },
        { roleLabel: "Treasurer", member: committee.treasurer },
      ]
    : [];

  return (
    <Dialog open={Boolean(constituency)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-4xl flex-col gap-0 overflow-hidden rounded-2xl border-slate-200 bg-white p-0 text-[#111827] shadow-2xl sm:max-w-4xl sm:rounded-3xl">
        <DialogHeader className="shrink-0 border-b border-slate-200 bg-white px-5 py-4 text-left sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pr-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-[#056037] font-mono text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#056037]">
                  {constituency.zone} Zone
                </Badge>
                {account ? (
                  <Badge className="bg-emerald-50 font-mono text-[10px] font-bold text-[#056037] hover:bg-emerald-50">
                    @{account.username}
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    No Account
                  </Badge>
                )}
                {account?.setupCompleted ? (
                  <Badge className="bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                    Setup Complete
                  </Badge>
                ) : account ? (
                  <Badge className="bg-amber-100 text-[10px] font-bold text-amber-800 hover:bg-amber-100">
                    Pending Onboarding
                  </Badge>
                ) : null}
              </div>
              <DialogTitle className="mt-1.5 font-display text-2xl font-extrabold text-[#111827]">
                {constituency.name} Constituency
              </DialogTitle>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                downloadCsvFile(
                  `msf-${slugifyFilename(constituency.name)}-details.csv`,
                  [
                    "Section",
                    "Name",
                    "Role / Kind",
                    "Local Body / Unit",
                    "Status / Phone",
                    "Extra",
                  ],
                  [
                    ...constPanchayaths.map((p) => [
                      "Local Body",
                      p.name,
                      p.kind,
                      constituency.name,
                      `${p.formedUnits}/${p.targetUnits} formed`,
                      p.status,
                    ]),
                    ...constWards.map((w) => [
                      "Unit / Ward",
                      w.wardName,
                      `Ward ${w.wardNumber || "-"}`,
                      w.panchayathName,
                      w.formed ? "Formed" : "Pending",
                      "",
                    ]),
                    ...officeBearers.map((o) => [
                      "Committee",
                      o.member.name,
                      o.roleLabel,
                      o.member.unitName || "",
                      o.member.phone || "",
                      o.member.email || "",
                    ]),
                  ],
                )
              }
              className="rounded-full border-slate-300 bg-white text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </Button>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {/* KPI Summary */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card className="gap-1 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none">
              <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                Local Bodies
              </span>
              <p className="font-display text-2xl font-extrabold text-[#111827]">
                {constPanchayaths.length}
              </p>
              <span className="text-[11px] text-slate-500">
                {constPanchayaths.filter((p) => p.kind === "Municipality").length} Mun ·{" "}
                {constPanchayaths.filter((p) => p.kind === "Grama Panchayath").length} GP
              </span>
            </Card>
            <Card className="gap-1 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none">
              <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                Units Progress
              </span>
              <p className="font-display text-2xl font-extrabold text-[#056037]">
                {progressPct}%
              </p>
              <span className="text-[11px] text-slate-500">
                {formedTotal} / {totalTarget} units
              </span>
            </Card>
            <Card className="gap-1 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none">
              <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                Wards Listed
              </span>
              <p className="font-display text-2xl font-extrabold text-[#111827]">
                {constWards.length}
              </p>
              <span className="text-[11px] text-slate-500">
                {formedWardsCount} formed
              </span>
            </Card>
            <Card className="gap-1 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none">
              <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                Conferences
              </span>
              <p className="font-display text-2xl font-extrabold text-[#111827]">
                {constConfs.length}
              </p>
              <span className="text-[11px] text-slate-500">
                {constConfs.filter((uc) => isUnitConferenceApproved(uc)).length} approved
              </span>
            </Card>
          </div>

          {/* Sub-navigation tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["localbodies", `Local Bodies (${constPanchayaths.length})`, Building2],
                ["committee", "Committee", Users],
                ["wards", `Units & Wards (${constWards.length})`, Flag],
                ["conferences", `Conferences (${constConfs.length})`, CalendarCheck],
              ] as const
            ).map(([key, label, Icon]) => (
              <Button
                key={key}
                type="button"
                size="sm"
                variant={tab === key ? "default" : "outline"}
                onClick={() => setTab(key)}
                className={
                  tab === key
                    ? "rounded-full bg-[#056037] text-xs font-bold text-white hover:bg-[#044d2b]"
                    : "rounded-full border-slate-200 bg-white text-xs font-semibold text-slate-700"
                }
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </Button>
            ))}
          </div>

          {tab === "localbodies" && (
            <div className="space-y-2.5">
              {constPanchayaths.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                  No Panchayaths or Municipalities listed for this constituency yet.
                </div>
              ) : (
                constPanchayaths.map((p) => {
                  const lbAcc = localBodyAccounts.find(
                    (a) =>
                      a.role === "localbody" &&
                      (a.panchayathId === p.id ||
                        (a.panchayathName || "").trim().toLowerCase() ===
                          p.name.trim().toLowerCase()),
                  );
                  const panWards = constWards.filter(
                    (w) =>
                      w.panchayathId === p.id ||
                      w.panchayathName.trim().toLowerCase() ===
                        p.name.trim().toLowerCase(),
                  );
                  return (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-[#111827]">{p.name}</p>
                          <Badge variant="secondary" className="text-[10px]">
                            {p.kind}
                          </Badge>
                          {lbAcc && (
                            <span className="font-mono text-[11px] font-semibold text-[#056037]">
                              @{lbAcc.username}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {panWards.length} wards listed ·{" "}
                          {lbAcc?.setupCompleted
                            ? "Setup Complete"
                            : lbAcc
                              ? "Onboarding Pending"
                              : "Login Not Generated"}
                        </p>
                      </div>
                      <div className="text-right font-mono text-xs">
                        <span className="font-bold text-[#056037]">
                          {p.formedUnits}
                        </span>
                        <span className="text-slate-400"> / {p.targetUnits}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === "committee" && (
            <div className="space-y-4">
              {!committee && constPublicMembers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                  Constituency committee details have not been submitted yet.
                </div>
              ) : (
                <>
                  {officeBearers.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {officeBearers.map(({ roleLabel, member }) => (
                        <Card
                          key={roleLabel}
                          className="gap-2 rounded-2xl border-slate-200 bg-slate-50/70 p-3.5 shadow-none"
                        >
                          <div className="flex items-center gap-3">
                            {member.photoSrc ? (
                              <img
                                src={member.photoSrc}
                                alt={member.name}
                                className="h-12 w-12 shrink-0 rounded-xl object-cover"
                              />
                            ) : (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#056037]/10 font-bold text-[#056037]">
                                {(member.name || roleLabel)[0]}
                              </div>
                            )}
                            <div className="min-w-0">
                              <span className="font-mono text-[10px] font-bold uppercase text-[#056037]">
                                {roleLabel}
                              </span>
                              <p className="truncate font-bold text-[#111827]">
                                {member.name || "—"}
                              </p>
                              {member.unitName && (
                                <p className="truncate text-[11px] text-slate-500">
                                  {member.unitName}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="space-y-0.5 text-[11px] text-slate-600">
                            {member.phone && (
                              <p className="flex items-center gap-1.5 font-mono">
                                <Phone className="h-3 w-3 text-slate-400" />
                                <span>{member.phone}</span>
                              </p>
                            )}
                            {member.email && (
                              <p className="flex items-center gap-1.5 truncate">
                                <Mail className="h-3 w-3 shrink-0 text-slate-400" />
                                <span className="truncate">{member.email}</span>
                              </p>
                            )}
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}

                  {committee &&
                    (committee.vicePresidents.length > 0 ||
                      committee.jointSecretaries.length > 0) && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {committee.vicePresidents.length > 0 && (
                          <Card className="gap-2 rounded-2xl border-slate-200 bg-white p-3.5 shadow-none">
                            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">
                              Vice Presidents ({committee.vicePresidents.length})
                            </p>
                            <div className="space-y-1.5 text-xs">
                              {committee.vicePresidents.map((vp, idx) => (
                                <div
                                  key={`${vp.name}-${idx}`}
                                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-2.5 py-1.5"
                                >
                                  <span className="font-semibold text-[#111827]">
                                    {vp.name}
                                    {vp.unitName ? ` · ${vp.unitName}` : ""}
                                  </span>
                                  {vp.phone && (
                                    <span className="font-mono text-[11px] text-slate-500">
                                      {vp.phone}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </Card>
                        )}
                        {committee.jointSecretaries.length > 0 && (
                          <Card className="gap-2 rounded-2xl border-slate-200 bg-white p-3.5 shadow-none">
                            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">
                              Joint Secretaries ({committee.jointSecretaries.length})
                            </p>
                            <div className="space-y-1.5 text-xs">
                              {committee.jointSecretaries.map((js, idx) => (
                                <div
                                  key={`${js.name}-${idx}`}
                                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-2.5 py-1.5"
                                >
                                  <span className="font-semibold text-[#111827]">
                                    {js.name}
                                    {js.unitName ? ` · ${js.unitName}` : ""}
                                  </span>
                                  {js.phone && (
                                    <span className="font-mono text-[11px] text-slate-500">
                                      {js.phone}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </Card>
                        )}
                      </div>
                    )}

                  {committee?.districtWorkingMembers &&
                    committee.districtWorkingMembers.length > 0 && (
                      <Card className="gap-2 rounded-2xl border-slate-200 bg-white p-3.5 shadow-none">
                        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#056037]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>
                            Higher Committee / DWC Members (
                            {committee.districtWorkingMembers.length})
                          </span>
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {committee.districtWorkingMembers.map((dw, idx) => (
                            <div
                              key={`${dw.name}-${idx}`}
                              className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                            >
                              <p className="font-bold text-[#111827]">{dw.name}</p>
                              <p className="text-[11px] text-slate-600">
                                {dw.position} · {dw.panchayath}
                                {dw.unitName ? ` · ${dw.unitName}` : ""}
                              </p>
                              {dw.phone && (
                                <p className="font-mono text-[10.5px] text-slate-500">
                                  {dw.phone}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </Card>
                    )}

                  {!committee && constPublicMembers.length > 0 && (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {constPublicMembers.map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs"
                        >
                          <img
                            src={m.photoSrc}
                            alt={m.name}
                            className="h-10 w-10 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-bold text-[#111827]">
                              {m.name}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">
                              {m.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {tab === "wards" && (
            <div className="space-y-2">
              {constWards.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                  No units or wards listed under this constituency yet.
                </div>
              ) : (
                constWards.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#111827]">
                        {w.wardName}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {w.wardNumber ? `Ward ${w.wardNumber} · ` : ""}
                        {w.panchayathName}
                      </p>
                    </div>
                    <Badge
                      className={
                        w.formed
                          ? "bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
                          : "bg-slate-200 text-[10px] font-semibold text-slate-700 hover:bg-slate-200"
                      }
                    >
                      {w.formed ? "Formed" : "Pending"}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "conferences" && (
            <div className="space-y-2.5">
              {constConfs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                  No unit conferences reported for this constituency yet.
                </div>
              ) : (
                constConfs.map((uc) => {
                  const approved = isUnitConferenceApproved(uc);
                  const rejected = uc.reviewStatus === "rejected";
                  return (
                    <button
                      key={uc.id}
                      type="button"
                      onClick={() => onSelectConference(uc)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-xs transition hover:border-[#056037] hover:bg-emerald-50/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#111827]">
                          {uc.unitName}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {uc.panchayath} · {uc.date} · Pres: {uc.president}
                        </p>
                      </div>
                      <Badge
                        className={
                          approved
                            ? "bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
                            : rejected
                              ? "bg-rose-100 text-[10px] font-bold text-rose-700 hover:bg-rose-100"
                              : "bg-amber-100 text-[10px] font-bold text-amber-800 hover:bg-amber-100"
                        }
                      >
                        {approved
                          ? "Approved"
                          : rejected
                            ? "Rejected"
                            : "Pending Review"}
                      </Badge>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
