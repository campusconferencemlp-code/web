"use client";

import * as React from "react";
import { PortalLoginShell } from "@/components/portal-login-shell";
import { ConstituencyDetailDialog } from "@/components/constituency-detail-dialog";
import Link from "next/link";
import {
  Activity,
  Archive,
  ArrowUpRight,
  Award,
  BarChart3,
  Building2,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Crop,
  Download,
  Droplet,
  ExternalLink,
  Eye,
  EyeOff,
  FileEdit,
  FileText,
  Flag,
  Folder,
  FolderOpen,
  FolderPlus,
  Globe,
  Image as ImageIcon,
  Images,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  LogOut,
  MapPin,
  Megaphone,
  Menu,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import {
  DISTRICT_UNIT_CAMPAIGN_ID,
  HIGHER_COMMITTEE_POSITIONS,
  isUnitConferenceApproved,
  STAMP_PALETTE,
  TEST_CONSTITUENCY_ID,
  type BloodGroup,
  type CampaignItem,
  type CampaignLevel,
  type CampaignUnitStatus,
  type CircularItem,
  type CommitteeMemberRecord,
  type EventItem,
  type GalleryFolder,
  type UnitConferenceItem,
  type UnitTemplateSettings,
  type UpcomingScheduleItem,
} from "@/data/msf-data";
import type {
  AboutSettings,
  AuditLogEntry,
  CmsSnapshot,
  ConstituencyRecord,
  PanchayathRecord,
} from "@/lib/cms-db";
import { MemberPortrait } from "@/components/member-profile-modal";
import {
  BentoEngagementBars,
  BentoWaveSparkline,
} from "@/components/admin-charts";
import {
  BulkImageDropzone,
  type QueuedUpload,
} from "@/components/bulk-image-dropzone";
import { CredentialsTableCard } from "@/components/org-committee-form";
import { OrgKpiCard } from "@/components/org-portal-chrome";
import { UnitTemplateEditor } from "@/components/unit-template-editor";
import { UnitConferenceDetailDialog } from "@/components/unit-conference-detail-dialog";
import { downloadCsvFile, slugifyFilename } from "@/lib/csv-export";
import {
  bulkDownloadUnitAssetsZip,
  downloadAffiliationCertificate,
  downloadUnitCommitteePoster,
  renderUnitCommitteePosterDataUrl,
} from "@/lib/unit-document-generator";
import {
  PosterPreviewDialog,
  type PosterPreviewState,
} from "@/components/poster-preview-dialog";
import type {
  GeneratedCredentialRow,
  PublicOrgAccount,
  UnitWardRecord,
} from "@/lib/org-portal-db";
import { PhotoCropModal } from "@/components/photo-crop-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

type AdminTab =
  | "dashboard"
  | "public"
  | "circulars"
  | "events"
  | "campaigns"
  | "committee"
  | "gallery"
  | "units"
  | "unitAssets";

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
const SUB_COMMITTEE_ROLES = [
  "District Sub Committee Chairperson",
  "District Sub Committee Convenor",
] as const;
const SUB_COMMITTEE_NAMES = [
  "Haritha",
  "TechFed",
  "MediFed",
  "Bala Keralam",
  "IKRA",
] as const;

function readRawDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

async function fileToDataUrl(file: File): Promise<string> {
  const raw = await readRawDataUrl(file);
  const maxBytes = 3.5 * 1024 * 1024;
  if (!file.type.startsWith("image/") || file.size <= maxBytes) {
    return raw;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1920;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(raw);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      for (const quality of [0.85, 0.75, 0.65, 0.55, 0.45]) {
        const compressed = canvas.toDataURL("image/jpeg", quality);
        const approxBytes = Math.ceil((compressed.length * 3) / 4);
        if (approxBytes <= 3.8 * 1024 * 1024) {
          resolve(compressed);
          return;
        }
      }
      resolve(canvas.toDataURL("image/jpeg", 0.4));
    };
    img.onerror = () => resolve(raw);
    img.src = raw;
  });
}

