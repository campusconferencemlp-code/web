"use client";

import * as React from "react";
import {
  Activity,
  Building2,
  Calendar,
  CalendarCheck,
  Check,
  Compass,
  Download,
  Eye,
  EyeOff,
  FileText,
  Flag,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type {
  CircularItem,
  UnitConferenceItem,
  UnitTemplateSettings,
  UpcomingScheduleItem,
} from "@/data/msf-data";
import type { ConstituencyRecord, PanchayathRecord } from "@/lib/cms-db";
import type {
  GeneratedCredentialRow,
  PublicOrgAccount,
  UnitWardRecord,
} from "@/lib/org-portal-db";
import {
  CredentialsTableCard,
  OrgCommitteeForm,
  OrgCommitteeViewer,
  type CommitteeFormSubmitPayload,
} from "@/components/org-committee-form";
import {
  OrgKpiCard,
  OrgPortalBanner,
} from "@/components/org-portal-chrome";
import { downloadCsvFile, slugifyFilename } from "@/lib/csv-export";
import { ReportUnitConferenceDialog } from "@/components/report-unit-conference-dialog";
import { UnitConferenceDetailDialog } from "@/components/unit-conference-detail-dialog";
import { OrgCircularsSection } from "@/components/org-circulars-section";
import { PortalLoginShell } from "@/components/portal-login-shell";
import { OrgScheduleUnitSection } from "@/components/org-schedule-unit-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ConstituencySnapshot {
  account: PublicOrgAccount;
  constituency: ConstituencyRecord | null;
  panchayaths: PanchayathRecord[];
  unitsWards: UnitWardRecord[];
  localBodyAccounts: PublicOrgAccount[];
  unitConferences: UnitConferenceItem[];
  pendingConferences?: UnitConferenceItem[];
  unitTemplates?: UnitTemplateSettings;
  circulars: CircularItem[];
  scheduledUnits: UpcomingScheduleItem[];
}

interface LocalBodyDraftRow {
  name: string;
  kind: "Grama Panchayath" | "Municipality";
  targetUnits: number | "";
}

