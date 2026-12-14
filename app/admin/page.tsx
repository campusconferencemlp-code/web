"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  Crop,
  Droplet,
  Eye,
  EyeOff,
  FileEdit,
  Globe,
  Images,
  Lock,
  LogOut,
  MapPin,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  STAMP_PALETTE,
  type BloodGroup,
  type CommitteeMemberRecord,
  type EventItem,
  type GalleryPhoto,
} from "@/data/msf-data";
import type {
  AboutSettings,
  AuditLogEntry,
  CmsSnapshot,
  ConstituencyRecord,
  PanchayathRecord,
} from "@/lib/cms-db";
import { SiteHeader } from "@/components/site-header";
import { MemberPortrait } from "@/components/member-profile-modal";
import {
  CampaignDonut,
  ConstituencyComparisonChart,
  EventStatsChart,
  PanchayathStatusBars,
} from "@/components/admin-charts";
import {
  BulkImageDropzone,
  type QueuedUpload,
} from "@/components/bulk-image-dropzone";
import { PhotoCropModal } from "@/components/photo-crop-modal";

type AdminTab =
  | "dashboard"
  | "public"
  | "events"
  | "committee"
  | "gallery"
  | "units";

const BLOOD_GROUPS: BloodGroup[] = [
  "O+",
  "A+",
  "B+",
  "AB+",
  "O-",
  "A-",
  "B-",
  "AB-",
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboardPage() {
  // Authentication state
  const [authChecked, setAuthChecked] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [sessionEmail, setSessionEmail] = React.useState("");
  const [isDefaultCreds, setIsDefaultCreds] = React.useState(false);
  const [loginEmail, setLoginEmail] = React.useState("admin@msfmalappuram.org");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginError, setLoginError] = React.useState("");
  const [loggingIn, setLoggingIn] = React.useState(false);

  // CMS snapshot & active tab
  const [tab, setTab] = React.useState<AdminTab>("dashboard");
  const [cms, setCms] = React.useState<CmsSnapshot | null>(null);
  const [toast, setToast] = React.useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);

  // About & Hero form state
  const [aboutForm, setAboutForm] = React.useState<AboutSettings | null>(null);
  const [heroPhotoData, setHeroPhotoData] = React.useState<string | undefined>();

  // District Feed form state
  const [feedTimestamp, setFeedTimestamp] = React.useState("14 December 2026");
  const [feedCaption, setFeedCaption] = React.useState("");
  const [feedLocation, setFeedLocation] = React.useState("Malappuram");
  const [feedUrl, setFeedUrl] = React.useState(
    "https://www.instagram.com/msf_malappuram_dc_official/",
  );
  const [feedQueue, setFeedQueue] = React.useState<QueuedUpload[]>([]);
  const [feedProgress, setFeedProgress] = React.useState<{
    done: number;
    total: number;
  } | null>(null);

  // Event form state
  const [editingEventId, setEditingEventId] = React.useState<string | null>(
    null,
  );
  const [evTitle, setEvTitle] = React.useState("");
  const [evTag, setEvTag] = React.useState("District Event");
  const [evCategory, setEvCategory] =
    React.useState<EventItem["category"]>("Convention");
  const [evDate, setEvDate] = React.useState("December 2026");
  const [evVenue, setEvVenue] = React.useState("Malappuram");
  const [evAttendance, setEvAttendance] = React.useState("350+ Delegates");
  const [evSubtitle, setEvSubtitle] = React.useState("");
  const [evOverview, setEvOverview] = React.useState("");
  const [evOutcomes, setEvOutcomes] = React.useState("");
  const [evCoordinator, setEvCoordinator] = React.useState(
    "Malappuram District Secretariat",
  );
  const [evPhotoData, setEvPhotoData] = React.useState<string | undefined>();

  // Committee form state
  const [editingMemberId, setEditingMemberId] = React.useState<string | null>(
    null,
  );
  const [mName, setMName] = React.useState("");
  const [mRole, setMRole] = React.useState("District Vice President");
  const [mLevel, setMLevel] = React.useState<"district" | "constituency">(
    "district",
  );
  const [mConstituency, setMConstituency] = React.useState("Malappuram");
  const [mBlood, setMBlood] = React.useState<BloodGroup>("O+");
  const [mPhone, setMPhone] = React.useState("");
  const [mEmail, setMEmail] = React.useState("");
  const [mInsta, setMInsta] = React.useState(
    "https://www.instagram.com/msf_malappuram_dc_official/",
  );
  const [mFb, setMFb] = React.useState("https://facebook.com/msfmalappuram");
  const [mStamp, setMStamp] = React.useState<string>(STAMP_PALETTE[0]);
  const [mPhotoData, setMPhotoData] = React.useState<string | undefined>();
  const [mPhotoPreview, setMPhotoPreview] = React.useState<string | undefined>();
  const [mRawPhoto, setMRawPhoto] = React.useState<string | undefined>();
  const [mCropModalSrc, setMCropModalSrc] = React.useState<string | null>(null);
  const [memberSearch, setMemberSearch] = React.useState("");

  // Gallery form state
  const [galTitle, setGalTitle] = React.useState("");
  const [galAlbum, setGalAlbum] =
    React.useState<GalleryPhoto["album"]>("Conventions");
  const [galLocation, setGalLocation] = React.useState("Malappuram");
  const [galDate, setGalDate] = React.useState("Dec 2026");
  const [galQueue, setGalQueue] = React.useState<QueuedUpload[]>([]);
  const [galProgress, setGalProgress] = React.useState<{
    done: number;
    total: number;
  } | null>(null);

  // Constituency & Panchayath form state
  const [newConstName, setNewConstName] = React.useState("");
  const [newConstTarget, setNewConstTarget] = React.useState(15);

  const [selectedConstId, setSelectedConstId] = React.useState("all");
  const [panName, setPanName] = React.useState("");
  const [panConstId, setPanConstId] = React.useState("malappuram");
  const [panKind, setPanKind] =
    React.useState<PanchayathRecord["kind"]>("Grama Panchayath");
  const [panFormed, setPanFormed] = React.useState(3);
  const [panTarget, setPanTarget] = React.useState(5);

  // Unit Conference form state
  const [ucName, setUcName] = React.useState("");
  const [ucConstituency, setUcConstituency] = React.useState("Malappuram");
  const [ucWing, setUcWing] = React.useState<
    "College" | "Higher Secondary" | "Haritha"
  >("College");
  const [ucDelegates, setUcDelegates] = React.useState(125);
  const [ucPresident, setUcPresident] = React.useState("");
  const [ucSecretary, setUcSecretary] = React.useState("");
  const [ucPhotoData, setUcPhotoData] = React.useState<string | undefined>();

  const notify = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast(null), 4500);
  };

  const loadSnapshot = React.useCallback(async () => {
    const res = await fetch("/api/cms", { cache: "no-store" });
    if (!res.ok) return;
    const data = (await res.json()) as CmsSnapshot;
    setCms(data);
    setAboutForm(data.about);

    const params = new URLSearchParams(window.location.search);
    const editMemberId = params.get("edit");
    if (editMemberId) {
      const m = data.committeeMembers.find((x) => x.id === editMemberId);
      if (m) {
        setTab("committee");
        setEditingMemberId(m.id);
        setMName(m.name);
        setMRole(m.role);
        setMLevel(m.level);
        setMConstituency(m.constituency);
        setMBlood(m.bloodGroup);
        setMPhone(m.phone);
        setMEmail(m.email);
        setMInsta(m.instagram);
        setMFb(m.facebook);
        setMStamp(m.stampColor);
        setMPhotoPreview(m.photoSrc);
      }
    }
  }, []);

  React.useEffect(() => {
    fetch("/api/auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setAuthenticated(Boolean(data.authenticated));
        setSessionEmail(data.session?.email || "");
        setIsDefaultCreds(Boolean(data.isDefaultCredentials));
        if (data.adminEmailHint) setLoginEmail(data.adminEmailHint);
        if (data.authenticated) {
          void loadSnapshot();
        }
      })
      .finally(() => setAuthChecked(true));
  }, [loadSnapshot]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Sign in failed.");
        return;
      }
      setAuthenticated(true);
      setSessionEmail(data.session?.email || loginEmail);
      setLoginPassword("");
      await loadSnapshot();
    } catch {
      setLoginError("Could not reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
    setCms(null);
  };

  const postCms = async (
    type:
      | "about"
      | "event"
      | "feed"
      | "gallery"
      | "constituency"
      | "panchayath"
      | "unitConference",
    data: Record<string, unknown>,
    photoDataUrl?: string,
    successText = "Saved to database.",
  ) => {
    const res = await fetch("/api/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data, photoDataUrl }),
    });
    const payload = await res.json();
    if (!res.ok) {
      if (res.status === 401) {
        setAuthenticated(false);
      }
      notify("err", payload.error || "Action failed.");
      return null;
    }
    setCms(payload as CmsSnapshot);
    setAboutForm(payload.about);
    notify("ok", successText);
    return payload as CmsSnapshot;
  };

  const deleteCms = async (
    type: "event" | "feed" | "gallery" | "constituency",
    id: string,
    label: string,
  ) => {
    const res = await fetch(
      `/api/cms?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
    const payload = await res.json();
    if (!res.ok) {
      notify("err", payload.error || "Could not delete item.");
      return;
    }
    setCms(payload as CmsSnapshot);
    notify("ok", `Removed ${label}.`);
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aboutForm) return;
    const ok = await postCms(
      "about",
      aboutForm as unknown as Record<string, unknown>,
      heroPhotoData,
      "Updated Hero 3D image, button links & About section.",
    );
    if (ok) setHeroPhotoData(undefined);
  };

  const runBulkCmsUpload = async (
    type: "feed" | "gallery",
    queue: QueuedUpload[],
    setQueue: React.Dispatch<React.SetStateAction<QueuedUpload[]>>,
    setProgress: React.Dispatch<
      React.SetStateAction<{ done: number; total: number } | null>
    >,
    buildPayload: (item: QueuedUpload, index: number, total: number) => Record<string, unknown>,
  ) => {
    if (queue.length === 0) {
      notify("err", "Select at least one image first.");
      return false;
    }

    setProgress({ done: 0, total: queue.length });
    const failed: QueuedUpload[] = [];
    let latestSnapshot: CmsSnapshot | null = null;
    let uploadedCount = 0;

    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      try {
        const res = await fetch("/api/cms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type,
            data: buildPayload(item, i, queue.length),
            photoDataUrl: item.dataUrl,
          }),
        });
        const payload = await res.json();
        if (!res.ok) {
          if (res.status === 401) setAuthenticated(false);
          failed.push(item);
        } else {
          latestSnapshot = payload as CmsSnapshot;
          uploadedCount += 1;
        }
      } catch {
        failed.push(item);
      }
      setProgress({ done: i + 1, total: queue.length });
    }

    if (latestSnapshot) {
      setCms(latestSnapshot);
      setAboutForm(latestSnapshot.about);
    }
    setQueue(failed);
    setProgress(null);

    if (failed.length === 0) {
      notify(
        "ok",
        `Uploaded ${uploadedCount} ${type === "feed" ? "poster" : "photo"}${uploadedCount === 1 ? "" : "s"}.`,
      );
      return true;
    }
    notify(
      "err",
      `Uploaded ${uploadedCount} of ${queue.length}; ${failed.length} failed and remained in queue.`,
    );
    return false;
  };

  const handleSaveFeedPost = async (e: React.FormEvent) => {
    e.preventDefault();
    const sharedCaption = feedCaption.trim();
    const ok = await runBulkCmsUpload(
      "feed",
      feedQueue,
      setFeedQueue,
      setFeedProgress,
      (item, idx, total) => {
        const caption = item.customized
          ? item.label
          : sharedCaption
            ? total > 1
              ? `${sharedCaption} (${idx + 1}/${total})`
              : sharedCaption
            : item.label;
        return {
          timestamp: feedTimestamp,
          caption: caption || "MSF Malappuram Campaign Poster",
          location: feedLocation,
          url: feedUrl,
        };
      },
    );
    if (ok) {
      setFeedCaption("");
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const outcomes = evOutcomes
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const ok = await postCms(
      "event",
      {
        id: editingEventId ?? undefined,
        title: evTitle,
        tag: evTag,
        category: evCategory,
        date: evDate,
        venue: evVenue,
        attendance: evAttendance,
        subtitle: evSubtitle,
        report: {
          overview: evOverview || evSubtitle,
          outcomes: outcomes.length ? outcomes : ["District unit resolution passed"],
          coordinator: evCoordinator,
        },
      },
      evPhotoData,
      editingEventId ? `Updated event ${evTitle}.` : `Created event ${evTitle}.`,
    );
    if (ok) {
      setEditingEventId(null);
      setEvTitle("");
      setEvSubtitle("");
      setEvOverview("");
      setEvOutcomes("");
      setEvPhotoData(undefined);
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingMemberId ? "PUT" : "POST";
    const res = await fetch("/api/committee", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingMemberId ?? undefined,
        name: mName,
        role: mRole,
        level: mLevel,
        constituency: mConstituency,
        bloodGroup: mBlood,
        phone: mPhone,
        email: mEmail,
        instagram: mInsta,
        facebook: mFb,
        stampColor: mStamp,
        photoSrc: mPhotoPreview && !mPhotoData ? mPhotoPreview : undefined,
        photoDataUrl: mPhotoData,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Could not save member.");
      return;
    }
    setCms((prev) =>
      prev ? { ...prev, committeeMembers: data.members } : prev,
    );
    notify(
      "ok",
      editingMemberId ? `Updated ${mName}.` : `Added ${mName} to Committee.`,
    );
    setEditingMemberId(null);
    setMName("");
    setMPhone("");
    setMEmail("");
    setMPhotoData(undefined);
    setMPhotoPreview(undefined);
    setMRawPhoto(undefined);
    void loadSnapshot();
  };

  const handleDeleteMember = async (id: string, name: string) => {
    const res = await fetch(`/api/committee?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.members) {
      setCms((prev) =>
        prev ? { ...prev, committeeMembers: data.members } : prev,
      );
      notify("ok", `Removed ${name}.`);
    }
  };

  const handleResetCommittee = async () => {
    const res = await fetch("/api/committee?action=reset", {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.members) {
      setCms((prev) =>
        prev ? { ...prev, committeeMembers: data.members } : prev,
      );
      notify("ok", "Restored default committee roster.");
    }
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const sharedTitle = galTitle.trim();
    const ok = await runBulkCmsUpload(
      "gallery",
      galQueue,
      setGalQueue,
      setGalProgress,
      (item, idx, total) => {
        const title = item.customized
          ? item.label
          : sharedTitle
            ? total > 1
              ? `${sharedTitle} #${idx + 1}`
              : sharedTitle
            : item.label;
        return {
          title: title || "MSF Archive Photo",
          album: galAlbum,
          location: galLocation,
          date: galDate,
        };
      },
    );
    if (ok) {
      setGalTitle("");
    }
  };

  const handleCreateConstituency = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await postCms(
      "constituency",
      {
        name: newConstName,
        zone: "Central",
        charteredUnits: 0,
        targetUnits: newConstTarget,
      },
      undefined,
      `Saved constituency ${newConstName}.`,
    );
    if (ok) setNewConstName("");
  };

  const handleSavePanchayath = async (e: React.FormEvent) => {
    e.preventDefault();
    const constObj = cms?.constituencies.find((c) => c.id === panConstId);
    const ok = await postCms(
      "panchayath",
      {
        constituencyId: panConstId,
        constituencyName: constObj?.name || "Malappuram",
        name: panName,
        kind: panKind,
        formedUnits: panFormed,
        targetUnits: panTarget,
        activeCampuses: Math.max(1, panFormed + 1),
      },
      undefined,
      `Saved local body ${panName}.`,
    );
    if (ok) setPanName("");
  };

  const stepPanchayath = async (p: PanchayathRecord, delta: number) => {
    await postCms(
      "panchayath",
      {
        ...p,
        formedUnits: Math.max(0, p.formedUnits + delta),
      },
      undefined,
      `Updated ${p.name} unit count.`,
    );
  };

  const handleSaveConference = async (e: React.FormEvent) => {
    e.preventDefault();
    const constObj = cms?.constituencies.find(
      (c) => c.name === ucConstituency,
    );
    const ok = await postCms(
      "unitConference",
      {
        unitName: ucName,
        constituency: ucConstituency,
        zone: constObj?.zone || "Central",
        wing: ucWing,
        date: "14 Dec 2026",
        delegates: ucDelegates,
        president: ucPresident,
        secretary: ucSecretary,
      },
      ucPhotoData,
      `Logged unit conference for ${ucName}.`,
    );
    if (ok) {
      setUcName("");
      setUcPresident("");
      setUcSecretary("");
      setUcPhotoData(undefined);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-dvh bg-[#f8fafc] text-[#0f172a]">
        <SiteHeader onOpenJoin={() => {}} />
        <main className="mx-auto max-w-md px-5 py-24 text-center">
          <p className="font-mono text-xs text-slate-500">
            Verifying administrator session...
          </p>
        </main>
      </div>
    );
  }

  // Secure Sign-In Screen
  if (!authenticated) {
    return (
      <div className="min-h-dvh bg-[#f8fafc] text-[#0f172a]">
        <SiteHeader onOpenJoin={() => {}} />

        <main className="mx-auto max-w-md px-5 py-16 sm:py-24">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#056037] text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#056037]">
                  MSF Malappuram CMS
                </p>
                <h1 className="font-display text-2xl font-extrabold">
                  Administrator Sign In
                </h1>
              </div>
            </div>

            {isDefaultCreds && (
              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <p className="font-bold">Local Development Credentials</p>
                <p className="mt-1 font-mono text-[11px]">
                  Email: admin@msfmalappuram.org
                  <br />
                  Pass: MsfAdmin@2026
                </p>
                <p className="mt-1 text-[11px] opacity-85">
                  Configure <code>MSF_ADMIN_PASSWORD</code> and{" "}
                  <code>AUTH_SECRET</code> in <code>.env.local</code> for production.
                </p>
              </div>
            )}

            {loginError && (
              <div
                role="alert"
                className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
              >
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-xs font-bold text-slate-700"
                >
                  Admin Email
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#056037]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-pass"
                  className="block text-xs font-bold text-slate-700"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-login-pass"
                    type={showPassword ? "text" : "password"}
                    required
                    autoFocus
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter administrator password"
                    className="w-full rounded-xl border border-slate-300 py-2.5 pr-10 pl-3.5 text-sm outline-none focus:border-[#056037]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#056037] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0a7f4b] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{loggingIn ? "Signing in..." : "Sign In to Dashboard"}</span>
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  const totalChartered =
    cms?.constituencies.reduce((s, c) => s + c.charteredUnits, 0) ?? 0;
  const totalTarget = cms?.about.unitCampaignTarget ?? 250;

  const filteredMembers = (cms?.committeeMembers ?? []).filter((m) => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.constituency.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q)
    );
  });

  const filteredPanchayaths = (cms?.panchayaths ?? []).filter(
    (p) => selectedConstId === "all" || p.constituencyId === selectedConstId,
  );

  const navTabs: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "dashboard", label: "Analytics & Logs", icon: BarChart3 },
    { id: "public", label: "Home & District Feed", icon: Globe },
    { id: "events", label: "Events", icon: Calendar },
    { id: "committee", label: "Committee", icon: Users },
    { id: "gallery", label: "Gallery", icon: Images },
    { id: "units", label: "Constituencies & Units", icon: Building2 },
  ];

  return (
    <div className="min-h-dvh bg-[#f8fafc] text-[#0f172a]">
      <SiteHeader onOpenJoin={() => {}} />

      {/* Admin Top Status Strip */}
      <div className="border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#056037]/10 text-[#056037]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-xl font-extrabold sm:text-2xl">
                MSF Malappuram Command &amp; CMS
              </h1>
              <p className="font-mono text-[11px] text-slate-500">
                SQLite Database Active (data/msf-cms.db) · Signed in as{" "}
                <strong className="text-slate-700">{sessionEmail}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold hover:bg-slate-100"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Admin sections"
          className="mx-auto mt-4 flex max-w-7xl flex-wrap gap-2 border-t border-slate-100 pt-3"
        >
          {navTabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#056037] text-white shadow-xs"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-semibold ${
              toast.kind === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{toast.text}</span>
          </div>
        )}

        {!cms ? (
          <p className="font-mono text-sm text-slate-500">
            Loading database snapshot...
          </p>
        ) : (
          <>
            {/* TAB 1: VISUALIZATION DASHBOARDS */}
            {tab === "dashboard" && (
              <div className="space-y-8">
                {/* KPI Cards */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                      Unit Campaign
                    </span>
                    <p className="mt-1 font-display text-3xl font-extrabold text-[#056037]">
                      {totalChartered}{" "}
                      <span className="text-base font-normal text-slate-500">
                        / {totalTarget}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Chartered campus &amp; ward units
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                      Constituencies &amp; Bodies
                    </span>
                    <p className="mt-1 font-display text-3xl font-extrabold text-[#0f172a]">
                      {cms.constituencies.length}{" "}
                      <span className="text-base font-normal text-slate-500">
                        · {cms.panchayaths.length} bodies
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Municipalities &amp; Panchayaths
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                      Events &amp; Conferences
                    </span>
                    <p className="mt-1 font-display text-3xl font-extrabold text-[#1453d4]">
                      {cms.events.length + cms.unitConferences.length}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {cms.events.length} events · {cms.unitConferences.length} unit meets
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                      Committee &amp; Media
                    </span>
                    <p className="mt-1 font-display text-3xl font-extrabold text-[#0f172a]">
                      {cms.committeeMembers.length}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {cms.gallery.length} gallery · {cms.feedPosts.length} posters
                    </p>
                  </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-4">
                    <h2 className="font-display text-xl font-bold">
                      Campaign Progress
                    </h2>
                    <p className="mb-5 text-xs text-slate-500">
                      Live unit chartering towards district target
                    </p>
                    <CampaignDonut formed={totalChartered} target={totalTarget} />
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-4">
                    <h2 className="font-display text-xl font-bold">
                      Panchayath &amp; Municipality Status
                    </h2>
                    <p className="mb-5 text-xs text-slate-500">
                      Local body unit progress across Malappuram
                    </p>
                    <PanchayathStatusBars panchayaths={cms.panchayaths} />
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-4">
                    <h2 className="font-display text-xl font-bold">
                      Event Statistics
                    </h2>
                    <p className="mb-5 text-xs text-slate-500">
                      Delegate outreach &amp; media documentation
                    </p>
                    <EventStatsChart events={cms.events} />
                  </div>
                </div>

                {/* Constituency Heatmap Grid */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl font-bold">
                        Constituency Performance Comparison
                      </h2>
                      <p className="text-xs text-slate-500">
                        Ranked by unit formation percentage across Malappuram
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab("units")}
                      className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold hover:bg-slate-200"
                    >
                      Manage Panchayaths &rarr;
                    </button>
                  </div>
                  <ConstituencyComparisonChart
                    constituencies={cms.constituencies}
                    panchayaths={cms.panchayaths}
                  />
                </div>

                {/* Security Audit Logs */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-xl font-bold">
                    Security &amp; Change Audit Log
                  </h2>
                  <p className="mb-4 text-xs text-slate-500">
                    Recent authenticated administrator sessions and CMS mutations
                  </p>
                  {cms.auditLogs.length === 0 ? (
                    <p className="font-mono text-xs text-slate-400">
                      No audit events logged yet.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {cms.auditLogs.slice(0, 8).map((log: AuditLogEntry) => (
                        <div
                          key={log.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#056037]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037]">
                              {log.action}
                            </span>
                            <span className="font-semibold">{log.entity}</span>
                            <span className="text-slate-600">— {log.detail}</span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400">
                            {new Date(log.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PUBLIC PAGE ABOUT & DISTRICT FEED POSTERS */}
            {tab === "public" && aboutForm && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* About Settings Form */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-6">
                  <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                    <FileEdit className="h-5 w-5 text-[#056037]" />
                    <span>Hero Banner, CTAs &amp; About Section</span>
                  </h2>
                  <form onSubmit={handleSaveAbout} className="mt-5 space-y-4">
                    {/* Hero 3D Image & CTA Link Settings */}
                    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#056037]">
                        Hero 3D Showcase Image &amp; Buttons
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                        <img
                          src={
                            heroPhotoData ||
                            aboutForm.heroImageSrc ||
                            "/images/hero-showcase.jpg"
                          }
                          alt="Hero 3D portrait poster preview"
                          className="aspect-[4/5] w-20 rounded-xl border border-slate-300 object-cover"
                        />
                        <div>
                          <label
                            htmlFor="hero-banner-file"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                          >
                            <Upload className="h-3.5 w-3.5" />
                            <span>
                              {heroPhotoData
                                ? "New Portrait Poster Selected ✓"
                                : "Upload 3D Portrait Poster"}
                            </span>
                          </label>
                          <input
                            id="hero-banner-file"
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (f) setHeroPhotoData(await fileToDataUrl(f));
                            }}
                            className="sr-only"
                          />
                          <p className="mt-1 text-[10px] text-slate-500">
                            Portrait poster (4:5 or 3:4) displayed inside the hero 3D card
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                          <label className="block text-[11px] font-bold">
                            Hero Button Label
                          </label>
                          <input
                            type="text"
                            value={aboutForm.heroCtaLabel ?? "Join MSF Unit"}
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                heroCtaLabel: e.target.value,
                              })
                            }
                            placeholder="Join MSF Unit"
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold">
                            Hero Button Link / Section
                          </label>
                          <input
                            type="text"
                            list="hero-link-targets"
                            value={aboutForm.heroCtaHref ?? "#join"}
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                heroCtaHref: e.target.value,
                              })
                            }
                            placeholder="#join or /units or #featured-events"
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold">
                            Banner Bar Button Label
                          </label>
                          <input
                            type="text"
                            value={
                              aboutForm.campaignCtaLabel ?? "Explore Unit Tally"
                            }
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                campaignCtaLabel: e.target.value,
                              })
                            }
                            placeholder="Explore Unit Tally"
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold">
                            Banner Bar Button Link / Section
                          </label>
                          <input
                            type="text"
                            list="hero-link-targets"
                            value={aboutForm.campaignCtaHref ?? "/units"}
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                campaignCtaHref: e.target.value,
                              })
                            }
                            placeholder="/units or #events"
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                        </div>
                      </div>
                      <datalist id="hero-link-targets">
                        <option value="#join" />
                        <option value="#featured-events" />
                        <option value="#about" />
                        <option value="#events" />
                        <option value="#instagram" />
                        <option value="#news" />
                        <option value="/units" />
                        <option value="/events" />
                        <option value="/committee" />
                        <option value="/gallery" />
                      </datalist>
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        Eyebrow Label
                      </label>
                      <input
                        type="text"
                        required
                        value={aboutForm.eyebrow}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, eyebrow: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        About Headline
                      </label>
                      <input
                        type="text"
                        required
                        value={aboutForm.headline}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, headline: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        About Summary
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={aboutForm.summary}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, summary: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-xs font-bold">
                          Unit Campaign Target
                        </label>
                        <input
                          type="number"
                          min={10}
                          value={aboutForm.unitCampaignTarget}
                          onChange={(e) =>
                            setAboutForm({
                              ...aboutForm,
                              unitCampaignTarget: Number(e.target.value),
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-100 pt-3">
                      <p className="text-xs font-bold text-slate-600">
                        Highlight Metrics
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {aboutForm.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200 p-2.5 space-y-1.5"
                          >
                            <input
                              type="text"
                              value={m.value}
                              onChange={(e) => {
                                const next = [...aboutForm.metrics];
                                next[idx] = { ...m, value: e.target.value };
                                setAboutForm({ ...aboutForm, metrics: next });
                              }}
                              className="w-full rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-xs font-bold"
                            />
                            <input
                              type="text"
                              value={m.label}
                              onChange={(e) => {
                                const next = [...aboutForm.metrics];
                                next[idx] = { ...m, label: e.target.value };
                                setAboutForm({ ...aboutForm, metrics: next });
                              }}
                              className="w-full rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      Save About &amp; Metrics
                    </button>
                  </form>
                </section>

                {/* District Feed Posters Upload */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-6">
                  <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                    <Sparkles className="h-5 w-5 text-[#e1306c]" />
                    <span>Bulk Upload Posters to District Feed</span>
                  </h2>
                  <form onSubmit={handleSaveFeedPost} className="mt-5 space-y-4">
                    <BulkImageDropzone
                      queue={feedQueue}
                      onChangeQueue={setFeedQueue}
                      progress={feedProgress}
                      chooseLabel="Select Posters (Single or Multiple)"
                      hint="Drag & drop multiple 4:5 campaign posters or select several at once."
                      aspectClass="aspect-[4/5]"
                      labelPlaceholder="Poster caption"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold">
                          Display Date (Applied to Batch)
                        </label>
                        <input
                          type="text"
                          required
                          value={feedTimestamp}
                          onChange={(e) => setFeedTimestamp(e.target.value)}
                          placeholder="14 December 2026"
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold">
                          Location
                        </label>
                        <input
                          type="text"
                          value={feedLocation}
                          onChange={(e) => setFeedLocation(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        Shared Caption / Prefix (Optional)
                      </label>
                      <input
                        type="text"
                        value={feedCaption}
                        onChange={(e) => setFeedCaption(e.target.value)}
                        placeholder="Leave empty to use filename / per-poster labels..."
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        Instagram Post Link
                      </label>
                      <input
                        type="url"
                        value={feedUrl}
                        onChange={(e) => setFeedUrl(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={Boolean(feedProgress) || feedQueue.length === 0}
                      className="w-full rounded-full bg-[#0f172a] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {feedProgress
                        ? `Uploading ${feedProgress.done} / ${feedProgress.total}...`
                        : feedQueue.length > 1
                          ? `Publish ${feedQueue.length} Posters to Home Feed`
                          : "Publish Poster to Home Feed"}
                    </button>
                  </form>

                  <div className="mt-6 grid max-h-80 grid-cols-3 gap-3 overflow-y-auto border-t border-slate-100 pt-5 pr-1 sm:grid-cols-4">
                    {cms.feedPosts.map((p) => (
                      <div key={p.id} className="group relative">
                        <img
                          src={p.imageSrc}
                          alt={p.imageAlt}
                          className="aspect-[4/5] w-full rounded-xl object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => deleteCms("feed", p.id, p.timestamp)}
                          aria-label={`Remove poster ${p.timestamp}`}
                          className="absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-white opacity-90 hover:opacity-100"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                        <p className="mt-1 truncate font-mono text-[10px] text-slate-500">
                          {p.timestamp}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 3: EVENTS MANAGER */}
            {tab === "events" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold">
                      {editingEventId ? "Edit Event" : "Create Event & Report"}
                    </h2>
                    {editingEventId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEventId(null);
                          setEvTitle("");
                          setEvSubtitle("");
                          setEvOverview("");
                          setEvOutcomes("");
                        }}
                        className="text-xs font-semibold text-slate-500"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveEvent} className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="ev-file"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>
                          {evPhotoData
                            ? "Cover Photo Ready ✓"
                            : "Upload Event Cover Photo"}
                        </span>
                      </label>
                      <input
                        id="ev-file"
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) setEvPhotoData(await fileToDataUrl(f));
                        }}
                        className="sr-only"
                      />
                    </div>

                    <input
                      type="text"
                      required
                      value={evTitle}
                      onChange={(e) => setEvTitle(e.target.value)}
                      placeholder="Event Title (e.g., EDUCATION CONCLAVE)"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={evCategory}
                        onChange={(e) =>
                          setEvCategory(
                            e.target.value as EventItem["category"],
                          )
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="Convention">Convention</option>
                        <option value="Academic">Academic</option>
                        <option value="Haritha">Haritha</option>
                        <option value="Solidarity">Solidarity</option>
                      </select>
                      <input
                        type="text"
                        value={evTag}
                        onChange={(e) => setEvTag(e.target.value)}
                        placeholder="Badge tag"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={evDate}
                        onChange={(e) => setEvDate(e.target.value)}
                        placeholder="Date"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={evVenue}
                        onChange={(e) => setEvVenue(e.target.value)}
                        placeholder="Venue"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={evAttendance}
                        onChange={(e) => setEvAttendance(e.target.value)}
                        placeholder="500+ Students"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <textarea
                      rows={2}
                      required
                      value={evSubtitle}
                      onChange={(e) => setEvSubtitle(e.target.value)}
                      placeholder="Short card summary..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <textarea
                      rows={3}
                      value={evOverview}
                      onChange={(e) => setEvOverview(e.target.value)}
                      placeholder="Full Event Report overview..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <textarea
                      rows={3}
                      value={evOutcomes}
                      onChange={(e) => setEvOutcomes(e.target.value)}
                      placeholder="Key outcomes (one per line)..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-mono"
                    />

                    <input
                      type="text"
                      value={evCoordinator}
                      onChange={(e) => setEvCoordinator(e.target.value)}
                      placeholder="Coordinator Desk"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      {editingEventId
                        ? "Update Event"
                        : "Publish to Home & Events Page"}
                    </button>
                  </form>
                </section>

                <section className="space-y-3 lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold">
                    Published Events ({cms.events.length})
                  </h2>
                  {cms.events.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={ev.imageSrc}
                          alt={ev.imageAlt}
                          className="h-16 w-24 rounded-xl object-cover"
                        />
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#056037]">
                            {ev.category} · {ev.date}
                          </span>
                          <h3 className="font-display text-lg font-bold">
                            {ev.title}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {ev.venue} · {ev.attendance}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingEventId(ev.id);
                            setEvTitle(ev.title);
                            setEvTag(ev.tag);
                            setEvCategory(ev.category);
                            setEvDate(ev.date);
                            setEvVenue(ev.venue);
                            setEvAttendance(ev.attendance);
                            setEvSubtitle(ev.subtitle);
                            setEvOverview(ev.report.overview);
                            setEvOutcomes(ev.report.outcomes.join("\n"));
                            setEvCoordinator(ev.report.coordinator);
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCms("event", ev.id, ev.title)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </section>
              </div>
            )}

            {/* TAB 4: COMMITTEE MANAGER */}
            {tab === "committee" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold">
                      {editingMemberId
                        ? "Edit Committee Member"
                        : "Add Committee Member"}
                    </h2>
                    <button
                      type="button"
                      onClick={handleResetCommittee}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset Roster</span>
                    </button>
                  </div>

                  <form onSubmit={handleSaveMember} className="space-y-3.5">
                    <div className="flex items-center gap-4 rounded-2xl bg-[#faf7ec] p-3.5">
                      <div
                        style={
                          {
                            "--stamp-color": mStamp,
                            "--stamp-cut": "#faf7ec",
                          } as React.CSSProperties
                        }
                        className="stamp-perforated h-22 w-18 shrink-0"
                      >
                        <div className="h-full w-full overflow-hidden bg-slate-200">
                          <MemberPortrait
                            member={{
                              name: mName || "MSF",
                              photoSrc: mPhotoPreview,
                              stampColor: mStamp,
                            }}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <label
                            htmlFor="adm-photo-file"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                          >
                            <Upload className="h-3.5 w-3.5" />
                            <span>
                              {mPhotoPreview ? "Change Photo" : "Upload Photo"}
                            </span>
                          </label>
                          {(mRawPhoto || mPhotoPreview) && (
                            <button
                              type="button"
                              onClick={() =>
                                setMCropModalSrc(mRawPhoto || mPhotoPreview || null)
                              }
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-slate-500 hover:bg-slate-50"
                            >
                              <Crop className="h-3.5 w-3.5" />
                              <span>Adjust Crop</span>
                            </button>
                          )}
                        </div>
                        <input
                          id="adm-photo-file"
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const dataUrl = await fileToDataUrl(f);
                            e.target.value = "";
                            setMRawPhoto(dataUrl);
                            setMCropModalSrc(dataUrl);
                          }}
                          className="sr-only"
                        />
                        <p className="text-[11px] text-slate-600">
                          Opens crop &amp; zoom tool before saving to R2 (stamp 4:4.2 portrait)
                        </p>
                      </div>
                    </div>

                    <input
                      type="text"
                      required
                      value={mName}
                      onChange={(e) => setMName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <input
                          type="text"
                          required
                          list="cms-role-presets"
                          value={mRole}
                          onChange={(e) => setMRole(e.target.value)}
                          placeholder="Role"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                        <datalist id="cms-role-presets">
                          <option value="District President" />
                          <option value="District General Secretary" />
                          <option value="District Treasurer" />
                          <option value="District Vice President" />
                          <option value="District Joint Secretary" />
                          <option value="President" />
                          <option value="Secretary" />
                          <option value="Treasurer" />
                        </datalist>
                      </div>

                      <select
                        value={mLevel}
                        onChange={(e) =>
                          setMLevel(
                            e.target.value as "district" | "constituency",
                          )
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="district">District Committee</option>
                        <option value="constituency">Constituency</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        value={mConstituency}
                        onChange={(e) => setMConstituency(e.target.value)}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        {cms.constituencies.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <select
                        value={mBlood}
                        onChange={(e) =>
                          setMBlood(e.target.value as BloodGroup)
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="tel"
                        required
                        value={mPhone}
                        onChange={(e) => setMPhone(e.target.value)}
                        placeholder="+91 98470 00000"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        type="email"
                        required
                        value={mEmail}
                        onChange={(e) => setMEmail(e.target.value)}
                        placeholder="email@msfmalappuram.org"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="url"
                        value={mInsta}
                        onChange={(e) => setMInsta(e.target.value)}
                        placeholder="Instagram URL"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                      <input
                        type="url"
                        value={mFb}
                        onChange={(e) => setMFb(e.target.value)}
                        placeholder="Facebook URL"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {STAMP_PALETTE.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setMStamp(hex)}
                          style={{ backgroundColor: hex }}
                          className={`h-6 w-6 rounded-full ${
                            mStamp === hex ? "ring-2 ring-[#161616] ring-offset-2" : ""
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      {editingMemberId ? "Update Member" : "Save Member & QR ID"}
                    </button>
                  </form>
                </section>

                <section className="space-y-3 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold">
                      Committee Directory ({filteredMembers.length})
                    </h2>
                    <input
                      type="search"
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder="Filter members..."
                      className="rounded-full border border-slate-300 px-4 py-1.5 text-xs"
                    />
                  </div>
                  <div className="max-h-[700px] space-y-2.5 overflow-y-auto pr-1">
                    {filteredMembers.map((m) => (
                      <div
                        key={m.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                            <MemberPortrait member={m} />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold">
                              {m.name}{" "}
                              <span className="ml-1 inline-flex items-center gap-0.5 font-mono text-[10px] text-rose-700">
                                <Droplet className="h-2.5 w-2.5" />
                                {m.bloodGroup}
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {m.role} · {m.constituency} ·{" "}
                              <span className="font-mono">{m.qrCodeId}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingMemberId(m.id);
                              setMName(m.name);
                              setMRole(m.role);
                              setMLevel(m.level);
                              setMConstituency(m.constituency);
                              setMBlood(m.bloodGroup);
                              setMPhone(m.phone);
                              setMEmail(m.email);
                              setMInsta(m.instagram);
                              setMFb(m.facebook);
                              setMStamp(m.stampColor);
                              setMPhotoPreview(m.photoSrc);
                              setMPhotoData(undefined);
                              setMRawPhoto(m.photoSrc);
                            }}
                            className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMember(m.id, m.name)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 5: GALLERY MANAGER */}
            {tab === "gallery" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5">
                  <h2 className="font-display text-2xl font-bold">
                    Bulk Upload &amp; Organize Photos
                  </h2>
                  <form onSubmit={handleSaveGallery} className="mt-4 space-y-3.5">
                    <BulkImageDropzone
                      queue={galQueue}
                      onChangeQueue={setGalQueue}
                      progress={galProgress}
                      chooseLabel="Select Photos (Single or Multiple)"
                      hint="Drag & drop an entire event batch or select multiple photos."
                      aspectClass="aspect-[4/3]"
                      labelPlaceholder="Photo title"
                    />

                    <input
                      type="text"
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      placeholder="Shared Title Prefix (optional)"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <select
                      value={galAlbum}
                      onChange={(e) =>
                        setGalAlbum(e.target.value as GalleryPhoto["album"])
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="Conventions">Conventions</option>
                      <option value="Campuses">Campuses</option>
                      <option value="Haritha">Haritha</option>
                      <option value="Sahapadi">Sahapadi</option>
                      <option value="Units">Units</option>
                    </select>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={galLocation}
                        onChange={(e) => setGalLocation(e.target.value)}
                        placeholder="Location"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={galDate}
                        onChange={(e) => setGalDate(e.target.value)}
                        placeholder="Date"
                        className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={Boolean(galProgress) || galQueue.length === 0}
                      className="w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {galProgress
                        ? `Uploading ${galProgress.done} / ${galProgress.total}...`
                        : galQueue.length > 1
                          ? `Upload ${galQueue.length} Photos to ${galAlbum}`
                          : "Add Photo to Gallery"}
                    </button>
                  </form>
                </section>

                <section className="lg:col-span-7">
                  <h2 className="mb-4 font-display text-2xl font-bold">
                    Gallery Archive ({cms.gallery.length})
                  </h2>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {cms.gallery.map((g) => (
                      <div
                        key={g.id}
                        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5"
                      >
                        <img
                          src={g.src}
                          alt={g.alt}
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => deleteCms("gallery", g.id, g.title)}
                          className="absolute top-4 right-4 inline-flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-white shadow"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <div className="px-1 pt-2">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#056037]">
                            {g.album}
                          </span>
                          <p className="truncate text-sm font-bold">{g.title}</p>
                          <p className="font-mono text-[10px] text-slate-500">
                            {g.location} · {g.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 6: CONSTITUENCIES, PANCHAYATHS & UNIT PERFORMANCE */}
            {tab === "units" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {/* Create Constituency */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="font-display text-xl font-bold">
                      Create Constituency
                    </h2>
                    <form
                      onSubmit={handleCreateConstituency}
                      className="mt-4 space-y-3"
                    >
                      <input
                        type="text"
                        required
                        value={newConstName}
                        onChange={(e) => setNewConstName(e.target.value)}
                        placeholder="Constituency Name"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          Target Units
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={newConstTarget}
                          onChange={(e) =>
                            setNewConstTarget(Number(e.target.value))
                          }
                          placeholder="Target units"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#056037] py-2.5 text-xs font-bold text-white"
                      >
                        Save Constituency
                      </button>
                    </form>
                  </section>

                  {/* Add Panchayath / Municipality */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="font-display text-xl font-bold">
                      Add Panchayath / Municipality
                    </h2>
                    <form
                      onSubmit={handleSavePanchayath}
                      className="mt-4 space-y-3"
                    >
                      <select
                        value={panConstId}
                        onChange={(e) => setPanConstId(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        {cms.constituencies.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={panName}
                          onChange={(e) => setPanName(e.target.value)}
                          placeholder="Local body name"
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                        <select
                          value={panKind}
                          onChange={(e) =>
                            setPanKind(
                              e.target.value as PanchayathRecord["kind"],
                            )
                          }
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        >
                          <option value="Grama Panchayath">
                            Grama Panchayath
                          </option>
                          <option value="Municipality">Municipality</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          min={0}
                          value={panFormed}
                          onChange={(e) => setPanFormed(Number(e.target.value))}
                          placeholder="Formed"
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                        <input
                          type="number"
                          min={1}
                          value={panTarget}
                          onChange={(e) => setPanTarget(Number(e.target.value))}
                          placeholder="Target"
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#161616] py-2.5 text-xs font-bold text-white"
                      >
                        Add Local Body
                      </button>
                    </form>
                  </section>

                  {/* Log Unit Conference */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="font-display text-xl font-bold">
                      Log Unit Conference
                    </h2>
                    <form
                      onSubmit={handleSaveConference}
                      className="mt-4 space-y-3"
                    >
                      <input
                        type="text"
                        required
                        value={ucName}
                        onChange={(e) => setUcName(e.target.value)}
                        placeholder="Unit / Campus Name"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={ucConstituency}
                          onChange={(e) => setUcConstituency(e.target.value)}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        >
                          {cms.constituencies.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <select
                          value={ucWing}
                          onChange={(e) =>
                            setUcWing(
                              e.target.value as
                                | "College"
                                | "Higher Secondary"
                                | "Haritha",
                            )
                          }
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        >
                          <option value="College">College</option>
                          <option value="Higher Secondary">
                            Higher Secondary
                          </option>
                          <option value="Haritha">Haritha</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          required
                          value={ucPresident}
                          onChange={(e) => setUcPresident(e.target.value)}
                          placeholder="President"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                        <input
                          type="text"
                          required
                          value={ucSecretary}
                          onChange={(e) => setUcSecretary(e.target.value)}
                          placeholder="Secretary"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                        <input
                          type="number"
                          min={10}
                          value={ucDelegates}
                          onChange={(e) =>
                            setUcDelegates(Number(e.target.value))
                          }
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="uc-photo"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                        >
                          <Upload className="h-3 w-3" />
                          <span>{ucPhotoData ? "Photo ✓" : "Upload Photo"}</span>
                        </label>
                        <input
                          id="uc-photo"
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (f) setUcPhotoData(await fileToDataUrl(f));
                          }}
                          className="sr-only"
                        />
                        <button
                          type="submit"
                          className="rounded-full bg-[#1453d4] px-4 py-2 text-xs font-bold text-white"
                        >
                          Publish Conference
                        </button>
                      </div>
                    </form>
                  </section>
                </div>

                {/* Panchayath & Unit Performance Monitor Table */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                        <Activity className="h-5 w-5 text-[#056037]" />
                        <span>Panchayath &amp; Unit Performance Monitor</span>
                      </h2>
                      <p className="text-xs text-slate-500">
                        Adjust unit counts directly; constituency totals and dashboard gauges update automatically in SQLite.
                      </p>
                    </div>

                    <select
                      value={selectedConstId}
                      onChange={(e) => setSelectedConstId(e.target.value)}
                      aria-label="Filter by constituency"
                      className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold"
                    >
                      <option value="all">All 16 Constituencies</option>
                      {cms.constituencies.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.charteredUnits}/{c.targetUnits})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 font-mono text-[11px] uppercase text-slate-500">
                          <th className="py-3 pr-4">Local Body</th>
                          <th className="py-3 pr-4">Constituency</th>
                          <th className="py-3 pr-4">Type</th>
                          <th className="py-3 pr-4">Units Progress</th>
                          <th className="py-3 pr-4">Status</th>
                          <th className="py-3 text-right">Quick Adjust</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPanchayaths.map((p) => {
                          const pct =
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
                              <td className="py-3 pr-4 font-bold text-[#0f172a]">
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-3.5 w-3.5 text-[#056037]" />
                                  {p.name}
                                </span>
                              </td>
                              <td className="py-3 pr-4 text-slate-600">
                                {p.constituencyName}
                              </td>
                              <td className="py-3 pr-4 font-mono text-[11px] text-slate-500">
                                {p.kind}
                              </td>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-2.5">
                                  <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                      className="h-full rounded-full bg-[#056037]"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                  <span className="font-mono font-semibold">
                                    {p.formedUnits}/{p.targetUnits}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 pr-4">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                                    p.status === "Completed"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : p.status === "On Track"
                                        ? "bg-blue-100 text-blue-800"
                                        : "bg-amber-100 text-amber-800"
                                  }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                              <td className="py-3 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => stepPanchayath(p, -1)}
                                    aria-label={`Decrease units for ${p.name}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 hover:bg-slate-100"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => stepPanchayath(p, 1)}
                                    aria-label={`Increase units for ${p.name}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#056037] text-white hover:bg-[#0a7f4b]"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}
          </>
        )}
      </main>
      <PhotoCropModal
        src={mCropModalSrc}
        onCancel={() => setMCropModalSrc(null)}
        onApply={(cropped) => {
          setMPhotoData(cropped);
          setMPhotoPreview(cropped);
          setMCropModalSrc(null);
        }}
      />
    </div>
  );
}