function toDateInputValue(dateStr: string): string {
  const trimmed = (dateStr || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const parsed = Date.parse(trimmed);
  if (Number.isNaN(parsed)) return "";
  const d = new Date(parsed);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function isScheduledEventPassed(dateStr: string, timeStr?: string): boolean {
  const rawDate = (dateStr || "").trim();
  if (!rawDate) return false;
  const combined = timeStr?.trim() ? `${rawDate} ${timeStr.trim()}` : `${rawDate} 23:59:59`;
  const parsed = Date.parse(combined);
  if (!Number.isNaN(parsed)) {
    return parsed < Date.now();
  }
  const fallback = Date.parse(rawDate);
  if (!Number.isNaN(fallback)) {
    return fallback + 24 * 60 * 60 * 1000 < Date.now();
  }
  return false;
}

function toggleSelectionId(prev: string[], id: string): string[] {
  return prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
}

type CommitteeDisplayGroup = "vicePresident" | "jointSecretary";

function getCommitteeDisplayMembers(
  members: CommitteeMemberRecord[],
  group: CommitteeDisplayGroup,
  drafts: Record<string, string>,
) {
  const rolePattern = group === "vicePresident" ? /vice president/i : /joint secretary/i;
  return members
    .filter((member) => member.level === "district" && rolePattern.test(member.role))
    .map((member, index) => ({
      member,
      index,
      position: Number(drafts[member.id] ?? member.displayOrder ?? index + 1),
    }))
    .sort((a, b) => {
      const aPosition = Number.isFinite(a.position) ? a.position : a.index + 1;
      const bPosition = Number.isFinite(b.position) ? b.position : b.index + 1;
      return aPosition - bPosition || a.index - b.index;
    })
    .map(({ member }) => member);
}

function SelectionActionBar({
  totalCount,
  selectedCount,
  busy,
  itemNoun,
  onSelectAll,
  onClear,
  onDeleteSelected,
}: {
  totalCount: number;
  selectedCount: number;
  busy: boolean;
  itemNoun: string;
  onSelectAll: () => void;
  onClear: () => void;
  onDeleteSelected: () => void;
}) {
  if (totalCount === 0) return null;
  const allSelected = selectedCount === totalCount && totalCount > 0;
  return (
    <Card className="flex-row flex-wrap items-center justify-between gap-2 rounded-2xl border-slate-200 bg-slate-50 px-3.5 py-2 shadow-none">
      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600">
        <Button
          type="button"
          variant="link"
          size="xs"
          onClick={allSelected ? onClear : onSelectAll}
          className="h-auto p-0 font-mono text-[11px] font-bold text-[#0f172a]"
        >
          {allSelected ? "Deselect All" : `Select All (${totalCount})`}
        </Button>
        {selectedCount > 0 && (
          <>
            <span>·</span>
            <span className="font-semibold text-[#056037]">
              {selectedCount} selected
            </span>
          </>
        )}
      </div>

      {selectedCount > 0 && (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={onClear}
            className="h-auto rounded-full border-slate-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
          >
            Clear
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="xs"
            disabled={busy}
            onClick={onDeleteSelected}
            className="h-auto rounded-full bg-rose-600 px-3.5 py-1 font-mono text-[11px] font-bold text-white hover:bg-rose-700"
          >
            <Trash2 className="h-3 w-3" />
            <span>
              {busy
                ? "Deleting..."
                : `Delete ${selectedCount} ${selectedCount === 1 ? itemNoun : `${itemNoun}s`}`}
            </span>
          </Button>
        </div>
      )}
    </Card>
  );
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
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [sidebarExpanded, setSidebarExpanded] = React.useState(false);
  const [cms, setCms] = React.useState<CmsSnapshot | null>(null);
  const [toast, setToast] = React.useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);

  // About & Hero form state
  const [aboutForm, setAboutForm] = React.useState<AboutSettings | null>(null);
  const [aboutSaving, setAboutSaving] = React.useState(false);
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

  // Circulars & Documents state
  const [editingCircularId, setEditingCircularId] = React.useState<string | null>(
    null,
  );
  const [circTitle, setCircTitle] = React.useState("");
  const [circRef, setCircRef] = React.useState("");
  const [circCategory, setCircCategory] = React.useState("General");
  const [circAudience, setCircAudience] = React.useState<
    "both" | "constituency" | "localbody"
  >("both");
  const [circConstId, setCircConstId] = React.useState("all");
  const [circDate, setCircDate] = React.useState("15 Dec 2026");
  const [circDesc, setCircDesc] = React.useState("");
  const [circDocDataUrl, setCircDocDataUrl] = React.useState<
    string | undefined
  >();
  const [circFileName, setCircFileName] = React.useState("");
  const [circFileType, setCircFileType] = React.useState("PDF");
  const [circFileSizeLabel, setCircFileSizeLabel] = React.useState("");
  const [circExistingUrl, setCircExistingUrl] = React.useState("");
  const [circSaving, setCircSaving] = React.useState(false);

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
  const [evImageSrc, setEvImageSrc] = React.useState("");
  const [evExtraPhotos, setEvExtraPhotos] = React.useState<
    Array<{ id?: string; src: string; dataUrl?: string }>
  >([]);
  const [editingUpcomingId, setEditingUpcomingId] = React.useState<string | null>(
    null,
  );
  const [completingUpcomingId, setCompletingUpcomingId] = React.useState<
    string | null
  >(null);
  const [eventSaving, setEventSaving] = React.useState(false);

  // Upcoming Events scheduler state (DC Admin)
  const [scheduleEventOpen, setScheduleEventOpen] = React.useState(false);
  const [upEvTitle, setUpEvTitle] = React.useState("");
  const [upEvDate, setUpEvDate] = React.useState("");
  const [upEvTime, setUpEvTime] = React.useState("10:00 AM");
  const [upEvVenue, setUpEvVenue] = React.useState("");
  const [upEvLocationLink, setUpEvLocationLink] = React.useState("");
  const [upEvOrganizer, setUpEvOrganizer] = React.useState(
    "msf Malappuram District Committee",
  );
  const [upEvDesc, setUpEvDesc] = React.useState("");
  const [upEvPosterData, setUpEvPosterData] = React.useState<
    string | undefined
  >();
  const [upEvPosterSrc, setUpEvPosterSrc] = React.useState("");
  const [upEvSaving, setUpEvSaving] = React.useState(false);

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
  const [mPanchayath, setMPanchayath] = React.useState("");
  const [mUnitName, setMUnitName] = React.useState("");
  const [mHigherPosition, setMHigherPosition] = React.useState("");
  const [mSubCommitteeName, setMSubCommitteeName] = React.useState("");
  const [mBlood, setMBlood] = React.useState<BloodGroup | "">("O+");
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
  const [memberSaving, setMemberSaving] = React.useState(false);
  const [mCropModalSrc, setMCropModalSrc] = React.useState<string | null>(null);
  const [memberSearch, setMemberSearch] = React.useState("");
  const [committeeOrderDrafts, setCommitteeOrderDrafts] = React.useState<Record<string, string>>({});
  const [draggedCommitteeMemberId, setDraggedCommitteeMemberId] = React.useState<string | null>(null);
  const [savingCommitteeOrder, setSavingCommitteeOrder] = React.useState(false);
  const [dwcAddOpen, setDwcAddOpen] = React.useState(false);
  const [dwcSaving, setDwcSaving] = React.useState(false);
  const [dwcName, setDwcName] = React.useState("");
  const [dwcPosition, setDwcPosition] = React.useState("District Working Committee Member");
  const [dwcConstituency, setDwcConstituency] = React.useState("Malappuram");
  const [dwcPanchayath, setDwcPanchayath] = React.useState("");
  const [dwcUnitName, setDwcUnitName] = React.useState("");
  const [dwcPhone, setDwcPhone] = React.useState("");
  const [dwcEmail, setDwcEmail] = React.useState("");
  const [dwcBlood, setDwcBlood] = React.useState<BloodGroup | "">("");

  // Gallery folder & photo state
  const [folderName, setFolderName] = React.useState("");
  const [folderLocation, setFolderLocation] = React.useState("Malappuram");
  const [folderDate, setFolderDate] = React.useState("Dec 2026");
  const [folderDesc, setFolderDesc] = React.useState("");
  const [folderEventIds, setFolderEventIds] = React.useState<string[]>([]);
  const [folderSaving, setFolderSaving] = React.useState(false);
  const [editingFolderId, setEditingFolderId] = React.useState<string | null>(null);
  const [selectedFolderId, setSelectedFolderId] = React.useState("");
  const [galTitle, setGalTitle] = React.useState("");
  const [galLocation, setGalLocation] = React.useState("Malappuram");
  const [galDate, setGalDate] = React.useState("Dec 2026");
  const [galQueue, setGalQueue] = React.useState<QueuedUpload[]>([]);
  const [galProgress, setGalProgress] = React.useState<{
    done: number;
    total: number;
  } | null>(null);
  const [selectedGalleryIds, setSelectedGalleryIds] = React.useState<string[]>(
    [],
  );
  const [selectedFeedIds, setSelectedFeedIds] = React.useState<string[]>([]);
  const [bulkDeletingKind, setBulkDeletingKind] = React.useState<
    "feed" | "gallery" | null
  >(null);

  const [selectedConstId, setSelectedConstId] = React.useState("all");

  // Registered Units & Asset Downloads state
  const [unitSearch, setUnitSearch] = React.useState("");
  const [unitConstFilter, setUnitConstFilter] = React.useState("all");
  const [unitPanchayathFilter, setUnitPanchayathFilter] = React.useState("all");
  const [bulkAssetKind, setBulkAssetKind] = React.useState<
    "certificates" | "posters" | "both"
  >("certificates");
  const [bulkUnitProgress, setBulkUnitProgress] = React.useState<{
    done: number;
    total: number;
  } | null>(null);
  const [selectedUnitConf, setSelectedUnitConf] =
    React.useState<UnitConferenceItem | null>(null);
  const [downloadingUnitAsset, setDownloadingUnitAsset] = React.useState<
    string | null
  >(null);
  const [posterPreview, setPosterPreview] =
    React.useState<PosterPreviewState | null>(null);
  const [inspectingConstituency, setInspectingConstituency] =
    React.useState<ConstituencyRecord | null>(null);
  const [reviewingUnitId, setReviewingUnitId] = React.useState<string | null>(
    null,
  );

  // Unit Templates (Committee Poster + Affiliation Certificate)
  const [unitTemplatesForm, setUnitTemplatesForm] =
    React.useState<UnitTemplateSettings>({
      districtPresidentName: "District President",
      districtSecretaryName: "District General Secretary",
      posterAccentColor: "#056037",
      certificateAccentColor: "#056037",
    });
  const [posterTplDataUrl, setPosterTplDataUrl] = React.useState<
    string | undefined
  >();
  const [poster2TplDataUrl, setPoster2TplDataUrl] = React.useState<
    string | undefined
  >();
  const [certTplDataUrl, setCertTplDataUrl] = React.useState<
    string | undefined
  >();
  const [schedulePosterTplDataUrl, setSchedulePosterTplDataUrl] = React.useState<
    string | undefined
  >();
  const [unitTemplatesSaving, setUnitTemplatesSaving] = React.useState(false);

  // Constituency Portal Accounts & Units state
  const [orgAccounts, setOrgAccounts] = React.useState<PublicOrgAccount[]>([]);
  const [unitsWards, setUnitsWards] = React.useState<UnitWardRecord[]>([]);
  const [generatedCreds, setGeneratedCreds] = React.useState<
    GeneratedCredentialRow[]
  >([]);
  const [credBusy, setCredBusy] = React.useState(false);

  // Charted Campaigns & DWC Unit Status Tracker state
  const [activeCampaignId, setActiveCampaignId] = React.useState<string>(
    DISTRICT_UNIT_CAMPAIGN_ID,
  );
  const [editingCampaignId, setEditingCampaignId] = React.useState<
    string | null
  >(null);
  const [campTitle, setCampTitle] = React.useState("");
  const [campLevel, setCampLevel] = React.useState<CampaignLevel>("unit");
  const [campIsOpen, setCampIsOpen] = React.useState(true);
  const [campDate, setCampDate] = React.useState("");
  const [campDesc, setCampDesc] = React.useState("");
  const [campMode, setCampMode] = React.useState<"unit_conference" | "custom">(
    "unit_conference",
  );
  const [campBannerDataUrl, setCampBannerDataUrl] = React.useState<
    string | undefined
  >();
  const [campBannerPreview, setCampBannerPreview] = React.useState<
    string | undefined
  >();
  const [campSaving, setCampSaving] = React.useState(false);
  const [campConstFilter, setCampConstFilter] = React.useState("all");
  const [campStatusFilter, setCampStatusFilter] = React.useState<
    "all" | CampaignUnitStatus
  >("all");
  const [constituencyLbFilter, setConstituencyLbFilter] = React.useState<
    "all" | "completed" | "pending"
  >("all");

  const notify = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast(null), 4500);
  };

  const loadSnapshot = React.useCallback(async () => {
    const res = await fetch("/api/cms", { cache: "no-store" });
    if (!res.ok) return;
    const data = (await res.json()) as CmsSnapshot & {
      orgAccounts?: PublicOrgAccount[];
      unitsWards?: UnitWardRecord[];
    };
    setCms(data);
    setAboutForm(data.about);
    if (Array.isArray(data.orgAccounts)) {
      setOrgAccounts(data.orgAccounts);
    }
    if (Array.isArray(data.unitsWards)) {
      setUnitsWards(data.unitsWards);
    }
    if (data.unitTemplates) {
      setUnitTemplatesForm(data.unitTemplates);
    }
    if (data.galleryFolders?.length) {
      setSelectedFolderId((prev) =>
        prev && data.galleryFolders.some((f) => f.id === prev)
          ? prev
          : data.galleryFolders[0].id,
      );
    }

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
        setMPanchayath(m.panchayath || "");
        setMUnitName(m.unitName || "");
        setMHigherPosition(m.higherPosition || "");
        setMSubCommitteeName(m.subCommitteeName || "");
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
    if (!cms) return;
    const next: Record<string, string> = {};
    for (const rolePattern of [/vice president/i, /joint secretary/i]) {
      cms.committeeMembers
        .filter((member) => member.level === "district" && rolePattern.test(member.role))
        .forEach((member, index) => {
          next[member.id] = String(member.displayOrder ?? index + 1);
        });
    }
    setCommitteeOrderDrafts(next);
  }, [cms?.committeeMembers]);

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
      | "upcomingEvent"
      | "campaign"
      | "feed"
      | "feedBulkDelete"
      | "circular"
      | "galleryFolder"
      | "gallery"
      | "galleryBulkDelete"
      | "constituency"
      | "panchayath"
      | "unitConference"
      | "reviewUnitConference"
      | "unitTemplates",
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
    if (Array.isArray(payload.orgAccounts)) {
      setOrgAccounts(payload.orgAccounts);
    }
    if (Array.isArray(payload.unitsWards)) {
      setUnitsWards(payload.unitsWards);
    }
    if (payload.unitTemplates) {
      setUnitTemplatesForm(payload.unitTemplates);
    }
    notify("ok", successText);
    return payload as CmsSnapshot;
  };

  const handleBulkGenerateConstituencyLogins = async () => {
    setCredBusy(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "generateBulkConstituencyAccounts",
          data: {},
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        notify("err", payload.error || "Could not generate constituency logins.");
        return;
      }
      setCms(payload as CmsSnapshot);
      if (Array.isArray(payload.orgAccounts)) {
        setOrgAccounts(payload.orgAccounts);
      }
      const creds: GeneratedCredentialRow[] = Array.isArray(
        payload.generatedCredentials,
      )
        ? payload.generatedCredentials
        : [];
      setGeneratedCreds(creds);
      if (creds.length > 0) {
        notify(
          "ok",
          `Generated ${creds.length} constituency login account${creds.length === 1 ? "" : "s"}. Copy or download CSV now.`,
        );
      } else {
        notify(
          "ok",
          "All constituencies already have login accounts. Use Reset Password on any row to issue new credentials.",
        );
      }
    } finally {
      setCredBusy(false);
    }
  };

  const handleResetConstituencyPassword = async (
    constituencyId: string,
    constituencyName: string,
    accountId?: string,
  ) => {
    setCredBusy(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "resetConstituencyPassword",
          data: { accountId, constituencyId, constituencyName },
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        notify("err", payload.error || "Could not reset password.");
        return;
      }
      setCms(payload as CmsSnapshot);
      if (Array.isArray(payload.orgAccounts)) {
        setOrgAccounts(payload.orgAccounts);
      }
      const creds: GeneratedCredentialRow[] = Array.isArray(
        payload.generatedCredentials,
      )
        ? payload.generatedCredentials
        : [];
      if (creds.length > 0) {
        setGeneratedCreds(creds);
        notify("ok", `Issued fresh password for ${constituencyName}.`);
      }
    } finally {
      setCredBusy(false);
    }
  };

  const handleClearConstituencyData = async (
    constituencyId: string,
    constituencyName: string,
  ) => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(
        `Clear all data for ${constituencyName}? This will remove its local bodies, localbody logins, units/wards, unit conferences, committee members, and reset its constituency setup so it can start fresh.`,
      )
    ) {
      return;
    }
    setCredBusy(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "clearConstituencyData",
          data: { constituencyId, constituencyName },
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        notify("err", payload.error || "Could not clear constituency data.");
        return;
      }
      setCms(payload as CmsSnapshot);
      if (Array.isArray(payload.orgAccounts)) {
        setOrgAccounts(payload.orgAccounts);
      }
      if (Array.isArray(payload.unitsWards)) {
        setUnitsWards(payload.unitsWards);
      }
      notify("ok", `Cleared all data for ${constituencyName}.`);
    } finally {
      setCredBusy(false);
    }
  };

  const deleteCms = async (
    type:
      | "event"
      | "feed"
      | "circular"
      | "galleryFolder"
      | "gallery"
      | "constituency"
      | "unitConference"
      | "upcomingEvent"
      | "campaign",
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

  const handleBulkDelete = async (
    kind: "feed" | "gallery",
    ids: string[],
    onDone: () => void,
  ) => {
    if (ids.length === 0) return;
    setBulkDeletingKind(kind);
    try {
      const noun = kind === "feed" ? "poster" : "photo";
      const ok = await postCms(
        kind === "feed" ? "feedBulkDelete" : "galleryBulkDelete",
        { ids },
        undefined,
        `Deleted ${ids.length} ${ids.length === 1 ? noun : `${noun}s`}.`,
      );
      if (ok) onDone();
    } finally {
      setBulkDeletingKind(null);
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aboutForm) return;
    setAboutSaving(true);
    try {
      const ok = await postCms(
        "about",
        aboutForm as unknown as Record<string, unknown>,
        heroPhotoData,
        "Updated Hero 3D image, button links & About section.",
      );
      if (ok) setHeroPhotoData(undefined);
    } finally {
      setAboutSaving(false);
    }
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
          caption: caption || "msf Malappuram Campaign Poster",
          location: feedLocation,
          url: feedUrl,
        };
      },
    );
    if (ok) {
      setFeedCaption("");
    }
  };

  const resetCircularForm = () => {
    setEditingCircularId(null);
    setCircTitle("");
    setCircRef("");
    setCircCategory("General");
    setCircAudience("both");
    setCircConstId("all");
    setCircDate("15 Dec 2026");
    setCircDesc("");
    setCircDocDataUrl(undefined);
    setCircFileName("");
    setCircFileType("PDF");
    setCircFileSizeLabel("");
    setCircExistingUrl("");
  };

  const handleSaveCircular = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!circTitle.trim()) {
      notify("err", "Please enter a circular title.");
      return;
    }
    if (!circDocDataUrl && !circExistingUrl) {
      notify("err", "Please upload a document file (PDF, DOC/DOCX, XLS/XLSX, TXT, or image).");
      return;
    }
    setCircSaving(true);
    try {
      const targetConstName =
        circConstId === "all"
          ? "All Constituencies"
          : cms?.constituencies.find((c) => c.id === circConstId)?.name || "";
      const ok = await postCms(
        "circular",
        {
          id: editingCircularId ?? undefined,
          title: circTitle,
          refNumber: circRef,
          category: circCategory,
          targetAudience: circAudience,
          targetConstituencyId: circConstId,
          targetConstituencyName: targetConstName,
          issuedDate: circDate,
          description: circDesc,
          fileName: circFileName || "document.pdf",
          fileType: circFileType || "PDF",
          fileSizeLabel: circFileSizeLabel,
          fileUrl: circExistingUrl,
          documentDataUrl: circDocDataUrl,
        },
        undefined,
        editingCircularId
          ? `Updated circular "${circTitle}".`
          : `Sent circular "${circTitle}" to ${
              circAudience === "both"
                ? "Constituency & Panchayath dashboards"
                : circAudience === "constituency"
                  ? "Constituency dashboards"
                  : "Panchayath / Municipal dashboards"
            }.`,
      );
      if (ok) resetCircularForm();
    } finally {
      setCircSaving(false);
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setEventSaving(true);
    try {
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
        imageSrc: evImageSrc || undefined,
        extraPhotos: evExtraPhotos,
        completingUpcomingId: completingUpcomingId || undefined,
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
      setEvImageSrc("");
      setEvExtraPhotos([]);
      if (completingUpcomingId) {
        setCompletingUpcomingId(null);
      }
    }
    } finally {
      setEventSaving(false);
    }
  };

  const handleSaveUpcomingEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upEvTitle.trim() || !upEvDate.trim() || !upEvVenue.trim()) {
      notify("err", "Event title, date, and venue are required.");
      return;
    }
    const parsedDate = new Date(`${upEvDate}T00:00:00`);
    const readableDate = Number.isNaN(parsedDate.getTime())
      ? upEvDate.trim()
      : new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(parsedDate);
    setUpEvSaving(true);
    try {
      const ok = await postCms(
        "upcomingEvent",
        {
          id: editingUpcomingId ?? undefined,
          title: upEvTitle.trim(),
          date: readableDate,
          time: upEvTime.trim() || undefined,
          venue: upEvVenue.trim(),
          locationLink: upEvLocationLink.trim() || undefined,
          organizerLabel:
            upEvOrganizer.trim() || "msf Malappuram District Committee",
          description: upEvDesc.trim() || undefined,
          posterSrc: upEvPosterSrc || undefined,
        },
        upEvPosterData,
        editingUpcomingId
          ? `Updated scheduled event "${upEvTitle.trim()}".`
          : `Scheduled "${upEvTitle.trim()}" on Home Upcoming Events.`,
      );
      if (ok) {
        setEditingUpcomingId(null);
        setUpEvTitle("");
        setUpEvDate("");
        setUpEvVenue("");
        setUpEvLocationLink("");
        setUpEvDesc("");
        setUpEvPosterData(undefined);
        setUpEvPosterSrc("");
        setScheduleEventOpen(false);
      }
    } finally {
      setUpEvSaving(false);
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setMemberSaving(true);
    try {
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
        panchayath: mPanchayath,
        unitName: mUnitName,
        higherPosition: mHigherPosition,
        subCommitteeName: mSubCommitteeName,
        bloodGroup: mBlood,
        phone: mPhone,
        email: mEmail,
        instagram: mLevel === "district" ? mInsta : "",
        facebook: mLevel === "district" ? mFb : "",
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
    setMPanchayath("");
    setMUnitName("");
    setMHigherPosition("");
    setMSubCommitteeName("");
    setMPhone("");
    setMEmail("");
    setMPhotoData(undefined);
    setMPhotoPreview(undefined);
    setMRawPhoto(undefined);
    void loadSnapshot();
    } catch {
      notify("err", "Could not save member.");
    } finally {
      setMemberSaving(false);
    }
  };

  const handleSaveDwcMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setDwcSaving(true);
    try {
      const res = await fetch("/api/committee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: dwcName,
          role: dwcPosition,
          level: "district",
          constituency: dwcConstituency,
          panchayath: dwcPanchayath,
          unitName: dwcUnitName,
          higherPosition: dwcPosition,
          phone: dwcPhone,
          email: dwcEmail,
          bloodGroup: dwcBlood,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Could not add DWC member.");
        return;
      }
      setCms((prev) => prev ? { ...prev, committeeMembers: data.members } : prev);
      notify("ok", `Added ${dwcName} to the DWC member list.`);
      setDwcName("");
      setDwcPanchayath("");
      setDwcUnitName("");
      setDwcPhone("");
      setDwcEmail("");
      setDwcBlood("");
      setDwcAddOpen(false);
      void loadSnapshot();
    } catch {
      notify("err", "Could not add DWC member.");
    } finally {
      setDwcSaving(false);
    }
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

  const handleCommitteePositionDrop = (
    group: CommitteeDisplayGroup,
    targetId: string,
  ) => {
    if (!cms || !draggedCommitteeMemberId || draggedCommitteeMemberId === targetId) return;
    const ordered = getCommitteeDisplayMembers(
      cms.committeeMembers,
      group,
      committeeOrderDrafts,
    );
    const from = ordered.findIndex((member) => member.id === draggedCommitteeMemberId);
    const to = ordered.findIndex((member) => member.id === targetId);
    if (from < 0 || to < 0) return;
    const next = [...ordered];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setCommitteeOrderDrafts((previous) => ({
      ...previous,
      ...Object.fromEntries(next.map((member, index) => [member.id, String(index + 1)])),
    }));
    setDraggedCommitteeMemberId(null);
  };

  const handleSaveCommitteePositions = async (group: CommitteeDisplayGroup) => {
    if (!cms) return;
    const ordered = getCommitteeDisplayMembers(
      cms.committeeMembers,
      group,
      committeeOrderDrafts,
    );
    if (!ordered.length) return;
    setSavingCommitteeOrder(true);
    try {
      const positions = ordered.map((member, index) => ({
        id: member.id,
        displayOrder: index + 1,
      }));
      const res = await fetch("/api/committee", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ positions }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Could not save committee positions.");
        return;
      }
      setCms((previous) => previous ? { ...previous, committeeMembers: data.members } : previous);
      setCommitteeOrderDrafts((previous) => ({
        ...previous,
        ...Object.fromEntries(positions.map(({ id, displayOrder }) => [id, String(displayOrder)])),
      }));
      notify("ok", "Committee display order saved.");
    } catch {
      notify("err", "Could not save committee positions.");
    } finally {
      setSavingCommitteeOrder(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFolderSaving(true);
    try {
    const editingFolder = cms?.galleryFolders.find(
      (folder) => folder.id === editingFolderId,
    );
    const res = await postCms(
      "galleryFolder",
      {
        id: editingFolderId ?? undefined,
        name: folderName,
        eventId: folderEventIds[0] || undefined,
        eventIds: folderEventIds,
        location: folderLocation,
        date: folderDate,
        description: folderDesc,
        coverSrc: editingFolder?.coverSrc,
      },
      undefined,
      editingFolderId
        ? `Updated gallery folder "${folderName}".`
        : `Created gallery folder "${folderName}".`,
    );
    if (res) {
      const savedFolder = res.galleryFolders.find(
        (folder: GalleryFolder) => folder.id === editingFolderId,
      ) ?? res.galleryFolders[0];
      if (savedFolder) {
        setSelectedFolderId(savedFolder.id);
        setGalLocation(savedFolder.location || "Malappuram");
        setGalDate(savedFolder.date || "Dec 2026");
      }
      setEditingFolderId(null);
      setFolderName("");
      setFolderDesc("");
      setFolderEventIds([]);
      setFolderLocation("Malappuram");
      setFolderDate("Dec 2026");
    }
    } finally {
      setFolderSaving(false);
    }
  };

  const handleEditFolder = (folder: GalleryFolder) => {
    setEditingFolderId(folder.id);
    setSelectedFolderId(folder.id);
    setFolderName(folder.name);
    setFolderLocation(folder.location || "Malappuram");
    setFolderDate(folder.date || "Dec 2026");
    setFolderDesc(folder.description || "");
    setFolderEventIds(
      folder.eventIds?.length
        ? folder.eventIds
        : folder.eventId
          ? [folder.eventId]
          : [],
    );
    setSelectedGalleryIds([]);
  };

  const handleSetFolderCover = async (folder: GalleryFolder, coverSrc: string) => {
    await postCms(
      "galleryFolder",
      { ...folder, coverSrc },
      undefined,
      `Updated cover for "${folder.name}".`,
    );
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const activeFolder = cms?.galleryFolders.find(
      (f) => f.id === selectedFolderId,
    );
    if (!activeFolder) {
      notify("err", "Please create or select a folder/event first.");
      return;
    }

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
          folderId: activeFolder.id,
          album: activeFolder.name,
          title: title || activeFolder.name,
          location: galLocation || activeFolder.location || "Malappuram",
          date: galDate || activeFolder.date || "Dec 2026",
        };
      },
    );
    if (ok) {
      setGalTitle("");
    }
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

  const handleSaveUnitTemplates = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnitTemplatesSaving(true);
    try {
    const ok = await postCms(
      "unitTemplates",
      {
        ...unitTemplatesForm,
        posterTemplateDataUrl: posterTplDataUrl,
        posterTemplate2DataUrl: poster2TplDataUrl,
        certificateTemplateDataUrl: certTplDataUrl,
        schedulePosterTemplateDataUrl: schedulePosterTplDataUrl,
      },
      undefined,
      "Saved Committee Posters, Certificate & Schedule Poster templates.",
    );
    if (ok) {
      setPosterTplDataUrl(undefined);
      setPoster2TplDataUrl(undefined);
      setCertTplDataUrl(undefined);
      setSchedulePosterTplDataUrl(undefined);
    }
    } finally {
      setUnitTemplatesSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-dvh bg-[#f8fafc] text-[#0f172a]">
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
      <PortalLoginShell
        portalKey="admin"
        badge="District CMS"
        title="Administrator Sign In"
        subtitle="Manage district events, committees, campaigns, gallery archives, and constituency logins."
      >
        <div className="mb-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#056037]">
            msf Malappuram CMS
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold text-[#111827]">
            Sign in to your account
          </h2>
        </div>

        {isDefaultCreds && (
          <Card className="mb-5 gap-1 rounded-2xl border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 shadow-none">
            <p className="font-bold">Local Development Credentials</p>
            <p className="font-mono text-[11px]">
              Email: admin@msfmalappuram.org
              <br />
              Pass: MsfAdmin@2026
            </p>
            <p className="text-[11px] opacity-85">
              Configure <code>MSF_ADMIN_PASSWORD</code> and{" "}
              <code>AUTH_SECRET</code> in <code>.env.local</code> for production.
            </p>
          </Card>
        )}

        {loginError && (
          <Card
            role="alert"
            className="mb-4 gap-0 rounded-2xl border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 shadow-none"
          >
            {loginError}
          </Card>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label
              htmlFor="admin-login-email"
              className="text-xs font-bold text-slate-700"
            >
              Admin Email
            </Label>
            <Input
              id="admin-login-email"
              type="email"
              required
              autoComplete="username"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="mt-1.5 h-auto rounded-xl border-slate-300 px-3.5 py-2.5 text-sm focus-visible:border-[#056037]"
            />
          </div>

          <div>
            <Label
              htmlFor="admin-login-pass"
              className="text-xs font-bold text-slate-700"
            >
              Password
            </Label>
            <div className="relative mt-1.5">
              <Input
                id="admin-login-pass"
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="h-auto rounded-xl border-slate-300 py-2.5 pr-10 pl-3.5 text-sm focus-visible:border-[#056037]"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:bg-transparent hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            loading={loggingIn}
            disabled={loggingIn}
            className="h-auto w-full rounded-full bg-[#056037] px-6 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{loggingIn ? "Signing in..." : "Sign In to Dashboard"}</span>
          </Button>
        </form>
      </PortalLoginShell>
    );
  }

  const totalChartered =
    cms?.constituencies.reduce((s, c) => s + c.charteredUnits, 0) ?? 0;
  const totalPanchayathTarget =
    cms?.panchayaths.reduce((s, p) => s + p.targetUnits, 0) ?? 0;
  const totalConstTarget =
    cms?.constituencies.reduce((s, c) => s + c.targetUnits, 0) ?? 0;
  const totalTarget =
    totalPanchayathTarget > 0 ? totalPanchayathTarget : totalConstTarget;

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

  const pendingUnitConferences = (cms?.unitConferences ?? []).filter(
    (uc) => uc.reviewStatus === "pending",
  );
  const rejectedUnitConferences = (cms?.unitConferences ?? []).filter(
    (uc) => uc.reviewStatus === "rejected",
  );
  const approvedUnitConferences = (cms?.unitConferences ?? []).filter(
    isUnitConferenceApproved,
  );

  const unitPanchayathOptions = Array.from(
    new Set(
      approvedUnitConferences
        .filter(
          (uc) =>
            unitConstFilter === "all" ||
            uc.constituency.toLowerCase() === unitConstFilter.toLowerCase(),
        )
        .map((uc) => uc.panchayath?.trim())
        .filter((name): name is string => Boolean(name)),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const filteredUnitConferences = approvedUnitConferences.filter((uc) => {
    if (
      unitConstFilter !== "all" &&
      uc.constituency.toLowerCase() !== unitConstFilter.toLowerCase()
    ) {
      return false;
    }
    if (
      unitPanchayathFilter !== "all" &&
      (uc.panchayath || "").trim().toLowerCase() !==
        unitPanchayathFilter.toLowerCase()
    ) {
      return false;
    }
    const q = unitSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      uc.unitName.toLowerCase().includes(q) ||
      (uc.panchayath || "").toLowerCase().includes(q) ||
      uc.constituency.toLowerCase().includes(q) ||
      (uc.affiliationCode || "").toLowerCase().includes(q) ||
      uc.president.toLowerCase().includes(q) ||
      uc.secretary.toLowerCase().includes(q) ||
      (uc.treasurer || "").toLowerCase().includes(q)
    );
  });

  const handleBulkDownloadUnitAssets = async () => {
    if (!cms || filteredUnitConferences.length === 0) return;
    const toSlug = (val: string, fallback: string) =>
      val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || fallback;

    const constSlug =
      unitConstFilter === "all"
        ? "all-constituencies"
        : toSlug(unitConstFilter, "constituency");
    const panchSlug =
      unitPanchayathFilter === "all"
        ? ""
        : `-${toSlug(unitPanchayathFilter, "localbody")}`;
    const zipName = `msf-${constSlug}${panchSlug}-${bulkAssetKind}.zip`;

    setBulkUnitProgress({ done: 0, total: filteredUnitConferences.length });
    try {
      await bulkDownloadUnitAssetsZip(
        filteredUnitConferences,
        cms.unitTemplates,
        bulkAssetKind,
        zipName,
        (done, total) => setBulkUnitProgress({ done, total }),
      );
      setToast({
        kind: "ok",
        text: `Downloaded ${filteredUnitConferences.length} unit ${bulkAssetKind} archive (${zipName}).`,
      });
    } catch {
      setToast({
        kind: "err",
        text: "Could not build bulk unit assets zip archive.",
      });
    } finally {
      setBulkUnitProgress(null);
    }
  };

  interface TrackedDwcMemberRow {
    rowId: string;
    name: string;
    position: string;
    constituency: string;
    panchayath: string;
    unitName: string;
    phone?: string;
    source: "Constituency Setup" | "District Committee";
    jurisdictionKey: string;
    jurisdictionLabel: string;
    status: CampaignUnitStatus;
  }

  const chartedCampaigns: CampaignItem[] = cms?.campaigns ?? [];
  const activeCampaign: CampaignItem =
    chartedCampaigns.find((c) => c.id === activeCampaignId) ??
    chartedCampaigns[0] ?? {
      id: DISTRICT_UNIT_CAMPAIGN_ID,
      title: "District Unit Campaign",
      level: "unit",
      isOpen: true,
      trackingMode: "unit_conference",
      unitStatuses: {},
      createdAt: "",
    };

  const resolveJurisdictionForMember = (
    constituency: string,
    panchayath: string,
    unitName: string,
    campaign: CampaignItem,
  ): {
    status: CampaignUnitStatus;
    jurisdictionKey: string;
    jurisdictionLabel: string;
  } => {
    const cleanConst = constituency.trim();
    const cleanConstLower = cleanConst.toLowerCase();
    const cleanUnit = unitName.trim();
    const cleanUnitLower = cleanUnit.toLowerCase();

    const matchedWard =
      cleanUnitLower && !panchayath.trim()
        ? unitsWards.find(
            (w) =>
              w.constituencyName.trim().toLowerCase() === cleanConstLower &&
              w.wardName.trim().toLowerCase() === cleanUnitLower,
          )
        : undefined;
    const resolvedPan = (panchayath.trim() || matchedWard?.panchayathName || "").trim();
    const resolvedPanLower = resolvedPan.toLowerCase();

    if (campaign.level === "constituency") {
      const jurisdictionKey = `constituency::${cleanConstLower}`;
      const jurisdictionLabel = `${cleanConst} Constituency`;
      const manualStatus = campaign.unitStatuses?.[jurisdictionKey];
      if (manualStatus && campaign.trackingMode === "custom") {
        return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
      }

      const constRec = cms?.constituencies.find(
        (c) => c.name.trim().toLowerCase() === cleanConstLower,
      );
      if (
        constRec &&
        constRec.targetUnits > 0 &&
        constRec.charteredUnits >= constRec.targetUnits
      ) {
        return { status: "completed", jurisdictionKey, jurisdictionLabel };
      }
      if (manualStatus === "completed" || manualStatus === "scheduled") {
        return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
      }
      const hasScheduled = (cms?.upcomingEvents ?? []).some(
        (ev) =>
          ev.kind === "unit" &&
          (ev.constituency || "").trim().toLowerCase() === cleanConstLower,
      );
      return {
        status: hasScheduled ? "scheduled" : "pending",
        jurisdictionKey,
        jurisdictionLabel,
      };
    }

    if (campaign.level === "panchayath") {
      const jurisdictionKey = resolvedPanLower
        ? `panchayath::${cleanConstLower}::${resolvedPanLower}`
        : "";
      const jurisdictionLabel = resolvedPan
        ? `${resolvedPan} · ${cleanConst}`
        : `Panchayath Not Linked (${cleanConst})`;
      if (!jurisdictionKey) {
        return { status: "pending", jurisdictionKey, jurisdictionLabel };
      }

      const manualStatus = campaign.unitStatuses?.[jurisdictionKey];
      if (manualStatus && campaign.trackingMode === "custom") {
        return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
      }

      const panRec = cms?.panchayaths.find(
        (p) =>
          p.constituencyName.trim().toLowerCase() === cleanConstLower &&
          p.name.trim().toLowerCase() === resolvedPanLower,
      );
      if (
        panRec &&
        (panRec.status === "Completed" ||
          (panRec.targetUnits > 0 && panRec.formedUnits >= panRec.targetUnits))
      ) {
        return { status: "completed", jurisdictionKey, jurisdictionLabel };
      }
      if (manualStatus === "completed" || manualStatus === "scheduled") {
        return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
      }
      const hasScheduled = (cms?.upcomingEvents ?? []).some(
        (ev) =>
          ev.kind === "unit" &&
          (ev.constituency || "").trim().toLowerCase() === cleanConstLower &&
          (ev.panchayath || "").trim().toLowerCase() === resolvedPanLower,
      );
      return {
        status: hasScheduled ? "scheduled" : "pending",
        jurisdictionKey,
        jurisdictionLabel,
      };
    }

    // Default: Unit level
    const jurisdictionKey = cleanUnitLower
      ? `unit::${cleanConstLower}::${cleanUnitLower}`
      : "";
    const legacyKey = cleanUnitLower ? `${cleanConstLower}::${cleanUnitLower}` : "";
    const jurisdictionLabel = cleanUnit
      ? `${cleanUnit}${resolvedPan ? ` · ${resolvedPan}` : ""} (${cleanConst})`
      : `Unit Not Entered (${cleanConst})`;

    if (!cleanUnitLower) {
      return { status: "pending", jurisdictionKey, jurisdictionLabel };
    }

    const manualStatus =
      campaign.unitStatuses?.[jurisdictionKey] ??
      campaign.unitStatuses?.[legacyKey];
    if (manualStatus && campaign.trackingMode === "custom") {
      return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
    }

    const isConferenceCompleted = approvedUnitConferences.some(
      (uc) =>
        uc.constituency.trim().toLowerCase() === cleanConstLower &&
        uc.unitName.trim().toLowerCase() === cleanUnitLower &&
        (!resolvedPanLower ||
          !uc.panchayath ||
          uc.panchayath.trim().toLowerCase() === resolvedPanLower),
    );
    const isWardFormed = unitsWards.some(
      (w) =>
        w.constituencyName.trim().toLowerCase() === cleanConstLower &&
        w.wardName.trim().toLowerCase() === cleanUnitLower &&
        w.formed,
    );
    if (isConferenceCompleted || isWardFormed) {
      return { status: "completed", jurisdictionKey, jurisdictionLabel };
    }
    if (manualStatus === "completed" || manualStatus === "scheduled") {
      return { status: manualStatus, jurisdictionKey, jurisdictionLabel };
    }
    const isScheduled = (cms?.upcomingEvents ?? []).some(
      (ev) =>
        ev.kind === "unit" &&
        (ev.constituency || "").trim().toLowerCase() === cleanConstLower &&
        (ev.title.trim().toLowerCase() === cleanUnitLower ||
          ev.title.toLowerCase().includes(cleanUnitLower)),
    );
    return {
      status: isScheduled ? "scheduled" : "pending",
      jurisdictionKey,
      jurisdictionLabel,
    };
  };

  const trackedDwcMembers: TrackedDwcMemberRow[] = (() => {
    const rows: TrackedDwcMemberRow[] = [];
    const seen = new Set<string>();

    for (const acc of orgAccounts) {
      if (acc.role !== "constituency") continue;
      for (const nom of acc.committee?.districtWorkingMembers ?? []) {
        const key = `${acc.constituencyName.toLowerCase()}|${nom.name.trim().toLowerCase()}|${nom.unitName.trim().toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const resolved = resolveJurisdictionForMember(
          acc.constituencyName,
          nom.panchayath || "",
          nom.unitName || "",
          activeCampaign,
        );
        rows.push({
          rowId: `nom-${acc.constituencyId}-${rows.length}`,
          name: nom.name,
          position: nom.position || "District Working Committee Member",
          constituency: acc.constituencyName,
          panchayath: nom.panchayath || "",
          unitName: nom.unitName || "",
          phone: nom.phone,
          source: "Constituency Setup",
          jurisdictionKey: resolved.jurisdictionKey,
          jurisdictionLabel: resolved.jurisdictionLabel,
          status: resolved.status,
        });
      }
    }

    for (const m of cms?.committeeMembers ?? []) {
      if (m.level !== "district" && !m.higherPosition) continue;
      const pan = m.panchayath || "";
      const unit = m.unitName || "";
      const key = `${m.constituency.toLowerCase()}|${m.name.trim().toLowerCase()}|${unit.trim().toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const resolved = resolveJurisdictionForMember(
        m.constituency,
        pan,
        unit,
        activeCampaign,
      );
      rows.push({
        rowId: `cm-${m.id}`,
        name: m.name,
        position: m.higherPosition || m.role,
        constituency: m.constituency,
        panchayath: pan,
        unitName: unit,
        phone: m.phone,
        source: "District Committee",
        jurisdictionKey: resolved.jurisdictionKey,
        jurisdictionLabel: resolved.jurisdictionLabel,
        status: resolved.status,
      });
    }

    return rows;
  })();

  const resetCampaignForm = () => {
    setEditingCampaignId(null);
    setCampTitle("");
    setCampLevel("unit");
    setCampIsOpen(true);
    setCampDate("");
    setCampDesc("");
    setCampMode("unit_conference");
    setCampBannerDataUrl(undefined);
    setCampBannerPreview(undefined);
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campTitle.trim()) return;
    setCampSaving(true);
    try {
      const existing = editingCampaignId
        ? chartedCampaigns.find((c) => c.id === editingCampaignId)
        : undefined;
      const id = editingCampaignId || `camp-${Date.now()}`;
      const res = await postCms(
        "campaign",
        {
          id,
          title: campTitle.trim(),
          level: campLevel,
          isOpen: campIsOpen,
          targetDate: campDate.trim() || undefined,
          description: campDesc.trim() || undefined,
          bannerSrc:
            !campBannerDataUrl && campBannerPreview
              ? campBannerPreview
              : undefined,
          bannerDataUrl: campBannerDataUrl,
          trackingMode: campMode,
          unitStatuses: existing?.unitStatuses ?? {},
          createdAt: existing?.createdAt,
        },
        undefined,
        editingCampaignId
          ? `Updated campaign "${campTitle.trim()}".`
          : `Charted campaign "${campTitle.trim()}".`,
      );
      if (res) {
        setActiveCampaignId(id);
        resetCampaignForm();
      }
    } finally {
      setCampSaving(false);
    }
  };

  const handleUpdateCampaignJurisdictionStatus = async (
    campaign: CampaignItem,
    jurisdictionKey: string,
    status: CampaignUnitStatus,
  ) => {
    if (!jurisdictionKey) return;
    await postCms(
      "campaign",
      {
        ...campaign,
        unitStatuses: {
          ...(campaign.unitStatuses ?? {}),
          [jurisdictionKey]: status,
        },
      },
      undefined,
      `Marked jurisdiction status as ${status}.`,
    );
  };

  const downloadRemoteUnitPhoto = async (
    src: string,
    fileName: string,
    busyKey: string,
  ) => {
    setDownloadingUnitAsset(busyKey);
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error("Failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement("a");
      a.href = src;
      a.download = fileName;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setDownloadingUnitAsset(null);
    }
  };

  const handleReviewUnitConference = async (
    uc: UnitConferenceItem,
    decision: "approved" | "rejected",
  ) => {
    setReviewingUnitId(uc.id);
    try {
      await postCms(
        "reviewUnitConference",
        { id: uc.id, decision },
        undefined,
        decision === "approved"
          ? `Approved & registered "${uc.unitName}" (${uc.constituency}).`
          : `Rejected "${uc.unitName}" registration.`,
      );
    } finally {
      setReviewingUnitId(null);
    }
  };

  const navTabs: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "dashboard", label: "Analytics & Logs", icon: BarChart3 },
    { id: "public", label: "Home & District Feed", icon: Globe },
    { id: "circulars", label: "Circulars", icon: FileText },
    { id: "campaigns", label: "Campaigns", icon: Target },
    { id: "events", label: "Events", icon: Calendar },
    { id: "committee", label: "Committee", icon: Users },
    { id: "gallery", label: "Gallery", icon: Images },
    { id: "units", label: "Constituencies & Logins", icon: Building2 },
    {
      id: "unitAssets",
      label:
        pendingUnitConferences.length > 0
          ? `Units (${pendingUnitConferences.length} Pending)`
          : "Units",
      icon: Flag,
    },
  ];

  const activeTabMeta =
    navTabs.find((item) => item.id === tab) || navTabs[0];
  const profileInitial = (sessionEmail.trim()[0] || "A").toUpperCase();

  return (
    <div className="min-h-dvh bg-[#f2f4f3] px-3 py-4 text-[#111827] sm:px-6 lg:flex lg:gap-6 lg:px-7 lg:py-6">
      {/* Desktop Detached Floating Expandable Sidebar */}
      <aside
        className={`hidden lg:sticky lg:top-6 lg:flex lg:h-[calc(100dvh-3rem)] lg:shrink-0 lg:flex-col lg:justify-between lg:transition-[width] lg:duration-200 lg:ease-out ${
          sidebarExpanded ? "lg:w-[232px]" : "lg:w-[68px] lg:items-center"
        }`}
      >
        <div
          className={`flex flex-col gap-3.5 ${
            sidebarExpanded ? "w-full items-stretch" : "items-center"
          }`}
        >
          {/* Expand / Collapse Trigger Pill */}
          <div
            className={`flex rounded-full bg-white p-1.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${
              sidebarExpanded ? "items-center justify-between pl-3.5" : "justify-center"
            }`}
          >
            {sidebarExpanded && (
              <span className="truncate font-display text-xs font-bold tracking-tight text-[#111827]">
                Admin Menu
              </span>
            )}
            <button
              type="button"
              onClick={() => setSidebarExpanded((prev) => !prev)}
              title={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
              aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={sidebarExpanded}
              className="group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-emerald-50 hover:text-[#0d8251]"
            >
              {sidebarExpanded ? (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
              {!sidebarExpanded && (
                <span className="pointer-events-none absolute left-12 z-40 rounded-full bg-[#111827] px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  Expand Sidebar
                </span>
              )}
            </button>
          </div>

          {/* Group 1: Main Navigation Pill */}
          <nav
            aria-label="Admin sections"
            className={`flex flex-col gap-1.5 bg-white p-2 shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${
              sidebarExpanded ? "rounded-3xl" : "items-center rounded-full"
            }`}
          >
            {navTabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarExpanded ? undefined : item.label}
                  aria-label={item.label}
                  onClick={() => setTab(item.id)}
                  className={`group relative flex h-10 items-center rounded-full transition ${
                    sidebarExpanded
                      ? "w-full justify-start gap-2.5 px-3 text-left"
                      : "w-10 justify-center"
                  } ${
                    active
                      ? "bg-[#0d8251] text-white shadow-xs"
                      : "text-slate-500 hover:bg-emerald-50 hover:text-[#0d8251]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {sidebarExpanded ? (
                    <span className="truncate text-xs font-semibold">
                      {item.label}
                    </span>
                  ) : (
                    <span className="pointer-events-none absolute left-13 z-40 rounded-full bg-[#111827] px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Group 2: Public Site & Profile Pill */}
          <div
            className={`flex flex-col gap-1.5 bg-white p-2 shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${
              sidebarExpanded ? "rounded-3xl" : "items-center rounded-full"
            }`}
          >
            <Link
              href="/"
              title={sidebarExpanded ? undefined : "View Public Site"}
              aria-label="View Public Site"
              className={`group relative flex h-10 items-center rounded-full text-slate-500 transition hover:bg-emerald-50 hover:text-[#0d8251] ${
                sidebarExpanded
                  ? "w-full justify-start gap-2.5 px-3"
                  : "w-10 justify-center"
              }`}
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              {sidebarExpanded ? (
                <span className="truncate text-xs font-semibold">
                  View Public Site
                </span>
              ) : (
                <span className="pointer-events-none absolute left-13 z-40 rounded-full bg-[#111827] px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  View Public Site
                </span>
              )}
            </Link>

            <div
              title={sessionEmail || "Administrator"}
              className={`group relative flex h-10 items-center rounded-full ${
                sidebarExpanded
                  ? "w-full justify-start gap-2.5 bg-[#f6f8f7] px-2"
                  : "w-10 justify-center"
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f4ee] font-display text-sm font-bold text-[#0d8251] ring-1 ring-[#0d8251]/15">
                {profileInitial}
              </span>
              {sidebarExpanded ? (
                <div className="min-w-0 flex-1 pr-1">
                  <p className="truncate text-[11px] font-semibold text-[#111827]">
                    Administrator
                  </p>
                  <p className="truncate font-mono text-[9px] text-slate-400">
                    {sessionEmail || "admin"}
                  </p>
                </div>
              ) : (
                <span className="pointer-events-none absolute left-13 z-40 rounded-full bg-[#111827] px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  {sessionEmail || "Admin Profile"}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Group 3: Sign Out Pill */}
        <div
          className={`flex flex-col bg-white p-2 shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${
            sidebarExpanded ? "rounded-3xl" : "items-center rounded-full"
          }`}
        >
          <button
            type="button"
            title={sidebarExpanded ? undefined : "Sign Out"}
            aria-label="Sign Out"
            onClick={handleLogout}
            className={`group relative flex h-10 items-center rounded-full text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 ${
              sidebarExpanded
                ? "w-full justify-start gap-2.5 px-3 text-left"
                : "w-10 justify-center"
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {sidebarExpanded ? (
              <span className="truncate text-xs font-semibold">Sign Out</span>
            ) : (
              <span className="pointer-events-none absolute left-13 z-40 rounded-full bg-[#111827] px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                Sign Out
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Top Header & Collapsible Drawer */}
      <div className="mb-4 rounded-3xl bg-white p-3.5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8f4ee] font-display text-sm font-bold text-[#0d8251] ring-1 ring-[#0d8251]/15">
              {profileInitial}
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-[#111827]">
                {activeTabMeta.label}
              </p>
              <p className="truncate font-mono text-[10px] text-slate-400">
                msf Malappuram Admin
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="rounded-full border-slate-200 bg-[#f6f8f7] text-xs font-bold"
          >
            {sidebarOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </Button>
        </div>

        {sidebarOpen && (
          <div className="mt-3 space-y-3 border-t border-slate-100 pt-3">
            <nav aria-label="Mobile admin sections" className="grid grid-cols-2 gap-1.5">
              {navTabs.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-left text-[11px] font-bold transition ${
                      active
                        ? "bg-[#0d8251] text-white"
                        : "bg-[#f6f8f7] text-slate-700 hover:bg-emerald-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 rounded-full bg-white text-xs font-semibold"
              >
                <Link href="/">View Public Site</Link>
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleLogout}
                className="flex-1 rounded-full bg-[#0d8251] text-xs font-bold text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        {/* Top Greeting Bar */}
        <header className="mx-auto mb-5 flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-1 sm:mb-6">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl lg:text-[2.1rem]">
              {tab === "dashboard" ? (
                <>
                  Welcome Back,{" "}
                  <span className="font-normal text-slate-400">
                    msf DC Admin
                  </span>
                </>
              ) : (
                activeTabMeta.label
              )}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
              <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>2026–2027 Term</span>
            </span>
            <Button
              type="button"
              onClick={() => setTab("units")}
              className="h-auto rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111827] shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:bg-emerald-50 hover:text-[#0d8251]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Manage Units</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto max-w-[1360px]">
        {toast && (
          <Card
            role="status"
            className={`mb-6 flex-row items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold shadow-none ${
              toast.kind === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{toast.text}</span>
          </Card>
        )}

        {!cms ? (
          <p className="font-mono text-sm text-slate-500">
            Loading database snapshot...
          </p>
        ) : (
          <>
            {/* TAB 1: BENTO ANALYTICS & LOGS DASHBOARD */}
            {tab === "dashboard" && (() => {
              const muniCount = cms.panchayaths.filter(
                (p) => p.kind === "Municipality",
              ).length;
              const gramaCount = cms.panchayaths.filter(
                (p) => p.kind === "Grama Panchayath",
              ).length;
              const campaignPct =
                totalTarget > 0
                  ? Math.min(
                      100,
                      Math.round((totalChartered / totalTarget) * 1000) / 10,
                    )
                  : 0;
              const avatarMembers = cms.committeeMembers
                .filter((m) => m.photoSrc)
                .slice(0, 4);
              const remainingMembersCount = Math.max(
                0,
                cms.committeeMembers.length - avatarMembers.length,
              );

              return (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {/* LEFT COLUMN: Lush Green Hero Goal Card + Events Summary */}
                  <div className="flex flex-col gap-5 lg:col-span-3">
                    <Card className="gap-4 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="font-display text-base font-bold text-[#111827]">
                            Campaign Goal
                          </h2>
                          <p className="text-[11px] text-slate-500">
                            Total district unit target
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setTab("units")}
                          aria-label="Manage units"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#0d8251] hover:text-[#0d8251]"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Deep Emerald Gradient Feature Card */}
                      <div className="rounded-2xl bg-gradient-to-br from-[#0f8b56] via-[#0b7447] to-[#065131] p-4 text-white shadow-sm">
                        <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-emerald-100">
                          <span>msf MLP</span>
                          <Megaphone className="h-3.5 w-3.5 text-emerald-200" />
                        </div>
                        <p className="mt-2.5 text-[11px] text-emerald-100/80">
                          Units Formed
                        </p>
                        <p className="mt-0.5 font-display text-3xl font-extrabold tracking-tight">
                          {totalChartered}
                          <span className="ml-1.5 text-sm font-normal text-emerald-100/80">
                            / {totalTarget}
                          </span>
                        </p>
                        <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-emerald-100/90">
                          <span>{campaignPct}% Formed</span>
                          <span>GOAL 2026</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2 text-[11px]">
                        <div className="flex items-center gap-2 font-mono font-bold">
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            {trackedDwcMembers.filter((r) => r.status === "completed").length}
                          </span>
                          <span className="inline-flex items-center gap-1 text-blue-700">
                            <span className="h-2 w-2 rounded-full bg-blue-500" />
                            {trackedDwcMembers.filter((r) => r.status === "scheduled").length}
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-700">
                            <span className="h-2 w-2 rounded-full bg-rose-500" />
                            {trackedDwcMembers.filter((r) => r.status === "pending").length}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setTab("campaigns")}
                          className="font-semibold text-[#056037] hover:underline"
                        >
                          Open Campaigns
                        </button>
                      </div>
                    </Card>

                    <Card className="gap-2 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)]">
                      <span className="text-xs font-medium text-slate-500">
                        Events &amp; Approved Units
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-2xl font-extrabold text-[#111827]">
                          {cms.events.length + approvedUnitConferences.length}{" "}
                          <span className="text-sm font-semibold text-slate-400">
                            total
                          </span>
                        </p>
                        <span className="rounded-full bg-[#0d8251] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-white">
                          +{approvedUnitConferences.length} units
                        </span>
                      </div>
                      {pendingUnitConferences.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setTab("unitAssets")}
                          className="mt-1 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-left text-[11px] font-bold text-amber-900 transition hover:bg-amber-100"
                        >
                          <span>
                            {pendingUnitConferences.length} pending unit review
                          </span>
                          <span className="underline">Review</span>
                        </button>
                      )}
                    </Card>
                  </div>

                  {/* CENTER COLUMN: Diagonal Striped Capsule Engagement Bars */}
                  <Card className="gap-0 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)] lg:col-span-5">
                    <BentoEngagementBars
                      constituencies={cms.constituencies}
                      events={cms.events}
                      onOpenDetails={(target) => setTab(target)}
                    />
                  </Card>

                  {/* RIGHT COLUMN: Local Bodies Wave Chart */}
                  <Card className="justify-between gap-3 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)] lg:col-span-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-base font-bold text-[#111827]">
                          Local Bodies
                        </h2>
                        <p className="text-[11px] text-slate-500">
                          Active constituency coverage
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab("units")}
                        aria-label="Open constituencies & units"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#0d8251] hover:text-[#0d8251]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-center">
                      <p className="text-[11px] text-slate-400">
                        Total Registered
                      </p>
                      <p className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
                        {cms.panchayaths.length}
                        <span className="font-normal text-slate-400">
                          .{cms.constituencies.length}
                        </span>
                      </p>
                    </div>

                    <BentoWaveSparkline panchayaths={cms.panchayaths} />

                    <div className="grid grid-cols-2 gap-2 rounded-full bg-[#f4f6f5] p-1 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setTab("units")}
                        className="rounded-full bg-[#0d8251] py-2 text-center text-white shadow-2xs transition hover:bg-[#0b6f45]"
                      >
                        {muniCount} Municipal
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab("units")}
                        className="rounded-full py-2 text-center text-slate-700 transition hover:bg-white"
                      >
                        {gramaCount} Panchayath
                      </button>
                    </div>
                  </Card>

                  {/* BOTTOM LEFT: Recent Activity & Security Audit Logs */}
                  <Card className="gap-4 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)] lg:col-span-8">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-base font-bold text-[#111827]">
                          Recent Activity &amp; Audit History
                        </h2>
                        <p className="text-[11px] text-slate-500">
                          Authenticated CMS actions and portal events
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          disabled={cms.auditLogs.length === 0}
                          onClick={() =>
                            downloadCsvFile(
                              "msf-audit-logs.csv",
                              ["Date", "Entity", "Action", "Actor", "Detail"],
                              cms.auditLogs.map((log: AuditLogEntry) => [
                                log.createdAt,
                                log.entity,
                                log.action,
                                log.actor,
                                log.detail,
                              ]),
                            )
                          }
                          className="rounded-full bg-white text-[11px] font-bold"
                        >
                          <Download className="h-3 w-3" />
                          <span>Export CSV</span>
                        </Button>
                        <button
                          type="button"
                          onClick={() => setTab("units")}
                          aria-label="Inspect activity"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#0d8251] hover:text-[#0d8251]"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {cms.auditLogs.length === 0 ? (
                      <p className="rounded-2xl bg-[#f4f6f5] py-8 text-center font-mono text-xs text-slate-400">
                        No audit events logged yet.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="text-[11px] font-medium text-slate-400">
                            <tr className="border-b border-slate-100">
                              <th className="pb-2.5 pr-4 font-medium">Action</th>
                              <th className="pb-2.5 pr-4 font-medium">Date</th>
                              <th className="pb-2.5 pr-4 font-medium">Status</th>
                              <th className="pb-2.5 text-right font-medium">Detail</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100/80">
                            {cms.auditLogs.slice(0, 5).map((log: AuditLogEntry) => (
                              <tr key={log.id} className="group">
                                <td className="py-3 pr-4">
                                  <div className="flex items-center gap-2.5">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0d8251]">
                                      <ShieldCheck className="h-3.5 w-3.5" />
                                    </span>
                                    <div>
                                      <p className="font-bold text-[#111827]">
                                        {log.entity}
                                      </p>
                                      <p className="font-mono text-[10px] text-emerald-700">
                                        {log.action}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 pr-4 font-mono text-[11px] text-slate-500">
                                  {new Date(log.createdAt).toLocaleDateString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </td>
                                <td className="py-3 pr-4">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#0d8251]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#0d8251]" />
                                    Logged
                                  </span>
                                </td>
                                <td className="max-w-[220px] truncate py-3 text-right font-medium text-[#111827]">
                                  {log.detail}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </Card>

                  {/* BOTTOM RIGHT: Media & Overlapping Committee Stack */}
                  <Card className="justify-between gap-4 rounded-[28px] border-0 bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.035)] lg:col-span-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#111827]">
                          <Images className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="font-display text-base font-bold text-[#111827]">
                            Media &amp; Feed
                          </h2>
                          <p className="text-[11px] text-slate-500">
                            Gallery &amp; district posters
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
                        {cms.gallery.length + cms.feedPosts.length}
                        <span className="ml-1 text-lg font-normal text-slate-400">
                          items
                        </span>
                      </p>
                      <span className="rounded-full bg-[#0d8251] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        +{cms.galleryFolders.length} albums
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#f4f6f5] p-4">
                      <div className="space-y-2.5">
                        <div>
                          <p className="font-display text-xs font-bold text-[#111827]">
                            Committee Roster
                          </p>
                          <p className="text-[10.5px] text-slate-500">
                            Office bearers synced
                          </p>
                        </div>
                        <div className="flex items-center -space-x-2">
                          {avatarMembers.map((m) => (
                            <img
                              key={m.id}
                              src={m.photoSrc}
                              alt={m.name}
                              className="h-8 w-8 rounded-full border-2 border-white object-cover shadow-2xs"
                            />
                          ))}
                          {remainingMembersCount > 0 && (
                            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#0d8251] font-mono text-[10px] font-bold text-white shadow-2xs">
                              +{remainingMembersCount}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setTab("committee")}
                        aria-label="Manage committee"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-600 shadow-2xs transition hover:text-[#0d8251]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </Card>
                </div>
              );
            })()}

            {/* TAB 2: PUBLIC PAGE ABOUT & DISTRICT FEED POSTERS */}
            {tab === "public" && aboutForm && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* About Settings Form */}
                <Card className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-6">
                  <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                    <FileEdit className="h-5 w-5 text-[#056037]" />
                    <span>Hero Banner, CTAs &amp; About Section</span>
                  </h2>
                  <form onSubmit={handleSaveAbout} className="mt-5 space-y-4">
                    {/* Hero 3D Image & CTA Link Settings */}
                    <Card className="gap-3 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none">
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
                          <Label className="text-[11px] font-bold">
                            Hero Button Label
                          </Label>
                          <Input
                            type="text"
                            value={aboutForm.heroCtaLabel ?? "Unit Registration"}
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                heroCtaLabel: e.target.value,
                              })
                            }
                            placeholder="Unit Registration"
                            className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <Label className="text-[11px] font-bold">
                            Hero Button Link / Section
                          </Label>
                          <Input
                            type="text"
                            list="hero-link-targets"
                            value={aboutForm.heroCtaHref ?? "/units?report=1"}
                            onChange={(e) =>
                              setAboutForm({
                                ...aboutForm,
                                heroCtaHref: e.target.value,
                              })
                            }
                            placeholder="/units?report=1 or /units or #featured-events"
                            className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                        </div>
                        <div>
                          <Label className="text-[11px] font-bold">
                            Banner Bar Button Label
                          </Label>
                          <Input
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
                            className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <Label className="text-[11px] font-bold">
                            Banner Bar Button Link / Section
                          </Label>
                          <Input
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
                            className="mt-1 h-auto rounded-xl border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                        </div>
                      </div>
                      <datalist id="hero-link-targets">
                        <option value="/units?report=1" />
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
                    </Card>

                    <div>
                      <Label className="text-xs font-bold">
                        Eyebrow Label
                      </Label>
                      <Input
                        type="text"
                        required
                        value={aboutForm.eyebrow}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, eyebrow: e.target.value })
                        }
                        className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-bold">
                        About Headline
                      </Label>
                      <Input
                        type="text"
                        required
                        value={aboutForm.headline}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, headline: e.target.value })
                        }
                        className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-bold">
                        About Summary
                      </Label>
                      <Textarea
                        rows={4}
                        required
                        value={aboutForm.summary}
                        onChange={(e) =>
                          setAboutForm({ ...aboutForm, summary: e.target.value })
                        }
                        className="mt-1 rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 text-xs text-emerald-900">
                      <span className="font-semibold">Live Highlight Metrics:</span>{" "}
                      Constituencies, Active Units Formed, Unit Conferences, and the total unit target ({totalTarget} from Panchayath targets) update automatically from live database records.
                    </div>

                    <Button
                      type="submit"
                      loading={aboutSaving}
                      className="h-auto w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      Save Hero &amp; About
                    </Button>
                  </form>
                </Card>

                {/* District Feed Posters Upload */}
                <Card className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-6">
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
                        <Label className="text-xs font-bold">
                          Display Date (Applied to Batch)
                        </Label>
                        <Input
                          type="text"
                          required
                          value={feedTimestamp}
                          onChange={(e) => setFeedTimestamp(e.target.value)}
                          placeholder="14 December 2026"
                          className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-bold">
                          Location
                        </Label>
                        <Input
                          type="text"
                          value={feedLocation}
                          onChange={(e) => setFeedLocation(e.target.value)}
                          className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-bold">
                        Shared Caption / Prefix (Optional)
                      </Label>
                      <Input
                        type="text"
                        value={feedCaption}
                        onChange={(e) => setFeedCaption(e.target.value)}
                        placeholder="Leave empty to use filename / per-poster labels..."
                        className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <Label className="text-xs font-bold">
                        Instagram Post Link
                      </Label>
                      <Input
                        type="url"
                        value={feedUrl}
                        onChange={(e) => setFeedUrl(e.target.value)}
                        className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <Button
                      type="submit"
                      loading={Boolean(feedProgress)}
                      disabled={Boolean(feedProgress) || feedQueue.length === 0}
                      className="h-auto w-full rounded-full bg-[#0f172a] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
                    >
                      {feedProgress
                        ? `Uploading ${feedProgress.done} / ${feedProgress.total}...`
                        : feedQueue.length > 1
                          ? `Publish ${feedQueue.length} Posters to Home Feed`
                          : "Publish Poster to Home Feed"}
                    </Button>
                  </form>

                  {cms.feedPosts.length > 0 && (() => {
                    const visibleSelected = cms.feedPosts
                      .filter((p) => selectedFeedIds.includes(p.id))
                      .map((p) => p.id);
                    return (
                      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                        <SelectionActionBar
                          totalCount={cms.feedPosts.length}
                          selectedCount={visibleSelected.length}
                          busy={bulkDeletingKind === "feed"}
                          itemNoun="poster"
                          onSelectAll={() =>
                            setSelectedFeedIds(cms.feedPosts.map((p) => p.id))
                          }
                          onClear={() => setSelectedFeedIds([])}
                          onDeleteSelected={() =>
                            handleBulkDelete("feed", visibleSelected, () =>
                              setSelectedFeedIds([]),
                            )
                          }
                        />
                        <div className="grid max-h-80 grid-cols-3 gap-3 overflow-y-auto pr-1 sm:grid-cols-4">
                          {cms.feedPosts.map((p) => {
                            const isChecked = visibleSelected.includes(p.id);
                            return (
                              <div
                                key={p.id}
                                className={`group relative rounded-xl p-0.5 transition ${
                                  isChecked
                                    ? "ring-2 ring-[#056037] bg-emerald-50"
                                    : ""
                                }`}
                              >
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={isChecked}
                                  aria-label={`Select poster ${p.timestamp}`}
                                  onClick={() =>
                                    setSelectedFeedIds((prev) =>
                                      toggleSelectionId(prev, p.id),
                                    )
                                  }
                                  className={`absolute top-2 left-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-md border shadow-xs transition ${
                                    isChecked
                                      ? "border-[#056037] bg-[#056037] text-white"
                                      : "border-slate-300 bg-white/95 text-transparent hover:border-[#056037]"
                                  }`}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <img
                                  src={p.imageSrc}
                                  alt={p.imageAlt}
                                  onClick={() =>
                                    setSelectedFeedIds((prev) =>
                                      toggleSelectionId(prev, p.id),
                                    )
                                  }
                                  className="aspect-[4/5] w-full cursor-pointer rounded-xl object-cover"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon-xs"
                                  onClick={() =>
                                    deleteCms("feed", p.id, p.timestamp)
                                  }
                                  aria-label={`Remove poster ${p.timestamp}`}
                                  className="absolute top-2 right-2 rounded-full bg-rose-600 text-white opacity-90 hover:bg-rose-700 hover:opacity-100"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                                <p className="mt-1 truncate font-mono text-[10px] text-slate-500">
                                  {p.timestamp}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </Card>
              </div>
            )}

            {/* TAB 2B: CIRCULARS & OFFICIAL DOCUMENTS */}
            {tab === "circulars" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <Card className="gap-6 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-12">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                        <FileText className="h-5 w-5 text-[#056037]" />
                        <span>Circulars &amp; Official Documents</span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Upload official district circulars and dispatch them directly to Constituency and Panchayath (Local Body) admin dashboards.
                      </p>
                    </div>
                    {editingCircularId && (
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={resetCircularForm}
                        className="rounded-full text-xs font-semibold"
                      >
                        Cancel Edit
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <form
                      onSubmit={handleSaveCircular}
                      className="space-y-3.5 lg:col-span-5"
                    >
                      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
                        <label
                          htmlFor="circular-doc-file"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>
                            {circDocDataUrl
                              ? "Replace Uploaded Document"
                              : circExistingUrl
                                ? "Upload Replacement File"
                                : "Upload Document File"}
                          </span>
                        </label>
                        <input
                          id="circular-doc-file"
                          type="file"
                          accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain,image/*"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            if (f.size > 3.5 * 1024 * 1024) {
                              notify(
                                "err",
                                "Document must be 3.5 MB or smaller.",
                              );
                              e.target.value = "";
                              return;
                            }
                            const dataUrl = await fileToDataUrl(f);
                            const ext =
                              f.name.split(".").pop()?.toUpperCase() || "DOC";
                            const sizeLabel =
                              f.size < 1024 * 1024
                                ? `${Math.max(1, Math.round(f.size / 1024))} KB`
                                : `${(f.size / (1024 * 1024)).toFixed(1)} MB`;
                            setCircDocDataUrl(dataUrl);
                            setCircFileName(f.name);
                            setCircFileType(ext);
                            setCircFileSizeLabel(sizeLabel);
                            e.target.value = "";
                          }}
                          className="sr-only"
                        />
                        <p className="mt-2 text-[11px] text-slate-500">
                          Supports PDF, DOC, DOCX, XLS, XLSX, TXT, or Image (max 3.5 MB).
                        </p>
                        {(circFileName || circExistingUrl) && (
                          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs">
                            <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-[#056037]">
                              <FileText className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">
                                {circFileName || "Existing document attached"}
                              </span>
                            </span>
                            {circFileSizeLabel && (
                              <span className="shrink-0 font-mono text-[10px] text-emerald-700">
                                {circFileSizeLabel}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div>
                        <Label className="text-xs font-bold">
                          Circular Title *
                        </Label>
                        <Input
                          type="text"
                          required
                          value={circTitle}
                          onChange={(e) => setCircTitle(e.target.value)}
                          placeholder="e.g. Unit Conference Guidelines 2026"
                          className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <Label className="text-xs font-bold">
                            Send To Dashboard *
                          </Label>
                          <select
                            value={circAudience}
                            onChange={(e) =>
                              setCircAudience(
                                e.target.value as
                                  | "both"
                                  | "constituency"
                                  | "localbody",
                              )
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                          >
                            <option value="both">
                              Both Constituency &amp; Panchayath
                            </option>
                            <option value="constituency">
                              Constituency Dashboards Only
                            </option>
                            <option value="localbody">
                              Panchayath / Municipal Dashboards Only
                            </option>
                          </select>
                        </div>

                        <div>
                          <Label className="text-xs font-bold">
                            Target Constituency
                          </Label>
                          <select
                            value={circConstId}
                            onChange={(e) => setCircConstId(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                          >
                            <option value="all">All 16 Constituencies</option>
                            {cms.constituencies.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name} Only
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <Label className="text-xs font-bold">
                            Ref / Circular No.
                          </Label>
                          <Input
                            type="text"
                            value={circRef}
                            onChange={(e) => setCircRef(e.target.value)}
                            placeholder="MSF/MLP/01"
                            className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 font-mono text-xs"
                          />
                        </div>
                        <div>
                          <Label className="text-xs font-bold">Category</Label>
                          <Input
                            type="text"
                            list="circular-category-presets"
                            value={circCategory}
                            onChange={(e) => setCircCategory(e.target.value)}
                            placeholder="General"
                            className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                          />
                          <datalist id="circular-category-presets">
                            <option value="General" />
                            <option value="Unit Campaign" />
                            <option value="Campus" />
                            <option value="Haritha" />
                            <option value="Higher Secondary" />
                          </datalist>
                        </div>
                        <div>
                          <Label className="text-xs font-bold">
                            Issued Date *
                          </Label>
                          <Input
                            type="text"
                            required
                            value={circDate}
                            onChange={(e) => setCircDate(e.target.value)}
                            placeholder="15 Dec 2026"
                            className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs font-bold">
                          Short Description (Optional)
                        </Label>
                        <Textarea
                          rows={2}
                          value={circDesc}
                          onChange={(e) => setCircDesc(e.target.value)}
                          placeholder="Brief summary of instructions or applicability..."
                          className="mt-1 rounded-xl border-slate-300 px-3.5 py-2 text-xs"
                        />
                      </div>

                      <Button
                        type="submit"
                        loading={circSaving}
                        disabled={circSaving}
                        className="h-auto w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                      >
                        <Upload className="h-4 w-4" />
                        <span>
                          {circSaving
                            ? "Sending Circular..."
                            : editingCircularId
                              ? "Update Circular"
                              : "Send Circular to Dashboard(s)"}
                        </span>
                      </Button>
                    </form>

                    <div className="space-y-3 lg:col-span-7">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-lg font-bold text-[#111827]">
                          Published Circulars ({cms.circulars?.length ?? 0})
                        </h3>
                      </div>

                      {(cms.circulars?.length ?? 0) === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-xs text-slate-500">
                          No circulars uploaded yet. Upload your first PDF or document using the form.
                        </div>
                      ) : (
                        <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
                          {(cms.circulars ?? []).map((item: CircularItem) => (
                            <div
                              key={item.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <Badge className="rounded-full bg-[#e8f4ee] px-2 py-0.5 font-mono text-[10px] font-bold text-[#056037] hover:bg-[#e8f4ee]">
                                    {item.fileType || "DOC"}
                                  </Badge>
                                  <Badge
                                    variant="outline"
                                    className="rounded-full border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700"
                                  >
                                    {item.targetAudience === "constituency"
                                      ? "Constituency Only"
                                      : item.targetAudience === "localbody"
                                        ? "Panchayath Only"
                                        : "Constituency & Panchayath"}
                                    {item.targetConstituencyId &&
                                    item.targetConstituencyId !== "all"
                                      ? ` · ${item.targetConstituencyName || item.targetConstituencyId}`
                                      : ""}
                                  </Badge>
                                  {item.refNumber && (
                                    <span className="font-mono text-[10px] font-semibold text-[#1d56d4]">
                                      {item.refNumber}
                                    </span>
                                  )}
                                  <span className="font-mono text-[10px] text-slate-400">
                                    · {item.issuedDate}
                                  </span>
                                </div>
                                <p className="mt-1 truncate font-display text-sm font-bold text-[#111827]">
                                  {item.title}
                                </p>
                                <p className="truncate font-mono text-[11px] text-slate-500">
                                  {item.fileName}
                                  {item.fileSizeLabel
                                    ? ` · ${item.fileSizeLabel}`
                                    : ""}
                                </p>
                              </div>

                              <div className="flex shrink-0 items-center gap-1.5">
                                <Button
                                  asChild
                                  variant="outline"
                                  size="xs"
                                  className="rounded-full bg-white text-[11px] font-semibold"
                                >
                                  <a
                                    href={item.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <Download className="h-3 w-3" />
                                    <span>View</span>
                                  </a>
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-xs"
                                  aria-label={`Edit ${item.title}`}
                                  onClick={() => {
                                    setEditingCircularId(item.id);
                                    setCircTitle(item.title);
                                    setCircRef(item.refNumber || "");
                                    setCircCategory(item.category || "General");
                                    setCircAudience(
                                      item.targetAudience || "both",
                                    );
                                    setCircConstId(
                                      item.targetConstituencyId || "all",
                                    );
                                    setCircDate(item.issuedDate);
                                    setCircDesc(item.description || "");
                                    setCircExistingUrl(item.fileUrl);
                                    setCircFileName(item.fileName);
                                    setCircFileType(item.fileType);
                                    setCircFileSizeLabel(
                                      item.fileSizeLabel || "",
                                    );
                                    setCircDocDataUrl(undefined);
                                  }}
                                  className="rounded-full bg-white text-slate-600 hover:text-[#056037]"
                                >
                                  <Pencil className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Delete ${item.title}`}
                                  onClick={() =>
                                    deleteCms("circular", item.id, item.title)
                                  }
                                  className="rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* TAB: CAMPAIGNS (SEPARATE SECTION FOR 3-LEVEL CAMPAIGNS + DWC TRACKER) */}
            {tab === "campaigns" && (() => {
              const openCampaignsCount = chartedCampaigns.filter(
                (c) => c.isOpen !== false,
              ).length;
              const scopedRows = trackedDwcMembers.filter(
                (r) =>
                  campConstFilter === "all" ||
                  r.constituency.toLowerCase() ===
                    campConstFilter.toLowerCase(),
              );
              const greenCount = scopedRows.filter(
                (r) => r.status === "completed",
              ).length;
              const blueCount = scopedRows.filter(
                (r) => r.status === "scheduled",
              ).length;
              const redCount = scopedRows.filter(
                (r) => r.status === "pending",
              ).length;
              const visibleRows = scopedRows.filter(
                (r) =>
                  campStatusFilter === "all" || r.status === campStatusFilter,
              );

              return (
                <div className="space-y-8">
                  {/* Top Summary Metrics */}
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Total Campaigns
                      </span>
                      <p className="font-display text-3xl font-extrabold text-[#111827]">
                        {chartedCampaigns.length}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Unit, Panchayath &amp; Constituency
                      </p>
                    </Card>

                    <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Open Campaigns
                      </span>
                      <p className="font-display text-3xl font-extrabold text-[#056037]">
                        {openCampaignsCount}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Live on public /campaigns page
                      </p>
                    </Card>

                    <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Selected Campaign Level
                      </span>
                      <p className="font-display text-lg font-extrabold text-[#111827]">
                        {activeCampaign.level === "constituency"
                          ? "Constituency Level"
                          : activeCampaign.level === "panchayath"
                            ? "Panchayath / Municipal"
                            : "Unit Level"}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {activeCampaign.title}
                      </p>
                    </Card>

                    <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        DWC Jurisdictions
                      </span>
                      <div className="flex items-center gap-2.5 pt-1 font-mono text-sm font-bold">
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                          {greenCount}
                        </span>
                        <span className="inline-flex items-center gap-1 text-blue-700">
                          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                          {blueCount}
                        </span>
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                          {redCount}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Done · Scheduled · Not Done
                      </p>
                    </Card>
                  </div>

                  {/* Create / Edit Campaign + Campaigns List */}
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <Card className="gap-4 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-5">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold">
                          <Target className="h-5 w-5 text-[#056037]" />
                          <span>
                            {editingCampaignId
                              ? "Edit Campaign"
                              : "Chart New Campaign"}
                          </span>
                        </h2>
                        {editingCampaignId && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={resetCampaignForm}
                            className="rounded-full text-xs text-slate-500"
                          >
                            Cancel Edit
                          </Button>
                        )}
                      </div>

                      <form onSubmit={handleSaveCampaign} className="space-y-3.5">
                        {/* Banner Image Upload */}
                        <div className="space-y-1.5">
                          <Label className="text-xs font-bold">
                            Campaign Banner Image
                          </Label>
                          {campBannerDataUrl || campBannerPreview ? (
                            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                              <img
                                src={campBannerDataUrl || campBannerPreview}
                                alt="Campaign banner preview"
                                className="aspect-[16/9] w-full object-cover"
                              />
                              <Button
                                type="button"
                                size="xs"
                                variant="secondary"
                                onClick={() => {
                                  setCampBannerDataUrl(undefined);
                                  setCampBannerPreview(undefined);
                                }}
                                className="absolute top-2 right-2 rounded-full bg-white/90 text-[11px] font-bold text-slate-800 shadow-xs"
                              >
                                <X className="h-3 w-3" />
                                <span>Remove</span>
                              </Button>
                            </div>
                          ) : null}
                          <div className="flex items-center gap-2">
                            <Label
                              htmlFor="adm-camp-banner-file"
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                            >
                              <Upload className="h-3.5 w-3.5 text-[#056037]" />
                              <span>
                                {campBannerDataUrl || campBannerPreview
                                  ? "Replace Banner Image"
                                  : "Upload Banner Image"}
                              </span>
                            </Label>
                            <input
                              id="adm-camp-banner-file"
                              type="file"
                              accept="image/*"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const dataUrl = await fileToDataUrl(f);
                                setCampBannerDataUrl(dataUrl);
                                e.target.value = "";
                              }}
                              className="sr-only"
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-xs font-bold">
                            Campaign Title *
                          </Label>
                          <Input
                            type="text"
                            required
                            value={campTitle}
                            onChange={(e) => setCampTitle(e.target.value)}
                            placeholder="e.g. Campus Membership Drive 2026"
                            className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs font-bold">
                              Campaign Level *
                            </Label>
                            <select
                              value={campLevel}
                              onChange={(e) =>
                                setCampLevel(e.target.value as CampaignLevel)
                              }
                              aria-label="Campaign Level"
                              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                            >
                              <option value="unit">Unit Level</option>
                              <option value="panchayath">
                                Panchayath / Municipal Level
                              </option>
                              <option value="constituency">
                                Constituency Level
                              </option>
                            </select>
                          </div>

                          <div>
                            <Label className="text-xs font-bold">
                              Campaign Status
                            </Label>
                            <select
                              value={campIsOpen ? "open" : "closed"}
                              onChange={(e) =>
                                setCampIsOpen(e.target.value === "open")
                              }
                              aria-label="Campaign Status"
                              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                            >
                              <option value="open">Open Campaign</option>
                              <option value="closed">
                                Completed / Closed
                              </option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs font-bold">
                              Target Date (Optional)
                            </Label>
                            <Input
                              type="date"
                              value={campDate}
                              onChange={(e) => setCampDate(e.target.value)}
                              className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                            />
                          </div>

                          <div>
                            <Label className="text-xs font-bold">
                              Tracking Source
                            </Label>
                            <select
                              value={campMode}
                              onChange={(e) =>
                                setCampMode(
                                  e.target.value as
                                    | "unit_conference"
                                    | "custom",
                                )
                              }
                              aria-label="Tracking Source"
                              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                            >
                              <option value="unit_conference">
                                Auto Sync Unit Conferences
                              </option>
                              <option value="custom">
                                Custom Campaign Tracker
                              </option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <Label className="text-xs font-bold">
                            Description (Optional)
                          </Label>
                          <Textarea
                            rows={2}
                            value={campDesc}
                            onChange={(e) => setCampDesc(e.target.value)}
                            placeholder="Objectives & action points..."
                            className="mt-1 rounded-xl border-slate-300 px-3.5 py-2 text-xs"
                          />
                        </div>

                        <Button
                          type="submit"
                          loading={campSaving}
                          disabled={campSaving}
                          className="h-auto w-full rounded-full bg-[#056037] py-2.5 text-xs font-bold text-white hover:bg-[#044d2c]"
                        >
                          {campSaving
                            ? "Saving Campaign..."
                            : editingCampaignId
                              ? "Update Campaign"
                              : "Publish & Chart Campaign"}
                        </Button>
                      </form>
                    </Card>

                    <Card className="gap-4 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="font-display text-xl font-bold">
                            District Campaigns ({chartedCampaigns.length})
                          </h2>
                          <p className="text-xs text-slate-500">
                            Click any campaign to inspect DWC members&apos; jurisdiction completion below or edit its banner &amp; level.
                          </p>
                        </div>
                        <Link
                          href="/campaigns"
                          target="_blank"
                          className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <span>View /campaigns</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>

                      <div className="space-y-3">
                        {chartedCampaigns.map((camp) => {
                          const isSelected = activeCampaign.id === camp.id;
                          const isCoreDistrictCampaign =
                            camp.id === DISTRICT_UNIT_CAMPAIGN_ID;
                          const lvlLabel =
                            camp.level === "constituency"
                              ? "Constituency Level"
                              : camp.level === "panchayath"
                                ? "Panchayath / Municipal Level"
                                : "Unit Level";

                          return (
                            <div
                              key={camp.id}
                              className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
                                isSelected
                                  ? "border-[#056037] bg-emerald-50/40"
                                  : "border-slate-200 bg-slate-50/60"
                              }`}
                            >
                              <div className="flex min-w-0 items-start gap-3">
                                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                                  {camp.bannerSrc ? (
                                    <img
                                      src={camp.bannerSrc}
                                      alt={camp.title}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-[#056037] text-white">
                                      <Megaphone className="h-5 w-5 text-[#f5cf00]" />
                                    </div>
                                  )}
                                </div>

                                <div className="min-w-0 space-y-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge
                                      className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                                        camp.isOpen !== false
                                          ? "bg-[#056037] text-white hover:bg-[#056037]"
                                          : "bg-slate-600 text-white hover:bg-slate-600"
                                      }`}
                                    >
                                      {camp.isOpen !== false
                                        ? "Open Campaign"
                                        : "Closed"}
                                    </Badge>
                                    <Badge className="rounded-full bg-white px-2 py-0.5 font-mono text-[9.5px] font-bold text-slate-700 hover:bg-white">
                                      {lvlLabel}
                                    </Badge>
                                    {camp.targetDate && (
                                      <span className="font-mono text-[10px] text-slate-500">
                                        {camp.targetDate}
                                      </span>
                                    )}
                                  </div>
                                  <h3 className="truncate font-display text-base font-bold text-[#111827]">
                                    {camp.title}
                                  </h3>
                                  {camp.description && (
                                    <p className="line-clamp-1 text-xs text-slate-600">
                                      {camp.description}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5">
                                <Button
                                  type="button"
                                  size="xs"
                                  variant={isSelected ? "default" : "outline"}
                                  onClick={() => setActiveCampaignId(camp.id)}
                                  className={
                                    isSelected
                                      ? "rounded-full bg-[#056037] text-white hover:bg-[#044d2c]"
                                      : "rounded-full bg-white"
                                  }
                                >
                                  {isSelected ? "Tracking" : "Track DWC"}
                                </Button>
                                <Button
                                  type="button"
                                  size="icon-xs"
                                  variant="outline"
                                  aria-label={`Edit ${camp.title}`}
                                  onClick={() => {
                                    setEditingCampaignId(camp.id);
                                    setCampTitle(camp.title);
                                    setCampLevel(camp.level);
                                    setCampIsOpen(camp.isOpen !== false);
                                    setCampDate(camp.targetDate || "");
                                    setCampDesc(camp.description || "");
                                    setCampMode(camp.trackingMode);
                                    setCampBannerPreview(camp.bannerSrc);
                                    setCampBannerDataUrl(undefined);
                                  }}
                                  className="rounded-full bg-white text-slate-600 hover:text-[#056037]"
                                >
                                  <Pencil className="h-3 w-3" />
                                </Button>
                                {!isCoreDistrictCampaign && (
                                  <Button
                                    type="button"
                                    size="icon-xs"
                                    variant="ghost"
                                    aria-label={`Delete ${camp.title}`}
                                    onClick={() => {
                                      if (activeCampaignId === camp.id) {
                                        setActiveCampaignId(
                                          DISTRICT_UNIT_CAMPAIGN_ID,
                                        );
                                      }
                                      void deleteCms(
                                        "campaign",
                                        camp.id,
                                        camp.title,
                                      );
                                    }}
                                    className="rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  </div>

                  {/* DWC Members Jurisdiction Tracker for Selected Campaign */}
                  <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                            <ShieldCheck className="h-5 w-5 text-[#056037]" />
                            <span>
                              DWC Member Jurisdiction Status ·{" "}
                              {activeCampaign.title}
                            </span>
                          </h2>
                          <Badge className="rounded-full bg-slate-900 font-mono text-[10px] text-white">
                            {activeCampaign.level === "constituency"
                              ? "Constituency Level"
                              : activeCampaign.level === "panchayath"
                                ? "Panchayath / Municipal Level"
                                : "Unit Level"}
                          </Badge>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Checking{" "}
                          {activeCampaign.level === "constituency"
                            ? "Constituency"
                            : activeCampaign.level === "panchayath"
                              ? "Panchayath / Municipal"
                              : "Unit"}{" "}
                          completion across all District Working Committee &amp; higher position members:{" "}
                          <span className="font-semibold text-emerald-700">
                            Green = Completed
                          </span>
                          ,{" "}
                          <span className="font-semibold text-blue-700">
                            Blue = Scheduled
                          </span>
                          ,{" "}
                          <span className="font-semibold text-rose-700">
                            Red = Not Completed
                          </span>
                          .
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={activeCampaignId}
                          onChange={(e) => setActiveCampaignId(e.target.value)}
                          aria-label="Select campaign for DWC jurisdiction status"
                          className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold"
                        >
                          {chartedCampaigns.map((campaign) => (
                            <option key={campaign.id} value={campaign.id}>
                              {campaign.title}{campaign.isOpen ? " · Open" : " · Closed"}
                            </option>
                          ))}
                        </select>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setDwcAddOpen(true)}
                          className="rounded-full bg-[#056037] text-xs font-bold text-white hover:bg-[#044c2c]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add DWC Member
                        </Button>
                        <select
                          value={campConstFilter}
                          onChange={(e) => setCampConstFilter(e.target.value)}
                          aria-label="Filter tracker by constituency"
                          className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold"
                        >
                          <option value="all">All 16 Constituencies</option>
                          {cms.constituencies.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={visibleRows.length === 0}
                          onClick={() =>
                            downloadCsvFile(
                              `${slugifyFilename(activeCampaign.title, "campaign")}-dwc-status.csv`,
                              [
                                "Member Name",
                                "Position",
                                "Source",
                                "Constituency",
                                "Panchayath / Municipality",
                                "Unit Name",
                                "Jurisdiction Checked",
                                "Status",
                                "Phone",
                              ],
                              visibleRows.map((r) => [
                                r.name,
                                r.position,
                                r.source,
                                r.constituency,
                                r.panchayath,
                                r.unitName,
                                r.jurisdictionLabel,
                                r.status === "completed"
                                  ? "Completed"
                                  : r.status === "scheduled"
                                    ? "Scheduled"
                                    : "Not Completed",
                                r.phone || "",
                              ]),
                            )
                          }
                          className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-bold"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download CSV</span>
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-y border-slate-100 py-3">
                      <button
                        type="button"
                        onClick={() => setCampStatusFilter("all")}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                          campStatusFilter === "all"
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        All ({scopedRows.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setCampStatusFilter("completed")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                          campStatusFilter === "completed"
                            ? "bg-emerald-600 text-white"
                            : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        }`}
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            campStatusFilter === "completed"
                              ? "bg-white"
                              : "bg-emerald-500"
                          }`}
                        />
                        <span>Completed ({greenCount})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCampStatusFilter("scheduled")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                          campStatusFilter === "scheduled"
                            ? "bg-blue-600 text-white"
                            : "bg-blue-50 text-blue-800 hover:bg-blue-100"
                        }`}
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            campStatusFilter === "scheduled"
                              ? "bg-white"
                              : "bg-blue-500"
                          }`}
                        />
                        <span>Scheduled ({blueCount})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCampStatusFilter("pending")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                          campStatusFilter === "pending"
                            ? "bg-rose-600 text-white"
                            : "bg-rose-50 text-rose-800 hover:bg-rose-100"
                        }`}
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            campStatusFilter === "pending"
                              ? "bg-white"
                              : "bg-rose-500"
                          }`}
                        />
                        <span>Not Completed ({redCount})</span>
                      </button>
                    </div>

                    {visibleRows.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500">
                        {trackedDwcMembers.length === 0
                          ? "No District Working Committee or higher position members added yet. Add them in Constituency Setup or the Committee tab."
                          : "No members match the selected status or constituency filter."}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {visibleRows.map((row) => {
                          const indicator =
                            row.status === "completed"
                              ? {
                                  dot: "bg-emerald-500",
                                  pill: "border-emerald-200 bg-emerald-50 text-emerald-800",
                                  card: "border-emerald-200/80 bg-emerald-50/25",
                                  label: "Completed",
                                }
                              : row.status === "scheduled"
                                ? {
                                    dot: "bg-blue-500",
                                    pill: "border-blue-200 bg-blue-50 text-blue-800",
                                    card: "border-blue-200/80 bg-blue-50/25",
                                    label: "Scheduled",
                                  }
                                : {
                                    dot: "bg-rose-500",
                                    pill: "border-rose-200 bg-rose-50 text-rose-800",
                                    card: "border-rose-200/80 bg-rose-50/25",
                                    label: row.jurisdictionKey
                                      ? "Not Completed"
                                      : "Jurisdiction Missing",
                                  };

                          return (
                            <div
                              key={row.rowId}
                              className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 ${indicator.card}`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0 space-y-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge className="bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#111827] hover:bg-white">
                                      {row.position}
                                    </Badge>
                                    <span className="font-mono text-[10px] text-slate-400">
                                      {row.source}
                                    </span>
                                  </div>
                                  <p className="truncate font-display text-base font-bold text-[#111827]">
                                    {row.name}
                                  </p>
                                  <p className="truncate text-xs text-slate-600">
                                    <strong className="font-semibold text-[#111827]">
                                      {row.jurisdictionLabel}
                                    </strong>
                                  </p>
                                </div>

                                <span
                                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold ${indicator.pill}`}
                                >
                                  <span
                                    className={`h-2.5 w-2.5 rounded-full ${indicator.dot}`}
                                  />
                                  <span>{indicator.label}</span>
                                </span>
                              </div>

                              {row.jurisdictionKey && (
                                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                                  <span className="font-mono text-[10px] text-slate-500">
                                    Mark jurisdiction status:
                                  </span>
                                  <div className="flex items-center gap-1">
                                    {(
                                      [
                                        {
                                          val: "completed",
                                          text: "Done",
                                          cls: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
                                          dot: "bg-emerald-500",
                                        },
                                        {
                                          val: "scheduled",
                                          text: "Scheduled",
                                          cls: "border-blue-300 bg-blue-50 text-blue-800 hover:bg-blue-100",
                                          dot: "bg-blue-500",
                                        },
                                        {
                                          val: "pending",
                                          text: "Not Done",
                                          cls: "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100",
                                          dot: "bg-rose-500",
                                        },
                                      ] as const
                                    ).map((opt) => (
                                      <button
                                        key={opt.val}
                                        type="button"
                                        onClick={() =>
                                          handleUpdateCampaignJurisdictionStatus(
                                            activeCampaign,
                                            row.jurisdictionKey,
                                            opt.val,
                                          )
                                        }
                                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold transition ${
                                          row.status === opt.val
                                            ? opt.cls
                                            : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                                        }`}
                                      >
                                        <span
                                          className={`h-1.5 w-1.5 rounded-full ${opt.dot}`}
                                        />
                                        <span>{opt.text}</span>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </Card>
                </div>
              );
            })()}

            {/* TAB 3: EVENTS MANAGER */}
            {tab === "events" && (
              <div className="space-y-8">
                {/* Upcoming Events Scheduler Card */}
                <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                        <CalendarPlus className="h-5 w-5 text-[#056037]" />
                        <span>
                          Scheduled Upcoming Events (
                          {cms.upcomingEvents?.length ?? 0})
                        </span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        District events scheduled here and Unit Conferences scheduled by Constituencies &amp; Panchayaths appear live in Upcoming Events on the Home page.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={(cms.upcomingEvents?.length ?? 0) === 0}
                        onClick={() =>
                          downloadCsvFile(
                            "msf-upcoming-events-schedule.csv",
                            [
                              "Type",
                              "Title",
                              "Date",
                              "Time",
                              "Venue",
                              "Ward No",
                              "Panchayath",
                              "Constituency",
                              "Organizer",
                            ],
                            (cms.upcomingEvents ?? []).map((u) => [
                              u.kind === "unit"
                                ? "Unit Conference"
                                : "District Event",
                              u.title,
                              u.date,
                              u.time || "",
                              u.venue,
                              u.wardNo || "",
                              u.panchayath || "",
                              u.constituency || "",
                              u.organizerLabel,
                            ]),
                          )
                        }
                        className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-bold"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download CSV</span>
                      </Button>
                      <Button
                        type="button"
                        onClick={() => {
                          setEditingUpcomingId(null);
                          setUpEvTitle("");
                          setUpEvDate("");
                          setUpEvTime("10:00 AM");
                          setUpEvVenue("");
                          setUpEvLocationLink("");
                          setUpEvOrganizer("msf Malappuram District Committee");
                          setUpEvDesc("");
                          setUpEvPosterData(undefined);
                          setUpEvPosterSrc("");
                          setScheduleEventOpen(true);
                        }}
                        className="h-auto rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0a7f4b]"
                      >
                        <CalendarPlus className="h-4 w-4" />
                        <span>Schedule an event</span>
                      </Button>
                    </div>
                  </div>

                  {(cms.upcomingEvents?.length ?? 0) === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                      No upcoming events or unit conferences scheduled yet. Click &ldquo;Schedule an event&rdquo; to publish one to the Home page.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {(cms.upcomingEvents ?? []).map(
                        (item: UpcomingScheduleItem) => (
                          <div
                            key={item.id}
                            className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge
                                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                                    item.kind === "unit"
                                      ? "bg-amber-100 text-amber-900 hover:bg-amber-100"
                                      : "bg-[#e8f4ee] text-[#056037] hover:bg-[#e8f4ee]"
                                  }`}
                                >
                                  {item.kind === "unit"
                                    ? "Unit Conference"
                                    : "District Event"}
                                </Badge>
                                <span className="font-mono text-[10.5px] font-semibold text-slate-700">
                                  {item.date}
                                </span>
                                {item.time && (
                                  <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-slate-500">
                                    <Clock className="h-2.5 w-2.5" />
                                    {item.time}
                                  </span>
                                )}
                              </div>
                              <p className="truncate font-display text-sm font-bold text-[#111827]">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-slate-600">
                                {item.venue}
                                {item.panchayath ? ` · ${item.panchayath}` : ""}
                                {item.constituency
                                  ? ` · ${item.constituency}`
                                  : ""}
                              </p>
                              <p className="truncate font-mono text-[10px] text-slate-400">
                                {item.organizerLabel}
                              </p>
                              {item.kind !== "unit" &&
                                isScheduledEventPassed(item.date, item.time) && (
                                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                                    <Button
                                      type="button"
                                      size="xs"
                                      onClick={() => {
                                        setEditingEventId(null);
                                        setCompletingUpcomingId(item.id);
                                        setEvTitle(item.title);
                                        setEvDate(item.date);
                                        setEvVenue(item.venue);
                                        setEvSubtitle(item.description || "");
                                        setEvOverview(item.description || "");
                                        setEvImageSrc(item.posterSrc || "");
                                        setEvPhotoData(undefined);
                                        setEvExtraPhotos([]);
                                        document
                                          .getElementById("create-event-card")
                                          ?.scrollIntoView({ behavior: "smooth" });
                                      }}
                                      className="rounded-full bg-[#056037] text-[10.5px] font-bold text-white hover:bg-[#044d2b]"
                                    >
                                      Completed
                                    </Button>
                                    <Button
                                      type="button"
                                      size="xs"
                                      variant="outline"
                                      onClick={() => {
                                        setEditingUpcomingId(item.id);
                                        setUpEvTitle(item.title);
                                        setUpEvDate(toDateInputValue(item.date));
                                        setUpEvTime(item.time || "");
                                        setUpEvVenue(item.venue);
                                        setUpEvLocationLink(item.locationLink || "");
                                        setUpEvOrganizer(
                                          item.organizerLabel ||
                                            "msf Malappuram District Committee",
                                        );
                                        setUpEvDesc(item.description || "");
                                        setUpEvPosterSrc(item.posterSrc || "");
                                        setUpEvPosterData(undefined);
                                        setScheduleEventOpen(true);
                                      }}
                                      className="rounded-full border-amber-300 bg-amber-50 text-[10.5px] font-bold text-amber-900 hover:bg-amber-100"
                                    >
                                      Rescheduled
                                    </Button>
                                  </div>
                                )}
                            </div>

                            {item.posterSrc && (
                              <img
                                src={item.posterSrc}
                                alt={`${item.title} poster`}
                                className="h-20 w-16 shrink-0 rounded-xl object-cover"
                                loading="lazy"
                              />
                            )}

                            <div className="flex shrink-0 items-center gap-1">
                              {item.kind !== "unit" && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Edit ${item.title}`}
                                  onClick={() => {
                                    setEditingUpcomingId(item.id);
                                    setUpEvTitle(item.title);
                                    setUpEvDate(toDateInputValue(item.date));
                                    setUpEvTime(item.time || "");
                                    setUpEvVenue(item.venue);
                                    setUpEvLocationLink(item.locationLink || "");
                                    setUpEvOrganizer(
                                      item.organizerLabel ||
                                        "msf Malappuram District Committee",
                                    );
                                    setUpEvDesc(item.description || "");
                                    setUpEvPosterSrc(item.posterSrc || "");
                                    setUpEvPosterData(undefined);
                                    setScheduleEventOpen(true);
                                  }}
                                  className="shrink-0 rounded-full text-slate-500 hover:bg-emerald-50 hover:text-[#056037]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </Button>
                              )}
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Remove ${item.title}`}
                                onClick={() =>
                                  deleteCms(
                                    "upcomingEvent",
                                    item.id,
                                    item.title,
                                  )
                                }
                                className="shrink-0 rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </Card>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <Card className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold">
                      {editingEventId ? "Edit Event" : "Create Event & Report"}
                    </h2>
                    {editingEventId && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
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
                      </Button>
                    )}
                  </div>

                  <form onSubmit={handleSaveEvent} className="space-y-3.5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <label
                          htmlFor="ev-file"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-4 py-2 text-xs font-bold text-white"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>
                            {evPhotoData
                              ? "Cover Photo Ready ✓"
                              : evImageSrc
                                ? "Change Cover Photo"
                                : "Upload Event Cover Photo"}
                          </span>
                        </label>
                        {(evPhotoData || evImageSrc) && (
                          <img
                            src={evPhotoData || evImageSrc}
                            alt="Event cover preview"
                            className="h-10 w-16 rounded-lg border border-slate-200 object-cover"
                          />
                        )}
                      </div>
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

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor="ev-extra-files"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Multiple Event Images</span>
                        </label>
                        {evExtraPhotos.length > 0 && (
                          <span className="font-mono text-[11px] text-slate-500">
                            {evExtraPhotos.length} image(s)
                          </span>
                        )}
                      </div>
                      <input
                        id="ev-extra-files"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={async (e) => {
                          const files = Array.from(e.target.files ?? []);
                          if (files.length === 0) return;
                          const converted = await Promise.all(
                            files.map(async (f) => {
                              const dataUrl = await fileToDataUrl(f);
                              return { src: dataUrl, dataUrl };
                            }),
                          );
                          setEvExtraPhotos((prev) => [...prev, ...converted]);
                          e.target.value = "";
                        }}
                        className="sr-only"
                      />
                      {evExtraPhotos.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {evExtraPhotos.map((p, idx) => (
                            <div
                              key={`${p.id || "new"}-${idx}`}
                              className="relative h-14 w-20 overflow-hidden rounded-lg border border-slate-200"
                            >
                              <img
                                src={p.src}
                                alt={`Event photo ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setEvExtraPhotos((prev) =>
                                    prev.filter((_, i) => i !== idx),
                                  )
                                }
                                aria-label="Remove event image"
                                className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/70 text-[10px] text-white hover:bg-black"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <Input
                      type="text"
                      required
                      value={evTitle}
                      onChange={(e) => setEvTitle(e.target.value)}
                      placeholder="Event Title (e.g., EDUCATION CONCLAVE)"
                      className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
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
                      <Input
                        type="text"
                        value={evTag}
                        onChange={(e) => setEvTag(e.target.value)}
                        placeholder="Badge tag"
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <Input
                        type="text"
                        value={evDate}
                        onChange={(e) => setEvDate(e.target.value)}
                        placeholder="Date"
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                      />
                      <Input
                        type="text"
                        value={evVenue}
                        onChange={(e) => setEvVenue(e.target.value)}
                        placeholder="Venue"
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                      />
                      <Input
                        type="text"
                        value={evAttendance}
                        onChange={(e) => setEvAttendance(e.target.value)}
                        placeholder="500+ Students"
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>

                    <Textarea
                      rows={2}
                      required
                      value={evSubtitle}
                      onChange={(e) => setEvSubtitle(e.target.value)}
                      placeholder="Short card summary..."
                      className="rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <Textarea
                      rows={3}
                      value={evOverview}
                      onChange={(e) => setEvOverview(e.target.value)}
                      placeholder="Full Event Report overview..."
                      className="rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <Textarea
                      rows={3}
                      value={evOutcomes}
                      onChange={(e) => setEvOutcomes(e.target.value)}
                      placeholder="Key outcomes (one per line)..."
                      className="rounded-xl border-slate-300 px-3.5 py-2 font-mono text-xs"
                    />

                    <Input
                      type="text"
                      value={evCoordinator}
                      onChange={(e) => setEvCoordinator(e.target.value)}
                      placeholder="Coordinator Desk"
                      className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-xs"
                    />

                    <Button
                      type="submit"
                      loading={eventSaving}
                      className="h-auto w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      {editingEventId
                        ? "Update Event"
                        : "Publish to Home & Events Page"}
                    </Button>
                  </form>
                </Card>

                <section className="space-y-3 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold">
                      Published Events ({cms.events.length})
                    </h2>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      disabled={cms.events.length === 0}
                      onClick={() =>
                        downloadCsvFile(
                          "msf-published-events-report.csv",
                          [
                            "Title",
                            "Category",
                            "Wing",
                            "Date",
                            "Venue",
                            "Attendance",
                            "Coordinator",
                            "Overview",
                          ],
                          cms.events.map((ev) => [
                            ev.title,
                            ev.category,
                            ev.wing,
                            ev.date,
                            ev.venue,
                            ev.attendance,
                            ev.report?.coordinator || "",
                            ev.report?.overview || ev.subtitle,
                          ]),
                        )
                      }
                      className="rounded-full bg-white text-xs font-bold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Report CSV</span>
                    </Button>
                  </div>
                  {cms.events.map((ev) => (
                    <Card
                      key={ev.id}
                      className="flex-row flex-wrap items-center justify-between gap-4 rounded-2xl border-slate-200 bg-white p-4 shadow-none"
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
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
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
                            setEvImageSrc(ev.imageSrc || "");
                            setEvPhotoData(undefined);
                            setEvExtraPhotos(
                              (ev.photos ?? [])
                                .filter((p) => p.src && p.src !== ev.imageSrc)
                                .map((p) => ({ id: p.id, src: p.src })),
                            );
                          }}
                          className="h-auto rounded-full border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          onClick={() => deleteCms("event", ev.id, ev.title)}
                          className="rounded-full border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </section>
                </div>
              </div>
            )}

            {/* TAB 4: COMMITTEE MANAGER */}
            {tab === "committee" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <Card className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none lg:col-span-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold">
                      {editingMemberId
                        ? "Edit Committee Member"
                        : "Add Committee Member"}
                    </h2>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={handleResetCommittee}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset Roster</span>
                    </Button>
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
                              name: mName || "msf",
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
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() =>
                                setMCropModalSrc(mRawPhoto || mPhotoPreview || null)
                              }
                              className="h-auto rounded-full border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-slate-500 hover:bg-slate-50"
                            >
                              <Crop className="h-3.5 w-3.5" />
                              <span>Adjust Crop</span>
                            </Button>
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

                    <Input
                      type="text"
                      required
                      value={mName}
                      onChange={(e) => setMName(e.target.value)}
                      placeholder="Full Name"
                      className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                    />

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <Input
                          type="text"
                          required
                          list="cms-role-presets"
                          value={mRole}
                          onChange={(e) => {
                            const role = e.target.value;
                            setMRole(role);
                            if (!SUB_COMMITTEE_ROLES.includes(role as (typeof SUB_COMMITTEE_ROLES)[number])) {
                              setMSubCommitteeName("");
                            }
                          }}
                          placeholder="Role"
                          className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                        />
                        <datalist id="cms-role-presets">
                          <option value="District President" />
                          <option value="District General Secretary" />
                          <option value="District Treasurer" />
                          <option value="District Vice President" />
                          <option value="District Joint Secretary" />
                          {SUB_COMMITTEE_ROLES.map((role) => (
                            <option key={role} value={role} />
                          ))}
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

                    {SUB_COMMITTEE_ROLES.includes(mRole as (typeof SUB_COMMITTEE_ROLES)[number]) && (
                      <select
                        required
                        value={mSubCommitteeName}
                        onChange={(e) => setMSubCommitteeName(e.target.value)}
                        aria-label="Subcommittee name"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="">Select Sub-committee</option>
                        {SUB_COMMITTEE_NAMES.map((name) => (
                          <option key={name} value={name}>{name}</option>
                        ))}
                      </select>
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        value={mConstituency}
                        onChange={(e) => {
                          setMConstituency(e.target.value);
                          setMPanchayath("");
                          setMUnitName("");
                        }}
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
                          setMBlood(e.target.value as BloodGroup | "")
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="">Blood Group (Optional)</option>
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                    </div>

                    {(() => {
                      const normConst = mConstituency.trim().toLowerCase();
                      const selectedConstRec = cms.constituencies.find(
                        (c) => c.name.trim().toLowerCase() === normConst,
                      );
                      const matchedPanchayaths = cms.panchayaths.filter(
                        (p) =>
                          p.constituencyName.trim().toLowerCase() ===
                            normConst ||
                          (selectedConstRec &&
                            p.constituencyId === selectedConstRec.id),
                      );
                      const normPan = mPanchayath.trim().toLowerCase();
                      const unitMap = new Map<string, string>();
                      for (const w of unitsWards) {
                        const sameConst =
                          w.constituencyName.trim().toLowerCase() ===
                            normConst ||
                          (selectedConstRec &&
                            w.constituencyId === selectedConstRec.id);
                        const samePan =
                          !normPan ||
                          w.panchayathName.trim().toLowerCase() === normPan;
                        if (sameConst && samePan && w.wardName.trim()) {
                          const key = w.wardName.trim().toLowerCase();
                          if (!unitMap.has(key)) {
                            unitMap.set(key, w.wardName.trim());
                          }
                        }
                      }
                      for (const uc of cms.unitConferences ?? []) {
                        const sameConst =
                          uc.constituency.trim().toLowerCase() === normConst;
                        const samePan =
                          !normPan ||
                          (uc.panchayath || "").trim().toLowerCase() === normPan;
                        if (sameConst && samePan && uc.unitName.trim()) {
                          const key = uc.unitName.trim().toLowerCase();
                          if (!unitMap.has(key)) {
                            unitMap.set(key, uc.unitName.trim());
                          }
                        }
                      }
                      const matchedUnits = Array.from(unitMap.values()).sort(
                        (a, b) => a.localeCompare(b),
                      );
                      const panExistsInList = matchedPanchayaths.some(
                        (p) => p.name.trim().toLowerCase() === normPan,
                      );
                      const unitExistsInList = matchedUnits.some(
                        (u) => u.trim().toLowerCase() === mUnitName.trim().toLowerCase(),
                      );

                      return (
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            {matchedPanchayaths.length > 0 && (
                              <select
                                value={panExistsInList ? mPanchayath : "__custom__"}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  if (val === "__custom__") {
                                    setMPanchayath("");
                                  } else {
                                    setMPanchayath(val);
                                    setMUnitName("");
                                  }
                                }}
                                aria-label="Select Panchayath / Municipality"
                                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                              >
                                <option value="__custom__">
                                  Select Panchayath / Municipality ({matchedPanchayaths.length}) or type below
                                </option>
                                {matchedPanchayaths.map((p) => (
                                  <option key={p.id} value={p.name}>
                                    {p.name} ({p.kind})
                                  </option>
                                ))}
                              </select>
                            )}
                            {(!panExistsInList || matchedPanchayaths.length === 0) && (
                              <Input
                                type="text"
                                value={mPanchayath}
                                onChange={(e) => setMPanchayath(e.target.value)}
                                placeholder={
                                  matchedPanchayaths.length > 0
                                    ? "Or type custom Panchayath / Municipality"
                                    : "Panchayath / Municipality"
                                }
                                className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                              />
                            )}
                          </div>

                          <div className="space-y-1.5">
                            {matchedUnits.length > 0 && (
                              <select
                                value={
                                  unitExistsInList ? mUnitName : "__custom__"
                                }
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setMUnitName(val === "__custom__" ? "" : val);
                                }}
                                aria-label="Select Unit Name"
                                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                              >
                                <option value="__custom__">
                                  Select Unit ({matchedUnits.length}) or type below
                                </option>
                                {matchedUnits.map((unit) => (
                                  <option key={unit} value={unit}>
                                    {unit}
                                  </option>
                                ))}
                              </select>
                            )}
                            {(!unitExistsInList || matchedUnits.length === 0) && (
                              <Input
                                type="text"
                                value={mUnitName}
                                onChange={(e) => setMUnitName(e.target.value)}
                                placeholder={
                                  matchedUnits.length > 0
                                    ? "Or type custom Unit Name (auto-added)"
                                    : "Unit Name (auto-added)"
                                }
                                className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                              />
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {mLevel === "district" && (
                      <select
                        value={mHigherPosition}
                        onChange={(e) => setMHigherPosition(e.target.value)}
                        aria-label="Working or Higher Committee Position"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="">Select committee role (Optional)</option>
                        {HIGHER_COMMITTEE_POSITIONS.map((pos) => (
                          <option key={pos} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <Input
                        type="tel"
                        required
                        value={mPhone}
                        onChange={(e) => setMPhone(e.target.value)}
                        placeholder="+91 98470 00000"
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                      />
                      <Input
                        type="email"
                        required={mLevel === "district"}
                        value={mEmail}
                        onChange={(e) => setMEmail(e.target.value)}
                        placeholder={
                          mLevel === "district"
                            ? "email@msfmalappuram.org"
                            : "Email ID (Optional)"
                        }
                        className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    {mLevel === "district" && (
                      <div className="grid grid-cols-2 gap-2.5">
                        <Input
                          type="url"
                          value={mInsta}
                          onChange={(e) => setMInsta(e.target.value)}
                          placeholder="Instagram URL"
                          className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                        />
                        <Input
                          type="url"
                          value={mFb}
                          onChange={(e) => setMFb(e.target.value)}
                          placeholder="Facebook URL"
                          className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    )}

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

                    <Button
                      type="submit"
                      loading={memberSaving}
                      className="h-auto w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                    >
                      {editingMemberId ? "Update Member" : "Save Member & QR ID"}
                    </Button>
                  </form>
                </Card>

                <section className="space-y-3 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold">
                      Committee Directory ({filteredMembers.length})
                    </h2>
                    <div className="flex flex-wrap items-center gap-2">
                      <Input
                        type="search"
                        value={memberSearch}
                        onChange={(e) => setMemberSearch(e.target.value)}
                        placeholder="Filter members..."
                        className="h-auto w-auto rounded-full border-slate-300 px-4 py-1.5 text-xs"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        disabled={filteredMembers.length === 0}
                        onClick={() =>
                          downloadCsvFile(
                            "msf-committee-directory.csv",
                            [
                              "Name",
                              "Role",
                              "Level",
                              "Constituency",
                              "Panchayath",
                              "Unit Name",
                              "Higher Position",
                              "Phone",
                              "Email",
                              "Blood Group",
                              "QR Code ID",
                            ],
                            filteredMembers.map((m) => [
                              m.name,
                              m.role,
                              m.level,
                              m.constituency,
                              m.panchayath || "",
                              m.unitName || "",
                              m.higherPosition || "",
                              m.phone || "",
                              m.email || "",
                              m.bloodGroup || "",
                              m.qrCodeId,
                            ]),
                          )
                        }
                        className="rounded-full bg-white text-xs font-bold"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download CSV</span>
                      </Button>
                    </div>
                  </div>
                  <Card className="gap-0 rounded-2xl border-emerald-100 bg-emerald-50/40 p-4 shadow-none">
                    <div className="mb-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        Public committee display order
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        Drag members into position or assign order numbers, then save each group.
                      </p>
                    </div>
                    <div className="grid gap-4 xl:grid-cols-2">
                      {([
                        ["vicePresident", "Vice Presidents"],
                        ["jointSecretary", "Joint Secretaries"],
                      ] as const).map(([group, title]) => {
                        const groupMembers = getCommitteeDisplayMembers(
                          cms?.committeeMembers ?? [],
                          group,
                          committeeOrderDrafts,
                        );
                        return (
                          <div key={group} className="rounded-xl border border-slate-200 bg-white p-3">
                            <div className="mb-2 flex items-center justify-between gap-2">
                              <h4 className="text-sm font-bold text-slate-800">{title}</h4>
                              <Button
                                type="button"
                                size="xs"
                                disabled={savingCommitteeOrder || groupMembers.length === 0}
                                onClick={() => void handleSaveCommitteePositions(group)}
                                className="rounded-full bg-[#056037] px-3 text-[11px] font-bold text-white hover:bg-[#0a7f4b]"
                              >
                                Save order
                              </Button>
                            </div>
                            <div className="space-y-1.5">
                              {groupMembers.map((member, index) => (
                                <div
                                  key={member.id}
                                  draggable
                                  onDragStart={(event) => {
                                    event.dataTransfer.setData("text/plain", member.id);
                                    setDraggedCommitteeMemberId(member.id);
                                  }}
                                  onDragOver={(event) => event.preventDefault()}
                                  onDrop={(event) => {
                                    event.preventDefault();
                                    handleCommitteePositionDrop(group, member.id);
                                  }}
                                  onDragEnd={() => setDraggedCommitteeMemberId(null)}
                                  className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${draggedCommitteeMemberId === member.id ? "border-[#056037] bg-emerald-50 opacity-60" : "border-slate-200 bg-white"}`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="cursor-grab select-none text-lg leading-none text-slate-400 active:cursor-grabbing"
                                  >
                                    ⋮⋮
                                  </span>
                                  <span className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-700">
                                    {member.name}
                                  </span>
                                  <Input
                                    type="number"
                                    min={1}
                                    aria-label={`${member.name} display position`}
                                    value={committeeOrderDrafts[member.id] ?? String(index + 1)}
                                    onChange={(event) =>
                                      setCommitteeOrderDrafts((previous) => ({
                                        ...previous,
                                        [member.id]: event.target.value,
                                      }))
                                    }
                                    className="h-8 w-16 rounded-lg border-slate-300 px-2 text-center text-xs"
                                  />
                                </div>
                              ))}
                              {groupMembers.length === 0 && (
                                <p className="py-3 text-center text-xs text-slate-400">No members in this group.</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                  <div className="max-h-[700px] space-y-2.5 overflow-y-auto pr-1">
                    {filteredMembers.map((m) => (
                      <Card
                        key={m.id}
                        className="flex-row flex-wrap items-center justify-between gap-3 rounded-2xl border-slate-200 bg-white p-3 shadow-none"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                            <MemberPortrait member={m} />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold">
                              {m.name}{" "}
                              {m.bloodGroup ? (
                                <Badge className="ml-1 bg-rose-100 px-1.5 py-0 font-mono text-[10px] font-bold text-rose-700 hover:bg-rose-100">
                                  <Droplet className="h-2.5 w-2.5" />
                                  {m.bloodGroup}
                                </Badge>
                              ) : null}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {m.role} · {m.constituency}
                              {m.unitName ? ` · Unit: ${m.unitName}` : ""}
                              {m.panchayath ? ` (${m.panchayath})` : ""} ·{" "}
                              <span className="font-mono">{m.qrCodeId}</span>
                            </p>
                            {m.higherPosition && (
                              <Badge className="mt-1 bg-emerald-50 px-2 py-0 font-mono text-[9.5px] font-bold text-[#056037] hover:bg-emerald-50">
                                {m.higherPosition}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => {
                              setEditingMemberId(m.id);
                              setMName(m.name);
                              setMRole(m.role);
                              setMLevel(m.level);
                              setMConstituency(m.constituency);
                              setMPanchayath(m.panchayath || "");
                              setMUnitName(m.unitName || "");
                              setMHigherPosition(m.higherPosition || "");
                              setMSubCommitteeName(m.subCommitteeName || "");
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
                            className="h-auto rounded-full border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-100"
                          >
                            Edit
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            onClick={() => handleDeleteMember(m.id, m.name)}
                            className="h-7 w-7 rounded-full border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 5: GALLERY MANAGER (FOLDERS & BULK UPLOADS) */}
            {tab === "gallery" && (() => {
              const folders = cms.galleryFolders ?? [];
              const activeFolder =
                folders.find((f) => f.id === selectedFolderId) ?? folders[0] ?? null;
              const folderPhotos = activeFolder
                ? cms.gallery.filter(
                    (p) =>
                      p.folderId === activeFolder.id ||
                      (!p.folderId &&
                        p.album.toLowerCase() === activeFolder.name.toLowerCase()),
                  )
                : cms.gallery;

              return (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left: Create Folder + Bulk Upload Inside Selected Folder */}
                  <div className="space-y-6 lg:col-span-5">
                    <Card
                  id="create-event-card"
                  className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none"
                >
                      <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold">
                        <FolderPlus className="h-5 w-5 text-[#056037]" />
                        <span>{editingFolderId ? "Edit Gallery Folder / Event" : "1. Create Gallery Folder / Event"}</span>
                      </h2>
                      <form onSubmit={handleCreateFolder} className="mt-4 space-y-3">
                        <Input
                          type="text"
                          required
                          value={folderName}
                          onChange={(e) => setFolderName(e.target.value)}
                          placeholder="Folder or Event Name (e.g. District Conclave 2026)"
                          className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            type="text"
                            value={folderLocation}
                            onChange={(e) => setFolderLocation(e.target.value)}
                            placeholder="Location"
                            className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                          />
                          <Input
                            type="text"
                            value={folderDate}
                            onChange={(e) => setFolderDate(e.target.value)}
                            placeholder="Date (e.g. Dec 2026)"
                            className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                        <Input
                          type="text"
                          value={folderDesc}
                          onChange={(e) => setFolderDesc(e.target.value)}
                          placeholder="Short description (optional)"
                          className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-xs"
                        />
                        <div className="rounded-xl border border-slate-300 bg-white p-2.5">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-slate-600">
                              Connect to Events (Optional)
                            </span>
                            {folderEventIds.length > 0 && (
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                {folderEventIds.length} selected
                              </span>
                            )}
                          </div>
                          {cms.events.length === 0 ? (
                            <p className="text-[11px] text-slate-400">
                              No events available yet.
                            </p>
                          ) : (
                            <div className="max-h-32 space-y-1 overflow-y-auto pr-1">
                              {cms.events.map((event) => {
                                const checked = folderEventIds.includes(event.id);
                                return (
                                  <label
                                    key={event.id}
                                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setFolderEventIds((prev) =>
                                            prev.includes(event.id)
                                              ? prev
                                              : [...prev, event.id],
                                          );
                                        } else {
                                          setFolderEventIds((prev) =>
                                            prev.filter((id) => id !== event.id),
                                          );
                                        }
                                      }}
                                      className="h-3.5 w-3.5 rounded border-slate-300 text-[#056037] focus:ring-[#056037]"
                                    />
                                    <span className="truncate">{event.title}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {editingFolderId && (
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                setEditingFolderId(null);
                                setFolderName("");
                                setFolderLocation("Malappuram");
                                setFolderDate("Dec 2026");
                                setFolderDesc("");
                                setFolderEventIds([]);
                              }}
                              className="h-auto flex-1 rounded-full px-4 py-2.5 text-xs font-bold"
                            >
                              Cancel
                            </Button>
                          )}
                          <Button
                            type="submit"
                            loading={folderSaving}
                            className="h-auto flex-1 rounded-full bg-[#161616] px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                          >
                            {editingFolderId ? "Save Folder Changes" : "Create Folder"}
                          </Button>
                        </div>
                      </form>
                    </Card>

                    <Card
                  id="create-event-card"
                  className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none"
                >
                      <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold">
                        <FolderOpen className="h-5 w-5 text-[#1453d4]" />
                        <span>2. Upload Photos Inside Folder</span>
                      </h2>

                      {folders.length === 0 ? (
                        <Card className="mt-4 gap-0 rounded-2xl border-dashed border-slate-300 bg-slate-50 p-5 text-center text-xs text-slate-600 shadow-none">
                          Create your first folder / event above to upload organized photos inside it.
                        </Card>
                      ) : (
                        <form onSubmit={handleSaveGallery} className="mt-4 space-y-3.5">
                          <div>
                            <Label className="text-[11px] font-bold text-slate-600">
                              Destination Folder
                            </Label>
                            <select
                              value={activeFolder?.id || ""}
                              onChange={(e) => {
                                const nextId = e.target.value;
                                setSelectedFolderId(nextId);
                                setSelectedGalleryIds([]);
                                const found = folders.find((f) => f.id === nextId);
                                if (found) {
                                  setGalLocation(found.location || "Malappuram");
                                  setGalDate(found.date || "Dec 2026");
                                }
                              }}
                              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                            >
                              {folders.map((f) => (
                                <option key={f.id} value={f.id}>
                                  {f.name} ({f.date || "2026"})
                                </option>
                              ))}
                            </select>
                          </div>

                          <BulkImageDropzone
                            queue={galQueue}
                            onChangeQueue={setGalQueue}
                            progress={galProgress}
                            chooseLabel="Select Photos for Folder"
                            hint={`Photos will upload inside "${activeFolder?.name}".`}
                            aspectClass="aspect-[4/3]"
                            labelPlaceholder="Photo caption / title"
                          />

                          <Input
                            type="text"
                            value={galTitle}
                            onChange={(e) => setGalTitle(e.target.value)}
                            placeholder="Shared Title Prefix (optional)"
                            className="h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
                          />

                          <div className="grid grid-cols-2 gap-2">
                            <Input
                              type="text"
                              value={galLocation}
                              onChange={(e) => setGalLocation(e.target.value)}
                              placeholder="Location"
                              className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                            />
                            <Input
                              type="text"
                              value={galDate}
                              onChange={(e) => setGalDate(e.target.value)}
                              placeholder="Date"
                              className="h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                            />
                          </div>

                          <Button
                            type="submit"
                            loading={Boolean(galProgress)}
                            disabled={
                              Boolean(galProgress) ||
                              galQueue.length === 0 ||
                              !activeFolder
                            }
                            className="h-auto w-full rounded-full bg-[#056037] px-5 py-3 text-sm font-bold text-white hover:bg-[#0a7f4b]"
                          >
                            {galProgress
                              ? `Uploading ${galProgress.done} / ${galProgress.total}...`
                              : galQueue.length > 1
                                ? `Upload ${galQueue.length} Photos to ${activeFolder?.name}`
                                : `Add Photo to ${activeFolder?.name}`}
                          </Button>
                        </form>
                      )}
                    </Card>
                  </div>

                  {/* Right: Folder Cards & Organized Photos */}
                  <div className="space-y-6 lg:col-span-7">
                    <Card
                  id="create-event-card"
                  className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none"
                >
                      <h2 className="mb-4 font-display text-2xl font-bold">
                        Event Folders ({folders.length})
                      </h2>

                      {folders.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          No folders yet. Create one on the left to begin organizing.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {folders.map((folder) => {
                            const count = cms.gallery.filter(
                              (p) =>
                                p.folderId === folder.id ||
                                (!p.folderId &&
                                  p.album.toLowerCase() ===
                                    folder.name.toLowerCase()),
                            ).length;
                            const isSelected = activeFolder?.id === folder.id;
                            return (
                              <Card
                                key={folder.id}
                                className={`flex-row items-center justify-between gap-3 rounded-2xl p-3 shadow-none transition ${
                                  isSelected
                                    ? "border-[#056037] bg-emerald-50/60"
                                    : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedFolderId(folder.id);
                                    setSelectedGalleryIds([]);
                                    setGalLocation(
                                      folder.location || "Malappuram",
                                    );
                                    setGalDate(folder.date || "Dec 2026");
                                  }}
                                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                                >
                                  <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
                                    {folder.coverSrc ? (
                                      <img
                                        src={folder.coverSrc}
                                        alt={folder.name}
                                        className="h-full w-full object-cover"
                                      />
                                    ) : (
                                      <Folder className="h-5 w-5 text-[#056037]" />
                                    )}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate font-display text-sm font-bold text-[#0f172a]">
                                      {folder.name}
                                    </p>
                                    <p className="font-mono text-[10px] text-slate-500">
                                      {count} {count === 1 ? "photo" : "photos"} ·{" "}
                                      {folder.date || "2026"}
                                    </p>
                                  </div>
                                </button>

                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-sm"
                                  aria-label={`Edit folder ${folder.name}`}
                                  onClick={() => handleEditFolder(folder)}
                                  className="shrink-0 rounded-full border-slate-300 text-slate-600 hover:border-[#056037] hover:text-[#056037]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-sm"
                                  aria-label={`Delete folder ${folder.name}`}
                                  onClick={() =>
                                    deleteCms(
                                      "galleryFolder",
                                      folder.id,
                                      folder.name,
                                    )
                                  }
                                  className="shrink-0 rounded-full border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </Card>

                    <section>
                      <div className="mb-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <h2 className="font-display text-2xl font-bold">
                            {activeFolder
                              ? `${activeFolder.name} (${folderPhotos.length})`
                              : `Gallery Archive (${cms.gallery.length})`}
                          </h2>
                        </div>

                        {(() => {
                          const visibleSelected = folderPhotos
                            .filter((g) => selectedGalleryIds.includes(g.id))
                            .map((g) => g.id);
                          return (
                            <SelectionActionBar
                              totalCount={folderPhotos.length}
                              selectedCount={visibleSelected.length}
                              busy={bulkDeletingKind === "gallery"}
                              itemNoun="photo"
                              onSelectAll={() =>
                                setSelectedGalleryIds(
                                  folderPhotos.map((g) => g.id),
                                )
                              }
                              onClear={() => setSelectedGalleryIds([])}
                              onDeleteSelected={() =>
                                handleBulkDelete(
                                  "gallery",
                                  visibleSelected,
                                  () => setSelectedGalleryIds([]),
                                )
                              }
                            />
                          );
                        })()}
                      </div>

                      {folderPhotos.length === 0 ? (
                        <Card className="gap-0 rounded-3xl border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500 shadow-none">
                          {activeFolder
                            ? `No photos inside "${activeFolder.name}" yet. Upload photos from the form on the left.`
                            : "Select or create a folder to manage photos."}
                        </Card>
                      ) : (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                          {folderPhotos.map((g) => {
                            const isChecked = selectedGalleryIds.includes(g.id);
                            return (
                              <Card
                                key={g.id}
                                className={`relative gap-0 overflow-hidden rounded-2xl bg-white p-2.5 shadow-none transition ${
                                  isChecked
                                    ? "border-[#056037] bg-emerald-50/30 ring-2 ring-[#056037]/30"
                                    : "border-slate-200"
                                }`}
                              >
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={isChecked}
                                  aria-label={`Select photo ${g.location} ${g.date}`}
                                  onClick={() =>
                                    setSelectedGalleryIds((prev) =>
                                      toggleSelectionId(prev, g.id),
                                    )
                                  }
                                  className={`absolute top-4 left-4 z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg border shadow transition ${
                                    isChecked
                                      ? "border-[#056037] bg-[#056037] text-white"
                                      : "border-slate-300 bg-white/95 text-transparent hover:border-[#056037]"
                                  }`}
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <img
                                  src={g.src}
                                  alt={g.alt}
                                  onClick={() =>
                                    setSelectedGalleryIds((prev) =>
                                      toggleSelectionId(prev, g.id),
                                    )
                                  }
                                  className="aspect-[4/3] w-full cursor-pointer rounded-xl object-cover"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon-xs"
                                  aria-label={`Delete photo ${g.location} ${g.date}`}
                                  onClick={() =>
                                    deleteCms("gallery", g.id, "photo")
                                  }
                                  className="absolute top-4 right-4 h-7 w-7 rounded-full bg-rose-600 text-white shadow hover:bg-rose-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                                <div className="px-1 pt-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="truncate font-mono text-[10px] text-slate-500">
                                      {g.location} · {g.date}
                                    </p>
                                    {activeFolder &&
                                      activeFolder.coverSrc !== g.src && (
                                        <Button
                                          type="button"
                                          variant="link"
                                          size="xs"
                                          onClick={() =>
                                            handleSetFolderCover(
                                              activeFolder,
                                              g.src,
                                            )
                                          }
                                          className="h-auto shrink-0 p-0 font-mono text-[10px] font-bold text-[#056037]"
                                        >
                                          Set Cover
                                        </Button>
                                      )}
                                  </div>
                                </div>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  </div>
                </div>
              );
            })()}

            {/* TAB 6: CONSTITUENCIES, PANCHAYATHS & UNIT PERFORMANCE */}
            {tab === "units" && (
              <div className="space-y-8">
                {/* Constituency Portal Logins (/constituency) — Bulk Generator */}
                <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold">
                        <KeyRound className="h-5 w-5 text-[#056037]" />
                        <span>
                          Constituency Portal Logins (/constituency)
                        </span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Generate login credentials for all 16 Assembly Constituencies in one click. Constituency admins complete their committee and Panchayath/Municipality setup on first sign-in.
                      </p>
                    </div>
                    <Button
                      type="button"
                      disabled={credBusy}
                      onClick={handleBulkGenerateConstituencyLogins}
                      className="h-auto rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#044d2c]"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>
                        {credBusy
                          ? "Generating..."
                          : "1-Click Generate All Constituency Logins"}
                      </span>
                    </Button>
                  </div>

                  <CredentialsTableCard
                    title="Generated Constituency Credentials"
                    credentials={generatedCreds}
                    portalUrlHint="/constituency"
                    onDismiss={() => setGeneratedCreds([])}
                  />

                  {(() => {
                    const constituencyRows = cms.constituencies.map((c) => {
                      const acc = orgAccounts.find(
                        (a) =>
                          a.role === "constituency" &&
                          a.constituencyId === c.id,
                      );
                      const constPanchayaths = (cms.panchayaths ?? []).filter(
                        (p) => p.constituencyId === c.id,
                      );
                      const constLbAccs = orgAccounts.filter(
                        (a) =>
                          a.role === "localbody" && a.constituencyId === c.id,
                      );
                      const lbTotal = Math.max(
                        constPanchayaths.length,
                        constLbAccs.length,
                      );
                      const lbDone = constLbAccs.filter(
                        (a) => a.setupCompleted,
                      ).length;
                      const lbCompleted = lbTotal > 0 && lbDone >= lbTotal;
                      return { c, acc, lbTotal, lbDone, lbCompleted };
                    });

                    const completedLbCount = constituencyRows.filter(
                      (r) => r.lbCompleted,
                    ).length;
                    const pendingLbCount =
                      constituencyRows.length - completedLbCount;
                    const filteredRows = constituencyRows.filter((r) => {
                      if (constituencyLbFilter === "completed") {
                        return r.lbCompleted;
                      }
                      if (constituencyLbFilter === "pending") {
                        return !r.lbCompleted;
                      }
                      return true;
                    });

                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-slate-700">
                              Panchayath Admin Setup:
                            </span>
                            <Badge className="bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                              {completedLbCount} / {constituencyRows.length}{" "}
                              Constituencies Completed
                            </Badge>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {(
                              [
                                {
                                  key: "all",
                                  label: `All (${constituencyRows.length})`,
                                },
                                {
                                  key: "completed",
                                  label: `Panchayath Setup Complete (${completedLbCount})`,
                                },
                                {
                                  key: "pending",
                                  label: `Pending (${pendingLbCount})`,
                                },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => setConstituencyLbFilter(opt.key)}
                                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                                  constituencyLbFilter === opt.key
                                    ? "bg-[#056037] text-white"
                                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Minimal Mobile List */}
                        <div className="space-y-2 sm:hidden">
                          {filteredRows.length === 0 ? (
                            <p className="rounded-2xl border border-dashed border-slate-200 py-6 text-center text-xs text-slate-500">
                              No constituencies match this Panchayath setup
                              filter.
                            </p>
                          ) : (
                            filteredRows.map(
                              ({ c, acc, lbTotal, lbDone, lbCompleted }) => (
                                <div
                                  key={c.id}
                                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                                >
                                  <div className="min-w-0 space-y-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setInspectingConstituency(c)
                                      }
                                      className="block truncate text-left font-bold text-[#111827] hover:text-[#056037] hover:underline"
                                    >
                                      {c.name}
                                    </button>
                                    <p className="font-mono text-[11px] text-slate-500">
                                      {acc ? (
                                        <span className="font-bold text-[#056037]">
                                          @{acc.username}
                                        </span>
                                      ) : (
                                        "No account"
                                      )}{" "}
                                      ·{" "}
                                      {acc?.setupCompleted
                                        ? "Setup Complete"
                                        : acc
                                          ? "Pending"
                                          : "Not created"}
                                    </p>
                                    <p className="text-[11px]">
                                      <span className="text-slate-500">
                                        Panchayaths:{" "}
                                      </span>
                                      {lbTotal === 0 ? (
                                        <span className="font-medium text-slate-400">
                                          No Local Bodies
                                        </span>
                                      ) : lbCompleted ? (
                                        <span className="font-bold text-emerald-700">
                                          All Done ({lbDone}/{lbTotal})
                                        </span>
                                      ) : lbDone > 0 ? (
                                        <span className="font-bold text-amber-700">
                                          {lbDone} / {lbTotal} Done
                                        </span>
                                      ) : (
                                        <span className="font-semibold text-slate-600">
                                          0 / {lbTotal} Done
                                        </span>
                                      )}
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-1.5">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="xs"
                                      onClick={() =>
                                        setInspectingConstituency(c)
                                      }
                                      className="shrink-0 rounded-full bg-white"
                                    >
                                      <Eye className="h-3 w-3" />
                                      <span>Details</span>
                                    </Button>
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="xs"
                                      disabled={credBusy}
                                      onClick={() =>
                                        handleResetConstituencyPassword(
                                          c.id,
                                          c.name,
                                          acc?.id,
                                        )
                                      }
                                      className="shrink-0 rounded-full bg-white"
                                    >
                                      <RotateCcw className="h-3 w-3" />
                                      <span>{acc ? "Reset" : "Create"}</span>
                                    </Button>
                                    {c.id === TEST_CONSTITUENCY_ID && (
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="xs"
                                        disabled={credBusy}
                                        onClick={() =>
                                          handleClearConstituencyData(
                                            c.id,
                                            c.name,
                                          )
                                        }
                                        className="shrink-0 rounded-full border-red-200 bg-white text-red-600 hover:bg-red-50 hover:text-red-700"
                                      >
                                        <Trash2 className="h-3 w-3" />
                                        <span>Clear Data</span>
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              ),
                            )
                          )}
                        </div>

                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
                          <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
                              <tr>
                                <th className="px-4 py-2.5">Constituency</th>
                                <th className="px-4 py-2.5">Username</th>
                                <th className="px-4 py-2.5">
                                  Constituency Setup
                                </th>
                                <th className="px-4 py-2.5">
                                  Panchayath Setup
                                </th>
                                <th className="px-4 py-2.5 text-right">
                                  Credentials
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredRows.length === 0 ? (
                                <tr>
                                  <td
                                    colSpan={5}
                                    className="px-4 py-6 text-center text-xs text-slate-500"
                                  >
                                    No constituencies match this Panchayath
                                    setup filter.
                                  </td>
                                </tr>
                              ) : (
                                filteredRows.map(
                                  ({
                                    c,
                                    acc,
                                    lbTotal,
                                    lbDone,
                                    lbCompleted,
                                  }) => (
                                    <tr key={c.id}>
                                      <td className="px-4 py-2.5 font-semibold text-[#111827]">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setInspectingConstituency(c)
                                          }
                                          className="text-left hover:text-[#056037] hover:underline"
                                        >
                                          {c.name}
                                        </button>
                                      </td>
                                      <td className="px-4 py-2.5 font-mono text-slate-700">
                                        {acc ? (
                                          <span className="font-bold text-[#056037]">
                                            {acc.username}
                                          </span>
                                        ) : (
                                          <span className="text-slate-400">
                                            Not created
                                          </span>
                                        )}
                                      </td>
                                      <td className="px-4 py-2.5">
                                        {acc ? (
                                          acc.setupCompleted ? (
                                            <Badge className="bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                                              Setup Complete
                                            </Badge>
                                          ) : (
                                            <Badge className="bg-amber-100 text-[10px] font-bold text-amber-800 hover:bg-amber-100">
                                              Pending Onboarding
                                            </Badge>
                                          )
                                        ) : (
                                          <Badge
                                            variant="secondary"
                                            className="text-[10px] font-semibold text-slate-500"
                                          >
                                            No Account
                                          </Badge>
                                        )}
                                      </td>
                                      <td className="px-4 py-2.5">
                                        {lbTotal === 0 ? (
                                          <Badge
                                            variant="secondary"
                                            className="text-[10px] font-semibold text-slate-500"
                                          >
                                            No Local Bodies
                                          </Badge>
                                        ) : lbCompleted ? (
                                          <Badge className="bg-emerald-100 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                                            All Done ({lbDone}/{lbTotal})
                                          </Badge>
                                        ) : lbDone > 0 ? (
                                          <Badge className="bg-amber-100 text-[10px] font-bold text-amber-800 hover:bg-amber-100">
                                            {lbDone} / {lbTotal} Done
                                          </Badge>
                                        ) : (
                                          <Badge className="bg-slate-100 text-[10px] font-semibold text-slate-600 hover:bg-slate-100">
                                            0 / {lbTotal} Done
                                          </Badge>
                                        )}
                                      </td>
                                      <td className="px-4 py-2.5 text-right">
                                        <div className="inline-flex items-center justify-end gap-1.5">
                                          <Button
                                            type="button"
                                            variant="outline"
                                            size="xs"
                                            onClick={() =>
                                              setInspectingConstituency(c)
                                            }
                                            className="rounded-full"
                                          >
                                            <Eye className="h-3 w-3" />
                                            <span>Details</span>
                                          </Button>
                                          <Button
                                            type="button"
                                            variant="outline"
                                            size="xs"
                                            disabled={credBusy}
                                            onClick={() =>
                                              handleResetConstituencyPassword(
                                                c.id,
                                                c.name,
                                                acc?.id,
                                              )
                                            }
                                            className="rounded-full"
                                          >
                                            <RotateCcw className="h-3 w-3" />
                                            <span>
                                              {acc
                                                ? "Reset Password"
                                                : "Create Login"}
                                            </span>
                                          </Button>
                                          {c.id === TEST_CONSTITUENCY_ID && (
                                            <Button
                                              type="button"
                                              variant="outline"
                                              size="xs"
                                              disabled={credBusy}
                                              onClick={() =>
                                                handleClearConstituencyData(
                                                  c.id,
                                                  c.name,
                                                )
                                              }
                                              className="rounded-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                                            >
                                              <Trash2 className="h-3 w-3" />
                                              <span>Clear Data</span>
                                            </Button>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  ),
                                )
                              )}
                            </tbody>
                          </table>
                        </div>
                      </>
                    );
                  })()}
                </Card>

                {/* Panchayath & Unit Performance Monitor Table */}
                <Card
                  id="create-event-card"
                  className="gap-0 rounded-3xl border-slate-200 bg-white p-6 shadow-none"
                >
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

                    <div className="flex flex-wrap items-center gap-2">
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
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={filteredPanchayaths.length === 0}
                        onClick={() =>
                          downloadCsvFile(
                            "msf-panchayath-performance-report.csv",
                            [
                              "Constituency",
                              "Local Body",
                              "Type",
                              "Formed Units",
                              "Target Units",
                              "Completion %",
                              "Status",
                            ],
                            filteredPanchayaths.map((p) => [
                              p.constituencyName,
                              p.name,
                              p.kind,
                              p.formedUnits,
                              p.targetUnits,
                              p.targetUnits > 0
                                ? Math.round(
                                    (p.formedUnits / p.targetUnits) * 100,
                                  )
                                : 0,
                              p.status,
                            ]),
                          )
                        }
                        className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-bold"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download CSV</span>
                      </Button>
                    </div>
                  </div>

                  {/* Minimal Mobile Monitor List */}
                  <div className="space-y-2.5 sm:hidden">
                    {filteredPanchayaths.map((p) => {
                      const pct =
                        p.targetUnits > 0
                          ? Math.min(
                              100,
                              Math.round((p.formedUnits / p.targetUnits) * 100),
                            )
                          : 0;
                      return (
                        <div
                          key={p.id}
                          className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bold text-[#0f172a]">
                                {p.name}
                              </p>
                              <p className="font-mono text-[10px] text-slate-500">
                                {p.constituencyName} · {p.kind}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Button
                                type="button"
                                variant="outline"
                                size="icon-xs"
                                onClick={() => stepPanchayath(p, -1)}
                                aria-label={`Decrease units for ${p.name}`}
                                className="h-7 w-7 rounded-full border-slate-200 bg-white"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <Button
                                type="button"
                                size="icon-xs"
                                onClick={() => stepPanchayath(p, 1)}
                                aria-label={`Increase units for ${p.name}`}
                                className="h-7 w-7 rounded-full bg-[#056037] text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={pct}
                              className="h-1.5 flex-1 bg-slate-200 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                            />
                            <span className="font-mono text-[11px] font-semibold">
                              {p.formedUnits}/{p.targetUnits}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="hidden overflow-x-auto sm:block">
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
                                  <Progress
                                    value={pct}
                                    className="h-2 w-24 bg-slate-100 [&>[data-slot=progress-indicator]]:bg-[#056037]"
                                  />
                                  <span className="font-mono font-semibold">
                                    {p.formedUnits}/{p.targetUnits}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 pr-4">
                                <Badge
                                  className={`px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                                    p.status === "Completed"
                                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                                      : p.status === "On Track"
                                        ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                        : "bg-amber-100 text-amber-800 hover:bg-amber-100"
                                  }`}
                                >
                                  {p.status}
                                </Badge>
                              </td>
                              <td className="py-3 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-xs"
                                    onClick={() => stepPanchayath(p, -1)}
                                    aria-label={`Decrease units for ${p.name}`}
                                    className="h-7 w-7 rounded-full border-slate-200 hover:bg-slate-100"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    type="button"
                                    size="icon-xs"
                                    onClick={() => stepPanchayath(p, 1)}
                                    aria-label={`Increase units for ${p.name}`}
                                    className="h-7 w-7 rounded-full bg-[#056037] text-white hover:bg-[#0a7f4b]"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {/* TAB 7: UNITS & UNIT ASSETS MANAGER */}
            {tab === "unitAssets" && (
              <div className="space-y-8">
                {/* Summary Bar */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Approved Units
                    </span>
                    <p className="font-display text-3xl font-extrabold text-[#056037]">
                      {approvedUnitConferences.length}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Verified &amp; published
                    </p>
                  </Card>

                  <Card
                    className={`gap-1 rounded-3xl p-5 shadow-none ${
                      pendingUnitConferences.length > 0
                        ? "border-amber-300 bg-amber-50/70"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Pending Admin Review
                    </span>
                    <p
                      className={`font-display text-3xl font-extrabold ${
                        pendingUnitConferences.length > 0
                          ? "text-amber-700"
                          : "text-[#111827]"
                      }`}
                    >
                      {pendingUnitConferences.length}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Awaiting approval
                    </p>
                  </Card>

                  <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Poster Template
                    </span>
                    <p className="font-display text-lg font-bold text-[#111827]">
                      {cms.unitTemplates.posterTemplateSrc
                        ? "Custom Uploaded"
                        : "Default Layout"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Ready for PNG export
                    </p>
                  </Card>

                  <Card className="gap-1 rounded-3xl border-slate-200 bg-white p-5 shadow-none">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Certificate Template
                    </span>
                    <p className="font-display text-lg font-bold text-[#111827]">
                      {cms.unitTemplates.certificateTemplateSrc
                        ? "Custom Uploaded"
                        : "Default Layout"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Includes auto unique QR
                    </p>
                  </Card>
                </div>

                {/* Admin Pending Unit Review Queue */}
                <Card
                  className={`gap-4 rounded-3xl p-6 shadow-none ${
                    pendingUnitConferences.length > 0
                      ? "border-amber-300 bg-amber-50/40"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold sm:text-2xl">
                        <Clock className="h-5 w-5 text-amber-600" />
                        <span>
                          Pending Unit Registrations (
                          {pendingUnitConferences.length})
                        </span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-600">
                        New unit registrations are held here until you review and accept them. Approved units are immediately counted in district &amp; constituency tallies and listed publicly.
                      </p>
                    </div>
                    {pendingUnitConferences.length > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() =>
                          downloadCsvFile(
                            "msf-pending-unit-registrations.csv",
                            [
                              "Reference ID",
                              "Unit Name",
                              "Ward No",
                              "Panchayath / Municipality",
                              "Constituency",
                              "Submitted Date",
                              "President",
                              "President Phone",
                              "General Secretary",
                              "Secretary Phone",
                              "Treasurer",
                              "Treasurer Phone",
                            ],
                            pendingUnitConferences.map((uc) => [
                              uc.affiliationCode || uc.id,
                              uc.unitName,
                              uc.wardNo || "",
                              uc.panchayath || "",
                              uc.constituency,
                              uc.date,
                              uc.president,
                              uc.committee?.president.phone || "",
                              uc.secretary,
                              uc.committee?.generalSecretary.phone || "",
                              uc.treasurer || "",
                              uc.committee?.treasurer.phone || "",
                            ]),
                          )
                        }
                        className="rounded-full bg-white text-xs font-bold"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download CSV</span>
                      </Button>
                    )}
                  </div>

                  {pendingUnitConferences.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center text-xs text-slate-500">
                      No pending unit registrations waiting for approval.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingUnitConferences.map((uc) => (
                        <div
                          key={uc.id}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-white p-4 lg:flex-row lg:items-center"
                        >
                          <div className="flex min-w-0 items-start gap-3.5">
                            <div className="h-16 w-22 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                              <img
                                src={
                                  uc.photoSrc || "/images/unit-conference.jpg"
                                }
                                alt={uc.photoAlt || uc.unitName}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 hover:bg-amber-100">
                                  Pending Review
                                </Badge>
                                {uc.affiliationCode && (
                                  <span className="font-mono text-[10px] font-semibold text-slate-500">
                                    {uc.affiliationCode}
                                  </span>
                                )}
                                <span className="font-mono text-[10px] text-slate-400">
                                  · {uc.date}
                                </span>
                              </div>
                              <h3 className="truncate font-display text-base font-bold text-[#111827]">
                                {uc.unitName}
                              </h3>
                              <p className="truncate text-xs text-slate-600">
                                {[
                                  uc.wardNo ? `Ward ${uc.wardNo}` : null,
                                  uc.panchayath,
                                  uc.constituency,
                                ]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                              <p className="truncate font-mono text-[10.5px] text-slate-500">
                                Pres: {uc.president} · Sec: {uc.secretary}
                                {uc.treasurer ? ` · Treas: ${uc.treasurer}` : ""}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                            <Button
                              type="button"
                              variant="outline"
                              size="xs"
                              onClick={() => setSelectedUnitConf(uc)}
                              className="rounded-full bg-white text-xs font-semibold"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>Inspect</span>
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              disabled={reviewingUnitId === uc.id}
                              onClick={() =>
                                handleReviewUnitConference(uc, "approved")
                              }
                              className="rounded-full bg-[#056037] px-3.5 text-xs font-bold text-white hover:bg-[#044d2c]"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>
                                {reviewingUnitId === uc.id
                                  ? "Approving..."
                                  : "Accept Unit"}
                              </span>
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={reviewingUnitId === uc.id}
                              onClick={() =>
                                handleReviewUnitConference(uc, "rejected")
                              }
                              className="rounded-full border-rose-200 bg-rose-50/70 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>Reject</span>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                {/* Registered Units & Asset Downloads */}
                <Card className="gap-5 rounded-3xl border-slate-200 bg-white p-6 shadow-none">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold">
                        <Flag className="h-5 w-5 text-[#056037]" />
                        <span>Registered Units &amp; Asset Downloads</span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Inspect unit committees and download Committee Posters, Affiliation Certificates with unique QR codes, and conference photographs.
                      </p>
                    </div>

                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                      <Input
                        type="search"
                        value={unitSearch}
                        onChange={(e) => setUnitSearch(e.target.value)}
                        placeholder="Search unit, panchayath, code..."
                        className="h-auto rounded-full border-slate-300 px-4 py-2 text-xs sm:w-56"
                      />
                      <select
                        value={unitConstFilter}
                        onChange={(e) => {
                          setUnitConstFilter(e.target.value);
                          setUnitPanchayathFilter("all");
                        }}
                        aria-label="Filter units by constituency"
                        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold"
                      >
                        <option value="all">All Constituencies</option>
                        {cms.constituencies.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={unitPanchayathFilter}
                        onChange={(e) => setUnitPanchayathFilter(e.target.value)}
                        aria-label="Filter units by panchayath or municipality"
                        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold"
                      >
                        <option value="all">All Local Bodies</option>
                        {unitPanchayathOptions.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Filtered Bulk Download Toolbar */}
                  <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 px-4 py-3 sm:flex-row sm:items-center">
                    <div className="space-y-0.5 text-xs">
                      <p className="font-bold text-[#111827]">
                        Bulk Export ({filteredUnitConferences.length}{" "}
                        {filteredUnitConferences.length === 1 ? "unit" : "units"}
                        {unitConstFilter !== "all" ? ` · ${unitConstFilter}` : ""}
                        {unitPanchayathFilter !== "all"
                          ? ` · ${unitPanchayathFilter}`
                          : ""}
                        )
                      </p>
                      <p className="text-[11px] text-slate-600">
                        Downloads a ZIP organized by constituency based on your active filters above.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={bulkAssetKind}
                        onChange={(e) =>
                          setBulkAssetKind(
                            e.target.value as
                              | "certificates"
                              | "posters"
                              | "both",
                          )
                        }
                        aria-label="Select bulk download asset type"
                        className="rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#111827]"
                      >
                        <option value="certificates">
                          Affiliation Certificates
                        </option>
                        <option value="posters">Committee Posters</option>
                        <option value="both">
                          Certificates &amp; Posters
                        </option>
                      </select>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={filteredUnitConferences.length === 0}
                        onClick={() =>
                          downloadCsvFile(
                            `msf-units-report-${slugifyFilename(unitConstFilter, "all")}.csv`,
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
                              "President Blood Group",
                              "General Secretary",
                              "Secretary Phone",
                              "Secretary Blood Group",
                              "Treasurer",
                              "Treasurer Phone",
                              "Vice Presidents",
                              "Joint Secretaries",
                            ],
                            filteredUnitConferences.map((uc) => [
                              uc.affiliationCode || uc.id,
                              uc.unitName,
                              uc.wardNo || "",
                              uc.panchayath || "",
                              uc.constituency,
                              uc.date,
                              uc.delegates,
                              uc.president,
                              uc.committee?.president.phone || "",
                              uc.committee?.president.bloodGroup || "",
                              uc.secretary,
                              uc.committee?.generalSecretary.phone || "",
                              uc.committee?.generalSecretary.bloodGroup || "",
                              uc.treasurer || "",
                              uc.committee?.treasurer.phone || "",
                              (uc.committee?.vicePresidents ?? [])
                                .map((v) => v.name)
                                .join("; "),
                              (uc.committee?.jointSecretaries ?? [])
                                .map((j) => j.name)
                                .join("; "),
                            ]),
                          )
                        }
                        className="h-auto rounded-full border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download CSV Report</span>
                      </Button>
                      <Button
                        type="button"
                        disabled={
                          filteredUnitConferences.length === 0 ||
                          bulkUnitProgress !== null
                        }
                        onClick={handleBulkDownloadUnitAssets}
                        className="h-auto rounded-full bg-[#056037] px-4 py-2 text-xs font-bold text-white hover:bg-[#044d2c]"
                      >
                        <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {bulkUnitProgress
                            ? `Generating ${bulkUnitProgress.done}/${bulkUnitProgress.total}...`
                            : `Bulk Download (${filteredUnitConferences.length})`}
                        </span>
                      </Button>
                    </div>
                  </div>

                  {filteredUnitConferences.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-xs text-slate-500">
                      {approvedUnitConferences.length === 0
                        ? "No approved units yet. Accept pending unit registrations above to list them here with downloadable posters and certificates."
                        : "No approved units match your search or constituency filter."}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredUnitConferences.map((uc) => {
                        const slug =
                          uc.unitName
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-+|-+$/g, "") || "unit";
                        const hasVenue =
                          Boolean(uc.photoSrc) &&
                          uc.photoSrc !== "/images/unit-conference.jpg";
                        return (
                          <div
                            key={uc.id}
                            className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:flex-row lg:items-center"
                          >
                            <div className="flex min-w-0 items-start gap-3.5">
                              <div className="h-16 w-22 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                                <img
                                  src={
                                    uc.photoSrc || "/images/unit-conference.jpg"
                                  }
                                  alt={uc.photoAlt || uc.unitName}
                                  className="h-full w-full object-cover"
                                />
                              </div>

                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {uc.affiliationCode && (
                                    <Badge className="rounded-full bg-[#056037] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white hover:bg-[#056037]">
                                      {uc.affiliationCode}
                                    </Badge>
                                  )}
                                  <span className="font-mono text-[10.5px] text-slate-500">
                                    {uc.date}
                                  </span>
                                </div>

                                <h3 className="truncate font-display text-base font-bold text-[#111827]">
                                  {uc.unitName}
                                </h3>

                                <p className="truncate text-xs text-slate-600">
                                  {[
                                    uc.wardNo ? `Ward ${uc.wardNo}` : null,
                                    uc.panchayath,
                                    uc.constituency,
                                  ]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </p>

                                <p className="truncate font-mono text-[10.5px] text-slate-500">
                                  Pres: {uc.president} · Sec: {uc.secretary}
                                  {uc.treasurer
                                    ? ` · Treas: ${uc.treasurer}`
                                    : ""}
                                </p>
                              </div>
                            </div>

                            {/* Download & Manage Unit Assets Controls */}
                            <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
                              <Button
                                type="button"
                                variant="outline"
                                size="xs"
                                onClick={() => setSelectedUnitConf(uc)}
                                className="rounded-full bg-white text-[11px] font-semibold"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Details</span>
                              </Button>

                              <Button
                                type="button"
                                variant="outline"
                                size="xs"
                                disabled={
                                  downloadingUnitAsset === `${uc.id}-poster`
                                }
                                onClick={async () => {
                                  setDownloadingUnitAsset(`${uc.id}-poster`);
                                  const safeName =
                                    uc.unitName
                                      .toLowerCase()
                                      .replace(/[^a-z0-9]+/g, "-")
                                      .replace(/^-+|-+$/g, "") || "unit";
                                  setPosterPreview({
                                    title: `${uc.unitName} — Committee Poster`,
                                    fileName: `${safeName}-committee-poster.png`,
                                    dataUrl: null,
                                    loading: true,
                                  });
                                  try {
                                    const dataUrl =
                                      await renderUnitCommitteePosterDataUrl(
                                        uc,
                                        cms.unitTemplates,
                                      );
                                    setPosterPreview({
                                      title: `${uc.unitName} — Committee Poster`,
                                      fileName: `${safeName}-committee-poster.png`,
                                      dataUrl,
                                      loading: false,
                                    });
                                  } finally {
                                    setDownloadingUnitAsset(null);
                                  }
                                }}
                                className="rounded-full border-slate-300 bg-white text-[11px] font-semibold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>
                                  {downloadingUnitAsset === `${uc.id}-poster`
                                    ? "Exporting..."
                                    : "Poster"}
                                </span>
                              </Button>

                              <Button
                                type="button"
                                size="xs"
                                disabled={
                                  downloadingUnitAsset === `${uc.id}-cert`
                                }
                                onClick={async () => {
                                  setDownloadingUnitAsset(`${uc.id}-cert`);
                                  try {
                                    await downloadAffiliationCertificate(
                                      uc,
                                      cms.unitTemplates,
                                    );
                                  } finally {
                                    setDownloadingUnitAsset(null);
                                  }
                                }}
                                className="rounded-full bg-[#056037] text-[11px] font-bold text-white hover:bg-[#0a7f4b]"
                              >
                                <Award className="h-3.5 w-3.5" />
                                <span>
                                  {downloadingUnitAsset === `${uc.id}-cert`
                                    ? "Exporting..."
                                    : "Certificate"}
                                </span>
                              </Button>

                              {hasVenue && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  disabled={
                                    downloadingUnitAsset === `${uc.id}-venue`
                                  }
                                  onClick={() =>
                                    downloadRemoteUnitPhoto(
                                      uc.photoSrc,
                                      `${slug}-venue-photo.jpg`,
                                      `${uc.id}-venue`,
                                    )
                                  }
                                  className="rounded-full bg-white text-[11px] font-semibold"
                                >
                                  <ImageIcon className="h-3 w-3" />
                                  <span>Venue</span>
                                </Button>
                              )}

                              {uc.audiencePhotoSrc && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  disabled={
                                    downloadingUnitAsset === `${uc.id}-audience`
                                  }
                                  onClick={() =>
                                    downloadRemoteUnitPhoto(
                                      uc.audiencePhotoSrc!,
                                      `${slug}-audience-photo.jpg`,
                                      `${uc.id}-audience`,
                                    )
                                  }
                                  className="rounded-full bg-white text-[11px] font-semibold"
                                >
                                  <ImageIcon className="h-3 w-3" />
                                  <span>Audience</span>
                                </Button>
                              )}

                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Delete unit ${uc.unitName}`}
                                onClick={() =>
                                  deleteCms(
                                    "unitConference",
                                    uc.id,
                                    uc.unitName,
                                  )
                                }
                                className="rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Card>

                {rejectedUnitConferences.length > 0 && (
                  <Card className="gap-4 rounded-3xl border-rose-200 bg-rose-50/30 p-6 shadow-none">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#111827]">
                        Rejected Registrations ({rejectedUnitConferences.length})
                      </h2>
                      <p className="text-xs text-slate-500">
                        Excluded from public listings and official counts. You can re-accept or permanently delete any submission.
                      </p>
                    </div>
                    <div className="space-y-2.5">
                      {rejectedUnitConferences.map((uc) => (
                        <div
                          key={uc.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/80 bg-white p-3.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-[#111827]">
                              {uc.unitName}
                            </p>
                            <p className="truncate font-mono text-[10.5px] text-slate-500">
                              {[uc.panchayath, uc.constituency, uc.affiliationCode]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              onClick={() => setSelectedUnitConf(uc)}
                              className="rounded-full"
                            >
                              <Eye className="h-3 w-3" />
                              <span>Inspect</span>
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              disabled={reviewingUnitId === uc.id}
                              onClick={() =>
                                handleReviewUnitConference(uc, "approved")
                              }
                              className="rounded-full bg-[#056037] text-white hover:bg-[#044d2c]"
                            >
                              <Check className="h-3 w-3" />
                              <span>Accept</span>
                            </Button>
                            <Button
                              type="button"
                              size="icon-xs"
                              variant="ghost"
                              aria-label={`Delete rejected unit ${uc.unitName}`}
                              onClick={() =>
                                deleteCms("unitConference", uc.id, uc.unitName)
                              }
                              className="rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Master Poster & Certificate Template Studio */}
                <UnitTemplateEditor
                  value={unitTemplatesForm}
                  posterPreviewDataUrl={posterTplDataUrl}
                  poster2PreviewDataUrl={poster2TplDataUrl}
                  certificatePreviewDataUrl={certTplDataUrl}
                  schedulePosterPreviewDataUrl={schedulePosterTplDataUrl}
                  onChange={setUnitTemplatesForm}
                  onPosterUpload={setPosterTplDataUrl}
                  onPoster2Upload={setPoster2TplDataUrl}
                  onCertificateUpload={setCertTplDataUrl}
                  onSchedulePosterUpload={setSchedulePosterTplDataUrl}
                  onSubmit={handleSaveUnitTemplates}
                />
              </div>
            )}
          </>
        )}
        </main>
      </div>
      <UnitConferenceDetailDialog
        conference={selectedUnitConf}
        templates={cms?.unitTemplates}
        showCertificateDownload={true}
        onClose={() => setSelectedUnitConf(null)}
      />

      <Dialog open={dwcAddOpen} onOpenChange={setDwcAddOpen}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border-slate-200 bg-white p-6 text-[#111827]">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Add District Working Committee Member
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveDwcMember} className="space-y-3.5">
            <Input required value={dwcName} onChange={(e) => setDwcName(e.target.value)} placeholder="Full name" className="h-auto rounded-xl border-slate-300 px-3.5 py-2.5 text-sm" />
            <div className="grid gap-3 sm:grid-cols-2">
              <select value={dwcPosition} onChange={(e) => setDwcPosition(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
                {["State Committee Member", "State Working Committee Member", "District Working Committee Member", "District Wing Convenor"].map((role) => <option key={role} value={role}>{role}</option>)}
              </select>
              <select value={dwcConstituency} onChange={(e) => setDwcConstituency(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
                {(cms?.constituencies ?? []).map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <Input value={dwcPanchayath} onChange={(e) => setDwcPanchayath(e.target.value)} placeholder="Panchayath / Municipality" className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm" />
              <Input value={dwcUnitName} onChange={(e) => setDwcUnitName(e.target.value)} placeholder="Unit name" className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm" />
              <Input required type="tel" value={dwcPhone} onChange={(e) => setDwcPhone(e.target.value)} placeholder="Phone number" className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm" />
              <Input type="email" value={dwcEmail} onChange={(e) => setDwcEmail(e.target.value)} placeholder="Email (optional)" className="h-auto rounded-xl border-slate-300 px-3 py-2 text-sm" />
              <select value={dwcBlood} onChange={(e) => setDwcBlood(e.target.value as BloodGroup | "")} className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="">Blood group (optional)</option>
                {BLOOD_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDwcAddOpen(false)} className="rounded-full">Cancel</Button>
              <Button type="submit" loading={dwcSaving} disabled={dwcSaving} className="rounded-full bg-[#056037] font-bold text-white hover:bg-[#044c2c]">{dwcSaving ? "Saving…" : "Save DWC Member"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Schedule an Event Dialog (DC Admin) */}
      <Dialog open={scheduleEventOpen} onOpenChange={setScheduleEventOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-3xl border-slate-200 bg-white p-6 text-[#111827]">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              {editingUpcomingId
                ? "Edit Scheduled Event"
                : "Schedule an Upcoming Event"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveUpcomingEvent} className="space-y-3.5 pt-1">
            <div>
              <Label className="text-xs font-bold">Event Title *</Label>
              <Input
                type="text"
                required
                value={upEvTitle}
                onChange={(e) => setUpEvTitle(e.target.value)}
                placeholder="e.g. District Campus Secretariat Meet"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-bold">Date *</Label>
                <Input
                  type="date"
                  required
                  value={upEvDate}
                  onChange={(e) => setUpEvDate(e.target.value)}
                  className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <Label className="text-xs font-bold">Time (Optional)</Label>
                <Input
                  type="text"
                  value={upEvTime}
                  onChange={(e) => setUpEvTime(e.target.value)}
                  placeholder="10:00 AM"
                  className="mt-1 h-auto rounded-xl border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-bold">Venue / Hall *</Label>
              <Input
                type="text"
                required
                value={upEvVenue}
                onChange={(e) => setUpEvVenue(e.target.value)}
                placeholder="e.g. Town Hall, Malappuram"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Location Link (Optional)</Label>
              <Input
                type="url"
                value={upEvLocationLink}
                onChange={(e) => setUpEvLocationLink(e.target.value)}
                placeholder="https://maps.google.com/..."
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Organizer Label</Label>
              <Input
                type="text"
                value={upEvOrganizer}
                onChange={(e) => setUpEvOrganizer(e.target.value)}
                placeholder="msf Malappuram District Committee"
                className="mt-1 h-auto rounded-xl border-slate-300 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">
                Event Poster or Banner (Optional)
              </Label>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="upcoming-event-poster"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#056037] hover:text-[#056037]"
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {upEvPosterData ? "Change image" : "Upload image"}
                </label>
                <input
                  id="upcoming-event-poster"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="sr-only"
                  onChange={async (event) => {
                    const file = event.currentTarget.files?.[0];
                    if (!file) return;
                    if (file.size > 3.5 * 1024 * 1024) {
                      notify("err", "Choose an image smaller than 3.5 MB.");
                      event.currentTarget.value = "";
                      return;
                    }
                    try {
                      setUpEvPosterData(await fileToDataUrl(file));
                    } catch {
                      notify("err", "Could not read the selected image.");
                    }
                  }}
                />
                {(upEvPosterData || upEvPosterSrc) && (
                  <img
                    src={upEvPosterData || upEvPosterSrc}
                    alt="Event poster preview"
                    className="h-16 w-24 rounded-lg border border-slate-200 object-cover"
                  />
                )}
                {(upEvPosterData || upEvPosterSrc) && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => {
                      setUpEvPosterData(undefined);
                      setUpEvPosterSrc("");
                    }}
                    className="rounded-full text-xs text-slate-500"
                  >
                    Remove
                  </Button>
                )}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                PNG, JPG, WebP, or GIF. Maximum size 3.5 MB.
              </p>
            </div>

            <div>
              <Label className="text-xs font-bold">
                Short Note (Optional)
              </Label>
              <Textarea
                rows={2}
                value={upEvDesc}
                onChange={(e) => setUpEvDesc(e.target.value)}
                placeholder="Key agenda, guest, or instructions..."
                className="mt-1 rounded-xl border-slate-300 px-3.5 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setScheduleEventOpen(false)}
                className="rounded-full text-xs font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={upEvSaving}
                disabled={upEvSaving}
                className="rounded-full bg-[#056037] px-5 text-xs font-bold text-white hover:bg-[#0a7f4b]"
              >
                {upEvSaving
                  ? "Saving..."
                  : editingUpcomingId
                    ? "Update Scheduled Event"
                    : "Publish Upcoming Event"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      <PhotoCropModal
        src={mCropModalSrc}
        onCancel={() => setMCropModalSrc(null)}
        onApply={(cropped) => {
          setMPhotoData(cropped);
          setMPhotoPreview(cropped);
          setMCropModalSrc(null);
        }}
      />
      <PosterPreviewDialog
        preview={posterPreview}
        onClose={() => setPosterPreview(null)}
      />
      <ConstituencyDetailDialog
        constituency={inspectingConstituency}
        account={
          inspectingConstituency
            ? orgAccounts.find(
                (a) =>
                  a.role === "constituency" &&
                  a.constituencyId === inspectingConstituency.id,
              )
            : undefined
        }
        localBodyAccounts={orgAccounts.filter((a) => a.role === "localbody")}
        panchayaths={cms?.panchayaths ?? []}
        unitsWards={unitsWards}
        conferences={cms?.unitConferences ?? []}
        committeeMembers={cms?.committeeMembers ?? []}
        onSelectConference={(uc) => {
          setInspectingConstituency(null);
          setSelectedUnitConf(uc);
        }}
        onClose={() => setInspectingConstituency(null)}
      />
    </div>
  );
}