export function ConstituencyPortalClient() {
  const [checked, setChecked] = React.useState(false);
  const [wrongRole, setWrongRole] = React.useState<string | null>(null);
  const [snapshot, setSnapshot] = React.useState<ConstituencySnapshot | null>(
    null,
  );

  // Login form
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginError, setLoginError] = React.useState("");
  const [loggingIn, setLoggingIn] = React.useState(false);

  // Onboarding / portal states
  const [setupStep, setSetupStep] = React.useState<1 | 2>(1);
  const [localBodiesDraft, setLocalBodiesDraft] = React.useState<
    LocalBodyDraftRow[]
  >([{ name: "", kind: "Grama Panchayath", targetUnits: 10 }]);
  const [saving, setSaving] = React.useState(false);
  const [banner, setBanner] = React.useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);
  const [generatedCreds, setGeneratedCreds] = React.useState<
    GeneratedCredentialRow[]
  >([]);
  const [activeTab, setActiveTab] = React.useState<
    "reports" | "units" | "logins" | "localbodies" | "committee" | "circulars"
  >("reports");
  const [unitPanFilter, setUnitPanFilter] = React.useState("all");
  const [unitStatusFilter, setUnitStatusFilter] = React.useState<
    "all" | "formed" | "pending"
  >("all");
  const [unitSearch, setUnitSearch] = React.useState("");
  const [regOpen, setRegOpen] = React.useState(false);
  const [regPrefill, setRegPrefill] = React.useState<{
    unitName?: string;
    wardNo?: string;
    constituency?: string;
    panchayath?: string;
  } | null>(null);
  const [editingLocalBodies, setEditingLocalBodies] = React.useState(false);
  const [editingCommittee, setEditingCommittee] = React.useState(false);
  const [selectedConference, setSelectedConference] =
    React.useState<UnitConferenceItem | null>(null);

  const notify = (kind: "ok" | "err", text: string) => {
    setBanner({ kind, text });
    window.setTimeout(() => setBanner(null), 5000);
  };

  const loadSnapshot = React.useCallback(async () => {
    setWrongRole(null);
    const res = await fetch("/api/org-portal?role=constituency", {
      credentials: "include",
      cache: "no-store",
    });
    if (res.status === 401) {
      setSnapshot(null);
      return;
    }
    if (res.status === 403) {
      const data = await res.json();
      setWrongRole(data.error || "Signed in under another portal role.");
      setSnapshot(null);
      return;
    }
    if (!res.ok) return;
    const data = (await res.json()) as ConstituencySnapshot;
    setSnapshot(data);
    if (data.account.committee && !data.account.setupCompleted) {
      setSetupStep(2);
    }
    if (data.panchayaths.length > 0) {
      setLocalBodiesDraft(
        data.panchayaths.map((p) => ({
          name: p.name,
          kind: p.kind,
          targetUnits: p.targetUnits,
        })),
      );
    }
  }, []);

  React.useEffect(() => {
    void loadSnapshot().finally(() => setChecked(true));
  }, [loadSnapshot]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/org-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim().toLowerCase(),
          password,
          expectedRole: "constituency",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials.");
        return;
      }
      setPassword("");
      await loadSnapshot();
    } catch {
      setLoginError("Could not reach portal authentication service.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/org-auth?role=constituency", {
      method: "DELETE",
      credentials: "include",
    });
    setSnapshot(null);
    setWrongRole(null);
    setGeneratedCreds([]);
  };

  const postPortal = async (
    action: string,
    data: Record<string, unknown>,
    successMsg?: string,
  ) => {
    setSaving(true);
    try {
      const res = await fetch("/api/org-portal", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "constituency", action, data }),
      });
      const payload = await res.json();
      if (!res.ok) {
        notify("err", payload.error || "Action failed.");
        return null;
      }
      if (payload.snapshot) {
        setSnapshot(payload.snapshot as ConstituencySnapshot);
      }
      if (Array.isArray(payload.generatedCredentials)) {
        setGeneratedCreds(payload.generatedCredentials);
      }
      if (successMsg) notify("ok", successMsg);
      return payload;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCommittee = async (payload: CommitteeFormSubmitPayload) => {
    const res = await postPortal(
      "saveCommittee",
      payload as unknown as Record<string, unknown>,
      "Constituency committee saved and synced to the public Committee page.",
    );
    if (res) {
      const nextPanchayaths = res.snapshot?.panchayaths ?? [];
      if (nextPanchayaths.length > 0) {
        setLocalBodiesDraft(
          nextPanchayaths.map((p: PanchayathRecord) => ({
            name: p.name,
            kind: p.kind,
            targetUnits: p.targetUnits,
          })),
        );
      }
      if (!res.snapshot?.account?.setupCompleted) {
        setSetupStep(2);
      } else {
        setEditingCommittee(false);
      }
    }
  };

  const handleSaveLocalBodies = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = localBodiesDraft
      .filter((b) => b.name.trim().length > 0)
      .map((b) => ({
        ...b,
        targetUnits: Math.max(1, Number(b.targetUnits) || 1),
      }));
    if (cleaned.length === 0) {
      notify("err", "Add at least one Panchayath or Municipality.");
      return;
    }
    const res = await postPortal(
      "saveLocalBodies",
      { bodies: cleaned },
      `Saved ${cleaned.length} local bodies under ${snapshot?.account.constituencyName || "constituency"}.`,
    );
    if (res) {
      setEditingLocalBodies(false);
    }
  };

  const handleDeleteLocalBody = async (p: PanchayathRecord) => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(
        `Delete "${p.name}" (${p.kind})? This will also remove its local body login account and listed wards/units.`,
      )
    ) {
      return;
    }
    await postPortal(
      "deleteLocalBody",
      { panchayathId: p.id },
      `Deleted ${p.name}.`,
    );
  };

  const handleGenerateBulkLocalBodyLogins = async () => {
    const payload = await postPortal(
      "generateBulkLocalBodyAccounts",
      {},
      undefined,
    );
    if (payload) {
      const creds = payload.generatedCredentials as GeneratedCredentialRow[];
      if (creds?.length > 0) {
        notify(
          "ok",
          `Generated ${creds.length} local body login account${creds.length === 1 ? "" : "s"}. Save or download CSV below.`,
        );
      } else {
        notify(
          "ok",
          "All local bodies in your constituency already have logins. Use Reset Password on any row to issue new credentials.",
        );
      }
    }
  };

  if (!checked) {
    return (
      <div className="min-h-screen bg-[#f8fafc]">
        <div className="mx-auto max-w-md px-5 py-24 text-center text-sm text-slate-500">
          Verifying constituency session...
        </div>
      </div>
    );
  }

  // Sign-In Screen
  if (!snapshot) {
    return (
      <PortalLoginShell
        portalKey="constituency"
        badge="Constituency Portal"
        title="Constituency Sign In"
        subtitle="Sign in with the Constituency username and password generated by the msf Malappuram District Admin."
      >
        <div className="mb-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#056037]">
            Assembly Constituency
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold text-[#111827]">
            Sign in to your portal
          </h2>
        </div>

        {wrongRole && (
          <div className="mb-4 space-y-2 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <p>{wrongRole}</p>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={handleLogout}
              className="rounded-full bg-white"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign Out Current Session</span>
            </Button>
          </div>
        )}

        {loginError && (
          <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
            {loginError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Constituency Username
            </Label>
            <Input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. malappuram"
              className="h-auto rounded-xl border-slate-300 px-3.5 py-2.5 font-mono text-sm"
            />
          </div>

          <div>
            <Label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Password
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter portal password"
                className="h-auto rounded-xl border-slate-300 px-3.5 py-2.5 pr-10 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            loading={loggingIn}
            disabled={loggingIn}
            className="h-auto w-full rounded-full bg-[#056037] py-3 text-sm font-bold text-white hover:bg-[#044d2c]"
          >
            {loggingIn ? "Signing In..." : "Sign In to Constituency Portal"}
          </Button>
        </form>
      </PortalLoginShell>
    );
  }

  const {
    account,
    constituency,
    panchayaths,
    unitsWards,
    localBodyAccounts,
    unitConferences,
  } = snapshot;

  const totalFormed = panchayaths.reduce((acc, p) => acc + p.formedUnits, 0);
  const totalTarget =
    panchayaths.reduce((acc, p) => acc + p.targetUnits, 0) ||
    constituency?.targetUnits ||
    10;
  const formedWardsCount = unitsWards.filter((w) => w.formed).length;
  const pct =
    totalTarget > 0 ? Math.min(100, Math.round((totalFormed / totalTarget) * 100)) : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#111827]">
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-10">
        {/* Top Emerald Portal Hero Banner */}
        <OrgPortalBanner
          portalLabel="Constituency Portal"
          title={`${account.constituencyName} Constituency`}
          username={account.username}
          setupCompleted={account.setupCompleted}
          onLogout={handleLogout}
        />

        {banner && (
          <div
            className={`rounded-2xl border px-4 py-3 text-xs font-semibold ${
              banner.kind === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {banner.text}
          </div>
        )}

        {/* ONBOARDING GATE */}
        {!account.setupCompleted ? (
          <Card className="gap-6 rounded-3xl border-slate-200 bg-white p-6 shadow-none sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={setupStep === 1 ? "default" : "outline"}
                  onClick={() => setSetupStep(1)}
                  className={
                    setupStep === 1
                      ? "rounded-full bg-[#056037] text-white"
                      : "rounded-full"
                  }
                >
                  Step 1 · Constituency Committee
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={setupStep === 2 ? "default" : "outline"}
                  disabled={!account.committee}
                  onClick={() => setSetupStep(2)}
                  className={
                    setupStep === 2
                      ? "rounded-full bg-[#056037] text-white"
                      : "rounded-full"
                  }
                >
                  Step 2 · Panchayaths &amp; Municipalities
                </Button>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                Complete both steps to unlock reports &amp; local body logins
              </span>
            </div>

            {setupStep === 1 ? (
              <OrgCommitteeForm
                scopeTitle={`${account.constituencyName} Constituency Committee`}
                subtitle="Upload photos and details with Unit Name for President, General Secretary, Treasurer, Vice Presidents, Joint Secretaries, and District Working Committee / Higher Committee members."
                initialCommittee={account.committee}
                panchayathOptions={panchayaths.map((p) => p.name)}
                unitSuggestions={Array.from(
                  new Set(unitsWards.map((w) => w.wardName)),
                )}
                showUnitField
                showDistrictWorkingMembers
                submitLabel="Save Committee & Continue to Step 2"
                saving={saving}
                onSubmit={handleSaveCommittee}
              />
            ) : (
              <form onSubmit={handleSaveLocalBodies} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold">
                      List Panchayaths &amp; Municipalities in{" "}
                      {account.constituencyName}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Add every Grama Panchayath and Municipality under this Assembly Constituency. Once saved, setup is complete.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setLocalBodiesDraft((prev) => [
                        ...prev,
                        { name: "", kind: "Grama Panchayath", targetUnits: 10 },
                      ])
                    }
                    className="rounded-full"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Local Body</span>
                  </Button>
                </div>

                <div className="space-y-2.5">
                  {localBodiesDraft.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-2.5 sm:gap-2.5 sm:p-3"
                    >
                      <div className="col-span-12 sm:col-span-5">
                        <Input
                          type="text"
                          required
                          value={row.name}
                          onChange={(e) =>
                            setLocalBodiesDraft((prev) =>
                              prev.map((r, rIdx) =>
                                rIdx === idx
                                  ? { ...r, name: e.target.value }
                                  : r,
                              ),
                            )
                          }
                          placeholder="Panchayath / Municipality Name"
                          className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="col-span-7 sm:col-span-4">
                        <select
                          value={row.kind}
                          onChange={(e) =>
                            setLocalBodiesDraft((prev) =>
                              prev.map((r, rIdx) =>
                                rIdx === idx
                                  ? {
                                      ...r,
                                      kind: e.target.value as
                                        | "Grama Panchayath"
                                        | "Municipality",
                                    }
                                  : r,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs sm:px-3 sm:text-sm"
                        >
                          <option value="Grama Panchayath">
                            Grama Panchayath
                          </option>
                          <option value="Municipality">Municipality</option>
                        </select>
                      </div>
                      <div className="col-span-3 sm:col-span-2">
                        <Input
                          type="text"
                          inputMode="numeric"
                          required
                          value={row.targetUnits}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/[^0-9]/g, "");
                            setLocalBodiesDraft((prev) =>
                              prev.map((r, rIdx) =>
                                rIdx === idx
                                  ? {
                                      ...r,
                                      targetUnits:
                                        raw === "" ? "" : Number(raw),
                                    }
                                  : r,
                              ),
                            );
                          }}
                          placeholder="Units"
                          className="h-auto rounded-xl border-slate-300 bg-white px-2.5 py-2 text-xs sm:px-3 sm:text-sm"
                          title="Target Units"
                        />
                      </div>
                      <div className="col-span-2 flex justify-end sm:col-span-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          disabled={localBodiesDraft.length <= 1}
                          onClick={() =>
                            setLocalBodiesDraft((prev) =>
                              prev.filter((_, rIdx) => rIdx !== idx),
                            )
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSetupStep(1)}
                    className="w-full rounded-full sm:w-auto"
                  >
                    Back to Committee
                  </Button>
                  <Button
                    type="submit"
                    loading={saving}
                    disabled={saving}
                    className="h-auto w-full rounded-full bg-[#056037] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#044d2c] sm:w-auto"
                  >
                    {saving
                      ? "Completing Setup..."
                      : "Complete Setup & Open Dashboard"}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        ) : (
          /* CONSTITUENCY DASHBOARD */
          <div className="space-y-6">
            {/* Scoped 2x2 Pastel-Icon KPI Summary Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <OrgKpiCard
                tone="emerald"
                icon={<Users className="h-4 w-4 sm:h-5 sm:w-5" />}
                label="Units Chartered"
                value={totalFormed}
                denominator={totalTarget}
                progress={pct}
              />

              <OrgKpiCard
                tone="indigo"
                icon={<Layers className="h-4 w-4 sm:h-5 sm:w-5" />}
                label="Local Bodies"
                value={panchayaths.length}
                helper={`${panchayaths.filter((p) => p.kind === "Municipality").length} Municipal · ${panchayaths.filter((p) => p.kind === "Grama Panchayath").length} Panchayath`}
              />

              <OrgKpiCard
                tone="sky"
                icon={<Flag className="h-4 w-4 sm:h-5 sm:w-5" />}
                label="Wards Listed"
                value={unitsWards.length}
                helper={`${formedWardsCount} formed`}
              />

              <OrgKpiCard
                tone="amber"
                icon={<Calendar className="h-4 w-4 sm:h-5 sm:w-5" />}
                label="Conferences"
                value={unitConferences.length}
                helper={account.constituencyName}
              />
            </div>

            <Tabs
              value={activeTab}
              onValueChange={(v) =>
                setActiveTab(
                  v as
                    | "reports"
                    | "units"
                    | "logins"
                    | "localbodies"
                    | "committee"
                    | "circulars",
                )
              }
              className="space-y-4 sm:space-y-6"
            >
              {/* Mobile 2-Tier Segmented + Underlined Tabs with Reports, Units & Logins in top row */}
              <div className="space-y-2.5 sm:hidden">
                <div className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab("reports")}
                    className={`flex items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-bold transition ${
                      activeTab === "reports"
                        ? "bg-[#056037] text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Activity className="h-3.5 w-3.5" />
                    <span>Reports</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("units")}
                    className={`flex items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-bold transition ${
                      activeTab === "units"
                        ? "bg-[#056037] text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>Units ({unitsWards.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("logins")}
                    className={`flex items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-bold transition ${
                      activeTab === "logins"
                        ? "bg-[#056037] text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>Logins ({panchayaths.length})</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 border-b border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveTab("localbodies")}
                    className={`flex items-center justify-center gap-1 border-b-2 py-2 text-[11px] font-bold transition ${
                      activeTab === "localbodies"
                        ? "border-[#056037] text-[#111827]"
                        : "border-transparent text-slate-500"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 text-[#056037]" />
                    <span>Local Bodies</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("committee")}
                    className={`flex items-center justify-center gap-1 border-b-2 py-2 text-[11px] font-bold transition ${
                      activeTab === "committee"
                        ? "border-[#056037] text-[#111827]"
                        : "border-transparent text-slate-500"
                    }`}
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Committee</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("circulars")}
                    className={`flex items-center justify-center gap-1 border-b-2 py-2 text-[11px] font-bold transition ${
                      activeTab === "circulars"
                        ? "border-[#056037] text-[#111827]"
                        : "border-transparent text-slate-500"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5 text-[#056037]" />
                    <span>Circulars ({snapshot.circulars?.length ?? 0})</span>
                  </button>
                </div>
              </div>

              {/* Desktop Tab Bar: Reports, Units, Logins in the same row */}
              <TabsList className="hidden h-auto flex-wrap justify-start gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 sm:inline-flex">
                <TabsTrigger
                  value="reports"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <Activity className="mr-1.5 h-3.5 w-3.5" />
                  Reports
                </TabsTrigger>
                <TabsTrigger
                  value="units"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <Flag className="mr-1.5 h-3.5 w-3.5" />
                  Units ({unitsWards.length})
                </TabsTrigger>
                <TabsTrigger
                  value="logins"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <KeyRound className="mr-1.5 h-3.5 w-3.5" />
                  Local Body Logins ({panchayaths.length})
                </TabsTrigger>
                <TabsTrigger
                  value="localbodies"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <Building2 className="mr-1.5 h-3.5 w-3.5" />
                  Manage Local Bodies
                </TabsTrigger>
                <TabsTrigger
                  value="committee"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <Users className="mr-1.5 h-3.5 w-3.5" />
                  Edit Committee
                </TabsTrigger>
                <TabsTrigger
                  value="circulars"
                  className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#056037] data-[state=active]:text-white"
                >
                  <FileText className="mr-1.5 h-3.5 w-3.5" />
                  Circulars ({snapshot.circulars?.length ?? 0})
                </TabsTrigger>
              </TabsList>

              {/* TAB 1: Scoped Constituency & Local Body Reports */}
              <TabsContent value="reports" className="space-y-6">
                <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold sm:text-xl">
                        Local Body Performance in {account.constituencyName}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Scoped exclusively to Panchayaths &amp; Municipalities in your constituency.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      disabled={panchayaths.length === 0}
                      onClick={() =>
                        downloadCsvFile(
                          `${slugifyFilename(account.constituencyName)}-local-bodies-report.csv`,
                          [
                            "Constituency",
                            "Local Body",
                            "Type",
                            "Wards Listed",
                            "Units Formed",
                            "Target Units",
                            "Completion %",
                            "Approved Conferences",
                            "Portal Setup",
                          ],
                          panchayaths.map((p) => {
                            const wards = unitsWards.filter(
                              (w) => w.panchayathId === p.id,
                            );
                            const confs = unitConferences.filter(
                              (uc) =>
                                (uc.panchayath || "").toLowerCase() ===
                                p.name.toLowerCase(),
                            );
                            const lbAcc = localBodyAccounts.find(
                              (a) => a.panchayathId === p.id,
                            );
                            const rowPct =
                              p.targetUnits > 0
                                ? Math.round((p.formedUnits / p.targetUnits) * 100)
                                : 0;
                            return [
                              account.constituencyName,
                              p.name,
                              p.kind,
                              wards.length,
                              p.formedUnits,
                              p.targetUnits,
                              rowPct,
                              confs.length,
                              lbAcc?.setupCompleted
                                ? "Active"
                                : lbAcc
                                  ? "Onboarding"
                                  : "No Login",
                            ];
                          }),
                        )
                      }
                      className="rounded-full bg-white text-xs font-bold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Report CSV</span>
                    </Button>
                  </div>

                  {/* Minimal Mobile List with Left Circular Icons */}
                  <div className="space-y-2.5 sm:hidden">
                    {panchayaths.map((p) => {
                      const wards = unitsWards.filter(
                        (w) => w.panchayathId === p.id,
                      );
                      const confs = unitConferences.filter(
                        (uc) =>
                          (uc.panchayath || "").toLowerCase() ===
                          p.name.toLowerCase(),
                      );
                      const lbAcc = localBodyAccounts.find(
                        (a) => a.panchayathId === p.id,
                      );
                      const rowPct =
                        p.targetUnits > 0
                          ? Math.min(
                              100,
                              Math.round((p.formedUnits / p.targetUnits) * 100),
                            )
                          : 0;
                      return (
                        <div
                          key={p.id}
                          className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#056037]">
                            {p.kind === "Municipality" ? (
                              <Landmark className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Compass className="h-4 w-4" aria-hidden="true" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-bold text-[#111827]">
                                  {p.name}
                                </p>
                                <p className="font-mono text-[10px] text-slate-500">
                                  {p.kind} · {wards.length} wards · {confs.length} meets
                                </p>
                              </div>
                              {lbAcc?.setupCompleted ? (
                                <Badge className="shrink-0 bg-emerald-100 px-2 py-0.5 text-[9.5px] font-bold text-emerald-800 hover:bg-emerald-100">
                                  Active
                                </Badge>
                              ) : lbAcc ? (
                                <Badge className="shrink-0 bg-amber-100 px-2 py-0.5 text-[9.5px] font-bold text-amber-800 hover:bg-amber-100">
                                  Onboarding
                                </Badge>
                              ) : (
                                <Badge
                                  variant="secondary"
                                  className="shrink-0 px-2 py-0.5 text-[9.5px] font-medium text-slate-500"
                                >
                                  No login
                                </Badge>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <Progress
                                value={rowPct}
                                className="h-1.5 flex-1 bg-slate-200/80 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                              />
                              <span className="font-mono text-[11px] font-bold tabular-nums text-[#111827]">
                                {p.formedUnits}/{p.targetUnits}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden overflow-x-auto sm:block">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 font-mono text-[10px] uppercase text-slate-500">
                        <tr>
                          <th className="py-2.5 pr-4">Local Body</th>
                          <th className="py-2.5 pr-4">Type</th>
                          <th className="py-2.5 pr-4">Wards Listed</th>
                          <th className="py-2.5 pr-4">Units Formed</th>
                          <th className="py-2.5 pr-4">Conferences</th>
                          <th className="py-2.5">Portal Setup</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {panchayaths.map((p) => {
                          const wards = unitsWards.filter(
                            (w) => w.panchayathId === p.id,
                          );
                          const confs = unitConferences.filter(
                            (uc) =>
                              (uc.panchayath || "").toLowerCase() ===
                              p.name.toLowerCase(),
                          );
                          const lbAcc = localBodyAccounts.find(
                            (a) => a.panchayathId === p.id,
                          );
                          const rowPct =
                            p.targetUnits > 0
                              ? Math.min(
                                  100,
                                  Math.round(
                                    (p.formedUnits / p.targetUnits) * 100,
                                  ),
                                )
                              : 0;
                          return (
                            <tr key={p.id}>
                              <td className="py-3 pr-4 font-bold text-[#111827]">
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-3.5 w-3.5 text-[#056037]" />
                                  {p.name}
                                </span>
                              </td>
                              <td className="py-3 pr-4 font-mono text-[11px] text-slate-600">
                                {p.kind}
                              </td>
                              <td className="py-3 pr-4 font-semibold">
                                {wards.length}
                              </td>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-2">
                                  <Progress
                                    value={rowPct}
                                    className="h-1.5 w-24 bg-slate-100"
                                  />
                                  <span className="font-mono text-[11px]">
                                    {p.formedUnits}/{p.targetUnits}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 pr-4 font-semibold text-[#1453d4]">
                                {confs.length}
                              </td>
                              <td className="py-3">
                                {lbAcc ? (
                                  lbAcc.setupCompleted ? (
                                    <Badge className="bg-emerald-50 text-[10px] font-bold text-emerald-700 hover:bg-emerald-50">
                                      Active
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-amber-50 text-[10px] font-bold text-amber-800 hover:bg-amber-50">
                                      Onboarding
                                    </Badge>
                                  )
                                ) : (
                                  <span className="text-[11px] text-slate-400">
                                    No login yet
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>

                {/* Schedule an Unit Conference (Published to Home Upcoming Events) */}
                <OrgScheduleUnitSection
                  role="constituency"
                  unitTemplates={snapshot.unitTemplates}
                  scopeTitle={`${account.constituencyName} Constituency`}
                  panchayathOptions={panchayaths.map((p) => p.name)}
                  scheduledUnits={snapshot.scheduledUnits ?? []}
                  saving={saving}
                  onScheduleUnit={async (payload) => {
                    const res = await postPortal(
                      "scheduleUnit",
                      payload as unknown as Record<string, unknown>,
                      `Scheduled "${payload.unitName}" on Upcoming Events.`,
                    );
                    return Boolean(res);
                  }}
                  onDeleteScheduledUnit={async (id, title) => {
                    await postPortal(
                      "deleteScheduledUnit",
                      { id },
                      `Removed scheduled unit "${title}".`,
                    );
                  }}
                />

                {/* Scoped Unit Conferences */}
                <Card className="gap-4 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="h-5 w-5 text-[#056037]" />
                    <h2 className="font-display text-xl font-bold">
                      Unit Conferences in {account.constituencyName}
                    </h2>
                  </div>

                  {unitConferences.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                      No unit conferences submitted in {account.constituencyName} yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {unitConferences.map((uc) => (
                        <Card
                          key={uc.id}
                          onClick={() => setSelectedConference(uc)}
                          className="cursor-pointer gap-3 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none transition hover:border-[#056037]/50 hover:bg-emerald-50/20"
                        >
                          <img
                            src={uc.audiencePhotoSrc || uc.photoSrc}
                            alt={uc.unitName}
                            className="aspect-[16/10] w-full rounded-xl object-cover"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <Badge className="bg-[#056037] text-[10px] text-white">
                                {uc.panchayath || account.constituencyName}
                              </Badge>
                              {uc.wardNo && (
                                <span className="font-mono text-[10px] text-slate-500">
                                  Ward {uc.wardNo}
                                </span>
                              )}
                            </div>
                            <h3 className="font-display text-base font-bold text-[#111827]">
                              {uc.unitName}
                            </h3>
                            <p className="text-xs text-slate-600">
                              Pres: {uc.president} · Sec: {uc.secretary}
                            </p>
                            <p className="font-mono text-[11px] text-slate-500">
                              {uc.delegates} delegates · {uc.date}
                            </p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* SEPARATE TAB: ALL UNITS & UNIT CONFERENCES IN CONSTITUENCY */}
              <TabsContent value="units" className="space-y-6">
                {(() => {
                  const pendingConfs = snapshot.pendingConferences ?? [];
                  const filteredWards = unitsWards.filter((w) => {
                    if (
                      unitPanFilter !== "all" &&
                      w.panchayathName.toLowerCase() !==
                        unitPanFilter.toLowerCase()
                    ) {
                      return false;
                    }
                    if (unitStatusFilter === "formed" && !w.formed) {
                      return false;
                    }
                    if (unitStatusFilter === "pending" && w.formed) {
                      return false;
                    }
                    const q = unitSearch.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      w.wardName.toLowerCase().includes(q) ||
                      w.wardNumber.toLowerCase().includes(q) ||
                      w.panchayathName.toLowerCase().includes(q)
                    );
                  });

                  const isWardPending = (w: UnitWardRecord) =>
                    pendingConfs.some(
                      (pc) =>
                        (pc.panchayath || "").toLowerCase() ===
                          w.panchayathName.toLowerCase() &&
                        (pc.unitName.trim().toLowerCase() ===
                          w.wardName.trim().toLowerCase() ||
                          (Boolean(pc.wardNo?.trim()) &&
                            pc.wardNo!.trim().toLowerCase() ===
                              w.wardNumber.trim().toLowerCase())),
                    );

                  const findApprovedConf = (w: UnitWardRecord) =>
                    unitConferences.find(
                      (uc) =>
                        (uc.panchayath || "").toLowerCase() ===
                          w.panchayathName.toLowerCase() &&
                        (uc.unitName.trim().toLowerCase() ===
                          w.wardName.trim().toLowerCase() ||
                          (Boolean(uc.wardNo?.trim()) &&
                            uc.wardNo!.trim().toLowerCase() ===
                              w.wardNumber.trim().toLowerCase())),
                    );

                  const activeFilterCount =
                    (unitSearch.trim() ? 1 : 0) +
                    (unitPanFilter !== "all" ? 1 : 0) +
                    (unitStatusFilter !== "all" ? 1 : 0);

                  return (
                    <>
                      <Card className="gap-5 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                          <div>
                            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold sm:text-xl">
                              <Flag className="h-5 w-5 text-[#056037]" />
                              <span>
                                Units &amp; Wards in {account.constituencyName} (
                                {filteredWards.length})
                              </span>
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                              View every unit across Panchayaths &amp; Municipalities, submit Unit Registrations for Admin review, and inspect approved committees.
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => {
                                setRegPrefill({
                                  constituency: account.constituencyName,
                                  panchayath:
                                    unitPanFilter !== "all"
                                      ? unitPanFilter
                                      : panchayaths[0]?.name || "",
                                });
                                setRegOpen(true);
                              }}
                              className="h-auto flex-1 rounded-full bg-[#056037] px-4 py-2 text-xs font-bold text-white hover:bg-[#044d2c] sm:flex-none"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Unit Registration</span>
                            </Button>

                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              disabled={filteredWards.length === 0}
                              onClick={() =>
                                downloadCsvFile(
                                  `${slugifyFilename(account.constituencyName)}-units-wards-report.csv`,
                                  [
                                    "Ward No",
                                    "Unit / Ward Name",
                                    "Local Body",
                                    "Constituency",
                                    "Status",
                                    "Affiliation Code",
                                    "President",
                                    "General Secretary",
                                  ],
                                  filteredWards.map((w) => {
                                    const pendingReview =
                                      !w.formed && isWardPending(w);
                                    const conf = findApprovedConf(w);
                                    return [
                                      w.wardNumber,
                                      w.wardName,
                                      w.panchayathName,
                                      w.constituencyName,
                                      w.formed
                                        ? "Unit Formed"
                                        : pendingReview
                                          ? "Pending Admin Review"
                                          : "Pending",
                                      conf?.affiliationCode || "",
                                      conf?.president || "",
                                      conf?.secretary || "",
                                    ];
                                  }),
                                )
                              }
                              className="h-auto shrink-0 rounded-full border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span className="hidden sm:inline">CSV</span>
                            </Button>

                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant={
                                    activeFilterCount > 0 ? "default" : "outline"
                                  }
                                  className={`h-auto shrink-0 rounded-full px-4 py-2 text-xs font-bold ${
                                    activeFilterCount > 0
                                      ? "bg-[#111827] text-white hover:bg-slate-800"
                                      : "border-slate-300 bg-white text-[#111827] hover:bg-slate-50"
                                  }`}
                                >
                                  <SlidersHorizontal
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Filter</span>
                                  {activeFilterCount > 0 && (
                                    <Badge className="ml-0.5 bg-[#f5cf00] px-1.5 py-0 font-mono text-[10px] font-extrabold text-[#111827] hover:bg-[#f5cf00]">
                                      {activeFilterCount}
                                    </Badge>
                                  )}
                                </Button>
                              </PopoverTrigger>

                              <PopoverContent
                                align="end"
                                className="w-[min(90vw,21rem)] space-y-3.5 rounded-2xl border-slate-200 bg-white p-4 text-[#111827] shadow-xl"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-display text-sm font-extrabold">
                                    Filter Units
                                  </span>
                                  {activeFilterCount > 0 && (
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="xs"
                                      onClick={() => {
                                        setUnitSearch("");
                                        setUnitPanFilter("all");
                                        setUnitStatusFilter("all");
                                      }}
                                      className="h-auto gap-1 px-2 py-1 text-[11px] font-semibold text-slate-500 hover:text-[#111827]"
                                    >
                                      <X className="h-3 w-3" aria-hidden="true" />
                                      <span>Reset</span>
                                    </Button>
                                  )}
                                </div>

                                <div className="space-y-1.5">
                                  <Label className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Search Unit / Ward
                                  </Label>
                                  <Input
                                    type="search"
                                    value={unitSearch}
                                    onChange={(e) =>
                                      setUnitSearch(e.target.value)
                                    }
                                    placeholder="Unit name, ward no., local body..."
                                    className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                                  />
                                </div>

                                <div className="space-y-1.5">
                                  <Label className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Local Body
                                  </Label>
                                  <select
                                    value={unitPanFilter}
                                    onChange={(e) =>
                                      setUnitPanFilter(e.target.value)
                                    }
                                    aria-label="Filter units by local body"
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                                  >
                                    <option value="all">
                                      All Local Bodies ({panchayaths.length})
                                    </option>
                                    {panchayaths.map((p) => (
                                      <option key={p.id} value={p.name}>
                                        {p.name} ({p.formedUnits}/{p.targetUnits})
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="space-y-1.5">
                                  <Label className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Formation Status
                                  </Label>
                                  <div className="grid grid-cols-3 gap-1.5">
                                    {(
                                      [
                                        { id: "all", label: "All" },
                                        { id: "formed", label: "Formed" },
                                        { id: "pending", label: "Pending" },
                                      ] as const
                                    ).map((opt) => (
                                      <Button
                                        key={opt.id}
                                        type="button"
                                        size="xs"
                                        variant={
                                          unitStatusFilter === opt.id
                                            ? "default"
                                            : "outline"
                                        }
                                        onClick={() =>
                                          setUnitStatusFilter(opt.id)
                                        }
                                        className={`rounded-xl py-1.5 text-[11px] font-bold ${
                                          unitStatusFilter === opt.id
                                            ? "bg-[#056037] text-white hover:bg-[#044d2c]"
                                            : "border-slate-200 bg-white text-slate-700"
                                        }`}
                                      >
                                        {opt.label}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              </PopoverContent>
                            </Popover>
                          </div>
                        </div>

                        {filteredWards.length === 0 ? (
                          <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500">
                            {unitsWards.length === 0
                              ? "No units or wards listed in this constituency yet."
                              : "No units match your search or filters."}
                          </div>
                        ) : (
                          <>
                            {/* Minimal Mobile Unit Cards */}
                            <div className="space-y-2.5 sm:hidden">
                              {filteredWards.map((w) => {
                                const pendingReview =
                                  !w.formed && isWardPending(w);
                                const conf = findApprovedConf(w);
                                return (
                                  <div
                                    key={w.id}
                                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs"
                                  >
                                    <div className="flex min-w-0 items-center gap-3">
                                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#056037]">
                                        <Compass
                                          className="h-4 w-4"
                                          aria-hidden="true"
                                        />
                                      </div>
                                      <div className="min-w-0">
                                        <p className="truncate font-bold text-[#111827]">
                                          {w.wardName}
                                        </p>
                                        <p className="truncate font-mono text-[10.5px] text-slate-500">
                                          Ward {w.wardNumber} · {w.panchayathName}
                                        </p>
                                      </div>
                                    </div>
                                    {w.formed ? (
                                      conf ? (
                                        <Button
                                          type="button"
                                          size="xs"
                                          variant="outline"
                                          onClick={() =>
                                            setSelectedConference(conf)
                                          }
                                          className="shrink-0 rounded-full border-emerald-200 bg-emerald-50 text-[#056037]"
                                        >
                                          <Check className="h-3 w-3" />
                                          <span>Formed</span>
                                        </Button>
                                      ) : (
                                        <Badge className="shrink-0 bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                                          Formed
                                        </Badge>
                                      )
                                    ) : pendingReview ? (
                                      <Badge className="shrink-0 bg-amber-100 text-[10px] font-bold text-amber-900 hover:bg-amber-100">
                                        Review
                                      </Badge>
                                    ) : (
                                      <Button
                                        type="button"
                                        size="xs"
                                        onClick={() => {
                                          setRegPrefill({
                                            unitName: w.wardName,
                                            wardNo: w.wardNumber,
                                            constituency:
                                              account.constituencyName,
                                            panchayath: w.panchayathName,
                                          });
                                          setRegOpen(true);
                                        }}
                                        className="shrink-0 rounded-full bg-[#056037] text-white hover:bg-[#044d2c]"
                                      >
                                        <Flag className="h-3 w-3" />
                                        <span>Register</span>
                                      </Button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Desktop Units Table */}
                            <div className="hidden overflow-x-auto sm:block">
                              <table className="w-full text-left text-xs">
                                <thead className="border-b border-slate-200 font-mono text-[10px] uppercase text-slate-500">
                                  <tr>
                                    <th className="py-2.5 pr-4">Ward No.</th>
                                    <th className="py-2.5 pr-4">
                                      Unit / Ward Name
                                    </th>
                                    <th className="py-2.5 pr-4">Local Body</th>
                                    <th className="py-2.5 pr-4">Status</th>
                                    <th className="py-2.5 text-right">Action</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {filteredWards.map((w) => {
                                    const pendingReview =
                                      !w.formed && isWardPending(w);
                                    const conf = findApprovedConf(w);
                                    return (
                                      <tr key={w.id}>
                                        <td className="py-3 pr-4 font-mono font-bold text-[#056037]">
                                          Ward {w.wardNumber}
                                        </td>
                                        <td className="py-3 pr-4 font-semibold text-[#111827]">
                                          {w.wardName}
                                        </td>
                                        <td className="py-3 pr-4 text-slate-600">
                                          {w.panchayathName}
                                        </td>
                                        <td className="py-3 pr-4">
                                          {w.formed ? (
                                            <Badge className="bg-emerald-50 text-[10px] font-bold text-emerald-700 hover:bg-emerald-50">
                                              Unit Formed
                                            </Badge>
                                          ) : pendingReview ? (
                                            <Badge className="bg-amber-100 text-[10px] font-bold text-amber-900 hover:bg-amber-100">
                                              Pending Admin Review
                                            </Badge>
                                          ) : (
                                            <Badge
                                              variant="secondary"
                                              className="text-[10px] text-slate-600"
                                            >
                                              Pending
                                            </Badge>
                                          )}
                                        </td>
                                        <td className="py-3 text-right">
                                          {w.formed ? (
                                            conf ? (
                                              <Button
                                                type="button"
                                                size="xs"
                                                variant="outline"
                                                onClick={() =>
                                                  setSelectedConference(conf)
                                                }
                                                className="rounded-full bg-white"
                                              >
                                                <Eye className="h-3 w-3" />
                                                <span>View Unit</span>
                                              </Button>
                                            ) : (
                                              <Badge className="bg-emerald-50 px-3 py-1 text-[10.5px] font-bold text-[#056037] hover:bg-emerald-50">
                                                <Check className="mr-1 h-3 w-3" />
                                                Verified
                                              </Badge>
                                            )
                                          ) : pendingReview ? (
                                            <Badge className="bg-amber-100 px-3 py-1 text-[10.5px] font-bold text-amber-900 hover:bg-amber-100">
                                              Submitted for Review
                                            </Badge>
                                          ) : (
                                            <Button
                                              type="button"
                                              size="xs"
                                              onClick={() => {
                                                setRegPrefill({
                                                  unitName: w.wardName,
                                                  wardNo: w.wardNumber,
                                                  constituency:
                                                    account.constituencyName,
                                                  panchayath: w.panchayathName,
                                                });
                                                setRegOpen(true);
                                              }}
                                              className="rounded-full bg-[#056037] px-3.5 text-white hover:bg-[#044d2c]"
                                            >
                                              <Flag className="h-3 w-3" />
                                              <span>Unit Registration</span>
                                            </Button>
                                          )}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </>
                        )}
                      </Card>

                      {/* Pending Review Unit Conferences in Constituency */}
                      {pendingConfs.length > 0 && (
                        <Card className="gap-4 rounded-2xl border-amber-300 bg-amber-50/40 p-4 shadow-none sm:rounded-3xl sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <CalendarCheck className="h-5 w-5 text-amber-700" />
                              <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
                                Pending Admin Review ({pendingConfs.length})
                              </h2>
                            </div>
                            <span className="font-mono text-[11px] text-amber-800">
                              Awaiting District Admin approval
                            </span>
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {pendingConfs.map((uc) => (
                              <button
                                key={uc.id}
                                type="button"
                                onClick={() => setSelectedConference(uc)}
                                className="flex items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-white p-3.5 text-left text-xs transition hover:border-amber-400"
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <p className="truncate font-bold text-[#111827]">
                                    {uc.unitName}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-600">
                                    {uc.wardNo ? `Ward ${uc.wardNo} · ` : ""}
                                    {uc.panchayath || account.constituencyName}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-500">
                                    Pres: {uc.president} · {uc.date}
                                  </p>
                                </div>
                                <Badge className="shrink-0 bg-amber-100 text-[10px] font-bold text-amber-900 hover:bg-amber-100">
                                  Pending
                                </Badge>
                              </button>
                            ))}
                          </div>
                        </Card>
                      )}

                      {/* Approved Unit Conferences in Constituency */}
                      <Card className="gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <CalendarCheck className="h-5 w-5 text-[#056037]" />
                            <h2 className="font-display text-xl font-bold">
                              Approved Unit Conferences (
                              {unitConferences.length})
                            </h2>
                          </div>
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            disabled={unitConferences.length === 0}
                            onClick={() =>
                              downloadCsvFile(
                                `${slugifyFilename(account.constituencyName)}-unit-conferences.csv`,
                                [
                                  "Affiliation Code",
                                  "Unit Name",
                                  "Ward No",
                                  "Panchayath / Municipality",
                                  "Constituency",
                                  "Date",
                                  "Delegates",
                                  "President",
                                  "President Phone",
                                  "General Secretary",
                                  "Secretary Phone",
                                  "Treasurer",
                                ],
                                unitConferences.map((uc) => [
                                  uc.affiliationCode || uc.id,
                                  uc.unitName,
                                  uc.wardNo || "",
                                  uc.panchayath || "",
                                  uc.constituency,
                                  uc.date,
                                  uc.delegates,
                                  uc.president,
                                  uc.committee?.president.phone || "",
                                  uc.secretary,
                                  uc.committee?.generalSecretary.phone || "",
                                  uc.treasurer || "",
                                ]),
                              )
                            }
                            className="rounded-full bg-white text-xs font-bold"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download CSV</span>
                          </Button>
                        </div>
                        {unitConferences.length === 0 ? (
                          <p className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                            No Admin-approved unit conferences in{" "}
                            {account.constituencyName} yet.
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {unitConferences.map((uc) => (
                              <Card
                                key={uc.id}
                                onClick={() => setSelectedConference(uc)}
                                className="cursor-pointer gap-3 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none transition hover:border-[#056037]/50 hover:bg-emerald-50/20"
                              >
                                <img
                                  src={uc.audiencePhotoSrc || uc.photoSrc}
                                  alt={uc.unitName}
                                  className="aspect-[16/10] w-full rounded-xl object-cover"
                                />
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <Badge className="bg-[#056037] text-[10px] text-white">
                                      {uc.panchayath ||
                                        account.constituencyName}
                                    </Badge>
                                    {uc.wardNo && (
                                      <span className="font-mono text-[10px] text-slate-500">
                                        Ward {uc.wardNo}
                                      </span>
                                    )}
                                  </div>
                                  <h3 className="font-display text-base font-bold text-[#111827]">
                                    {uc.unitName}
                                  </h3>
                                  <p className="text-xs text-slate-600">
                                    Pres: {uc.president} · Sec: {uc.secretary}
                                  </p>
                                  <p className="font-mono text-[11px] text-slate-500">
                                    {uc.delegates} delegates · {uc.date}
                                  </p>
                                </div>
                              </Card>
                            ))}
                          </div>
                        )}
                      </Card>
                    </>
                  );
                })()}
              </TabsContent>

              {/* TAB 2: Bulk Generate Local Body Logins */}
              <TabsContent value="logins" className="space-y-6">
                <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-xl font-bold">
                        Generate Local Body Logins (/localbodies)
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Create credentials for every Panchayath and Municipality in{" "}
                        {account.constituencyName} with a single click.
                      </p>
                    </div>
                    <Button
                      type="button"
                      disabled={saving}
                      onClick={handleGenerateBulkLocalBodyLogins}
                      className="h-auto rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#044d2c]"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>
                        {saving
                          ? "Generating..."
                          : "1-Click Generate Local Body Logins"}
                      </span>
                    </Button>
                  </div>

                  <CredentialsTableCard
                    title="Local Body Portal Login Credentials"
                    credentials={generatedCreds}
                    portalUrlHint="/localbodies"
                    onDismiss={() => setGeneratedCreds([])}
                  />

                  {/* Minimal Mobile Logins List */}
                  <div className="space-y-2.5 sm:hidden">
                    {panchayaths.map((p) => {
                      const acc = localBodyAccounts.find(
                        (a) => a.panchayathId === p.id,
                      );
                      return (
                        <div
                          key={p.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="truncate font-bold text-[#111827]">
                              {p.name}
                            </p>
                            <p className="font-mono text-[11px] text-slate-500">
                              {acc ? (
                                <span className="font-bold text-[#056037]">
                                  @{acc.username}
                                </span>
                              ) : (
                                "No login yet"
                              )}{" "}
                              · {p.kind}
                            </p>
                          </div>
                          {acc ? (
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={saving}
                              onClick={() =>
                                postPortal(
                                  "resetLocalBodyPassword",
                                  { accountId: acc.id },
                                  `Reset password for ${p.name}`,
                                )
                              }
                              className="shrink-0 rounded-full bg-white"
                            >
                              <RotateCcw className="h-3 w-3" />
                              <span>Reset</span>
                            </Button>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Logins Table */}
                  <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
                        <tr>
                          <th className="px-4 py-2.5">Local Body</th>
                          <th className="px-4 py-2.5">Type</th>
                          <th className="px-4 py-2.5">Username</th>
                          <th className="px-4 py-2.5">Status</th>
                          <th className="px-4 py-2.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {panchayaths.map((p) => {
                          const acc = localBodyAccounts.find(
                            (a) => a.panchayathId === p.id,
                          );
                          return (
                            <tr key={p.id}>
                              <td className="px-4 py-2.5 font-semibold">
                                {p.name}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-[11px] text-slate-500">
                                {p.kind}
                              </td>
                              <td className="px-4 py-2.5 font-mono">
                                {acc ? (
                                  <span className="font-bold text-[#056037]">
                                    {acc.username}
                                  </span>
                                ) : (
                                  <span className="text-slate-400">
                                    Not generated
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-2.5">
                                {acc ? (
                                  acc.setupCompleted ? (
                                    <Badge className="bg-emerald-100 text-[10px] text-emerald-800">
                                      Setup Complete
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-amber-100 text-[10px] text-amber-800">
                                      Pending Setup
                                    </Badge>
                                  )
                                ) : (
                                  <Badge variant="secondary" className="text-[10px]">
                                    No Login
                                  </Badge>
                                )}
                              </td>
                              <td className="px-4 py-2.5 text-right">
                                {acc ? (
                                  <Button
                                    type="button"
                                    size="xs"
                                    variant="outline"
                                    disabled={saving}
                                    onClick={() =>
                                      postPortal(
                                        "resetLocalBodyPassword",
                                        { accountId: acc.id },
                                        `Reset password for ${p.name}`,
                                      )
                                    }
                                    className="rounded-full"
                                  >
                                    <RotateCcw className="h-3 w-3" />
                                    <span>Reset Password</span>
                                  </Button>
                                ) : (
                                  <span className="text-[11px] text-slate-400">
                                    Use Bulk Generate
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </TabsContent>

              {/* TAB 3: View / Edit Local Bodies */}
              <TabsContent value="localbodies">
                <Card className="gap-5 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
                  {!editingLocalBodies ? (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display text-lg font-bold sm:text-xl">
                            Panchayaths &amp; Municipalities
                          </h2>
                          <p className="text-xs text-slate-500">
                            Registered local bodies under {account.constituencyName} Constituency.
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setLocalBodiesDraft(
                              panchayaths.length > 0
                                ? panchayaths.map((p) => ({
                                    name: p.name,
                                    kind: p.kind,
                                    targetUnits: p.targetUnits,
                                  }))
                                : [
                                    {
                                      name: "",
                                      kind: "Grama Panchayath",
                                      targetUnits: 10,
                                    },
                                  ],
                            );
                            setEditingLocalBodies(true);
                          }}
                          className="rounded-full border-slate-300 bg-white text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Button>
                      </div>

                      {panchayaths.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                          No local bodies added yet. Click Edit to add Panchayaths or Municipalities.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {panchayaths.map((p) => (
                            <div
                              key={p.id}
                              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#056037]">
                                  {p.kind === "Municipality" ? (
                                    <Landmark className="h-4 w-4" aria-hidden="true" />
                                  ) : (
                                    <Compass className="h-4 w-4" aria-hidden="true" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate font-bold text-[#111827]">
                                    {p.name}
                                  </p>
                                  <p className="font-mono text-[10.5px] text-slate-500">
                                    {p.kind}
                                  </p>
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                <Badge
                                  variant="secondary"
                                  className="shrink-0 font-mono text-[10.5px] font-semibold"
                                >
                                  Target: {p.targetUnits}
                                </Badge>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  disabled={saving}
                                  aria-label={`Delete ${p.name}`}
                                  onClick={() => handleDeleteLocalBody(p)}
                                  className="rounded-full border-rose-200 bg-white text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Delete</span>
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleSaveLocalBodies} className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="font-display text-lg font-bold sm:text-xl">
                            Edit Panchayaths &amp; Municipalities
                          </h2>
                          <p className="text-xs text-slate-500">
                            Add new local bodies or adjust target unit counts.
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setLocalBodiesDraft((prev) => [
                              ...prev,
                              {
                                name: "",
                                kind: "Grama Panchayath",
                                targetUnits: 10,
                              },
                            ])
                          }
                          className="rounded-full"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Row</span>
                        </Button>
                      </div>

                      <div className="space-y-2.5">
                        {localBodiesDraft.map((row, idx) => (
                          <div
                            key={idx}
                            className="grid grid-cols-12 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-2.5"
                          >
                            <Input
                              type="text"
                              required
                              value={row.name}
                              onChange={(e) =>
                                setLocalBodiesDraft((prev) =>
                                  prev.map((r, rIdx) =>
                                    rIdx === idx
                                      ? { ...r, name: e.target.value }
                                      : r,
                                  ),
                                )
                              }
                              placeholder="Local body name"
                              className="col-span-12 h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-6"
                            />
                            <select
                              value={row.kind}
                              onChange={(e) =>
                                setLocalBodiesDraft((prev) =>
                                  prev.map((r, rIdx) =>
                                    rIdx === idx
                                      ? {
                                          ...r,
                                          kind: e.target.value as
                                            | "Grama Panchayath"
                                            | "Municipality",
                                        }
                                      : r,
                                  ),
                                )
                              }
                              className="col-span-7 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-3 sm:text-sm"
                            >
                              <option value="Grama Panchayath">
                                Grama Panchayath
                              </option>
                              <option value="Municipality">Municipality</option>
                            </select>
                            <Input
                              type="text"
                              inputMode="numeric"
                              required
                              value={row.targetUnits}
                              onChange={(e) => {
                                const raw = e.target.value.replace(
                                  /[^0-9]/g,
                                  "",
                                );
                                setLocalBodiesDraft((prev) =>
                                  prev.map((r, rIdx) =>
                                    rIdx === idx
                                      ? {
                                          ...r,
                                          targetUnits:
                                            raw === "" ? "" : Number(raw),
                                        }
                                      : r,
                                  ),
                                );
                              }}
                              placeholder="Units"
                              className="col-span-3 h-auto rounded-xl border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-2 sm:text-sm"
                            />
                            <div className="col-span-2 flex justify-end sm:col-span-1">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                disabled={localBodiesDraft.length <= 1}
                                onClick={() =>
                                  setLocalBodiesDraft((prev) =>
                                    prev.filter((_, rIdx) => rIdx !== idx),
                                  )
                                }
                                className="text-slate-400 hover:text-rose-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap justify-end gap-2.5">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={saving}
                          onClick={() => setEditingLocalBodies(false)}
                          className="h-auto rounded-full border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          loading={saving}
                          disabled={saving}
                          className="h-auto rounded-full bg-[#056037] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#044d2c]"
                        >
                          {saving ? "Saving..." : "Save Local Bodies"}
                        </Button>
                      </div>
                    </form>
                  )}
                </Card>
              </TabsContent>

              {/* TAB 4: View / Update Constituency Committee */}
              <TabsContent value="committee">
                <Card className="gap-5 rounded-2xl border-slate-200 bg-white p-4 shadow-none sm:rounded-3xl sm:p-6">
                  {!editingCommittee ? (
                    <OrgCommitteeViewer
                      scopeTitle={`${account.constituencyName} Constituency Committee`}
                      subtitle="President, General Secretary, and Treasurer sync to the public Committee page."
                      committee={account.committee}
                      onEdit={() => setEditingCommittee(true)}
                    />
                  ) : (
                    <OrgCommitteeForm
                      scopeTitle={`${account.constituencyName} Constituency Committee`}
                      subtitle="Updating office bearers or District Working Committee members updates the public Committee page and auto-lists their Units."
                      initialCommittee={account.committee}
                      panchayathOptions={panchayaths.map((p) => p.name)}
                      unitSuggestions={Array.from(
                        new Set(unitsWards.map((w) => w.wardName)),
                      )}
                      showUnitField
                      showDistrictWorkingMembers
                      submitLabel="Save Committee"
                      saving={saving}
                      onCancel={() => setEditingCommittee(false)}
                      onSubmit={handleSaveCommittee}
                    />
                  )}
                </Card>
              </TabsContent>

              {/* TAB 5: Official District Circulars */}
              <TabsContent value="circulars">
                <OrgCircularsSection
                  circulars={snapshot.circulars ?? []}
                  scopeLabel={`${account.constituencyName} Constituency`}
                />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
      <UnitConferenceDetailDialog
        conference={selectedConference}
        templates={snapshot.unitTemplates}
        onClose={() => setSelectedConference(null)}
      />
      <ReportUnitConferenceDialog
        open={regOpen}
        onOpenChange={(next) => {
          setRegOpen(next);
          if (!next) setRegPrefill(null);
        }}
        constituencies={[
          {
            id: account.constituencyId,
            name: account.constituencyName,
            zone: "Central",
            charteredUnits: 0,
            targetUnits: 1,
          } satisfies ConstituencyRecord,
        ]}
        unitTemplates={snapshot.unitTemplates ?? {}}
        initialPrefill={regPrefill}
        onSubmitted={({ conference }) => {
          notify(
            "ok",
            `Submitted "${conference.unitName}" for Admin review.`,
          );
          void loadSnapshot();
        }}
      />
    </div>
  );
}
