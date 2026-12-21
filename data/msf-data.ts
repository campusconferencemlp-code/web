export type WingCategory = "College" | "Higher Secondary" | "Haritha";

export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "O+" | "O-" | "AB+" | "AB-";

export const HIGHER_COMMITTEE_POSITIONS = [
  "District Working Committee Member",
  "State Committee Member",
  "State Working Committee Member",
  "District Sub Committee Chairperson",
  "District Sub Committee Convenor",
  "District Wing Convenor",
  "Sub-committee Chairman",
  "Sub-committee Convenor",
  "Wing Convenor",
] as const;

export type HigherCommitteePosition =
  (typeof HIGHER_COMMITTEE_POSITIONS)[number];

export interface CommitteeMemberRecord {
  id: string;
  name: string;
  role: string;
  level: "district" | "constituency";
  constituency: string;
  panchayath?: string;
  unitName?: string;
  higherPosition?: string;
  subCommitteeName?: string;
  displayOrder?: number;
  zone: "North" | "Central" | "Coastal" | "East" | "District";
  phone: string;
  bloodGroup: BloodGroup | "";
  email: string;
  instagram: string;
  facebook: string;
  photoSrc?: string;
  stampColor: string;
  qrCodeId: string;
}

export interface ConstituencyMeta {
  id: string;
  name: string;
  zone: "North" | "Central" | "Coastal" | "East";
  charteredUnits: number;
  targetUnits: number;
}

export const TEST_CONSTITUENCY_ID = "test-constituency";

export function isPublicConstituency(id: string): boolean {
  return id !== TEST_CONSTITUENCY_ID;
}

export interface EventPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface EventItem {
  id: string;
  tag: string;
  category: "Convention" | "Academic" | "Haritha" | "Solidarity";
  title: string;
  subtitle: string;
  date: string;
  venue: string;
  attendance: string;
  imageSrc: string;
  imageAlt: string;
  wing: string;
  report: {
    overview: string;
    outcomes: string[];
    coordinator: string;
  };
  photos: EventPhoto[];
}

export interface InstagramPost {
  id: string;
  handle: string;
  timestamp: string;
  caption: string;
  location: string;
  likes: string;
  imageSrc: string;
  imageAlt: string;
  url: string;
}

export interface CircularItem {
  id: string;
  refNumber?: string;
  title: string;
  description?: string;
  issuedDate: string;
  category?: string;
  targetAudience?: "both" | "constituency" | "localbody";
  targetConstituencyId?: string;
  targetConstituencyName?: string;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSizeLabel?: string;
}

export interface UpcomingScheduleItem {
  id: string;
  kind: "event" | "unit";
  title: string;
  date: string;
  time?: string;
  venue: string;
  locationLink?: string;
  constituency?: string;
  panchayath?: string;
  wardNo?: string;
  organizerLabel: string;
  description?: string;
  posterSrc?: string;
  createdByRole: "admin" | "constituency" | "localbody";
  createdAt: string;
}

export interface NewsArticle {
  id: string;
  publisherId: "newindianexpress" | "onmanorama" | "thehindu";
  publisherName: string;
  date: string;
  publishedAt: string;
  url: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  video?: boolean;
}

export interface ArchiveLeader {
  id: string;
  name: string;
  duration: string;
  photoSrc: string;
}

export interface GalleryFolder {
  id: string;
  name: string;
  eventId?: string;
  eventIds?: string[];
  description?: string;
  location?: string;
  date?: string;
  coverSrc?: string;
}

export interface GalleryPhoto {
  id: string;
  folderId?: string;
  title: string;
  album: string;
  location: string;
  date: string;
  src: string;
  alt: string;
}

export interface UnitCommitteeMemberInput {
  name: string;
  phone?: string;
  email?: string;
  bloodGroup?: BloodGroup | "";
  photoSrc?: string;
  panchayath?: string;
  unitName?: string;
}

export interface WorkingCommitteeNomineeInput {
  name: string;
  phone?: string;
  bloodGroup?: BloodGroup | "";
  panchayath?: string;
  unitName: string;
  position: string;
}

export type CampaignUnitStatus = "completed" | "scheduled" | "pending";

export type CampaignLevel = "unit" | "constituency" | "panchayath";

export interface CampaignItem {
  id: string;
  title: string;
  description?: string;
  bannerSrc?: string;
  level: CampaignLevel;
  isOpen: boolean;
  targetDate?: string;
  trackingMode: "unit_conference" | "custom";
  unitStatuses?: Record<string, CampaignUnitStatus>;
  createdAt: string;
}

export const DISTRICT_UNIT_CAMPAIGN_ID = "district-unit-campaign";

export const DEFAULT_DISTRICT_UNIT_CAMPAIGN: CampaignItem = {
  id: DISTRICT_UNIT_CAMPAIGN_ID,
  title: "District Unit Campaign",
  description:
    "District-wide unit formation drive mobilizing student units across all 16 Assembly Constituencies and local bodies in Malappuram.",
  bannerSrc: "/images/page-hero-banner.jpg",
  level: "unit",
  isOpen: true,
  trackingMode: "unit_conference",
  unitStatuses: {},
  createdAt: "2026-01-01T00:00:00.000Z",
};

export function mergeDefaultCampaigns(raw: CampaignItem[]): CampaignItem[] {
  const normalized = raw.map((c) => ({
    ...c,
    level: (c.level === "constituency" || c.level === "panchayath"
      ? c.level
      : "unit") as CampaignLevel,
    isOpen: c.isOpen !== false,
  }));
  if (normalized.some((c) => c.id === DISTRICT_UNIT_CAMPAIGN_ID)) {
    return normalized;
  }
  return [DEFAULT_DISTRICT_UNIT_CAMPAIGN, ...normalized];
}

export type TemplateFontKey =
  | "anek-malayalam"
  | "gilroy"
  | "vaaka"
  | "mono"
  | "sans";

export interface TemplateImageBoxConfig {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  visible?: boolean;
}

export interface TemplateTextFieldConfig {
  id: string;
  label: string;
  x: number;
  y: number;
  fontSize: number;
  lineHeight?: number;
  fontFamily: TemplateFontKey;
  fontWeight: "300" | "400" | "500" | "600" | "700" | "800";
  color: string;
  align: "left" | "center" | "right";
  visible: boolean;
}

export interface PosterLayoutConfig {
  presidentPhoto: TemplateImageBoxConfig;
  secretaryPhoto: TemplateImageBoxConfig;
  treasurerPhoto: TemplateImageBoxConfig;
  fields: TemplateTextFieldConfig[];
}

export interface CertificateLayoutConfig {
  qrBox: TemplateImageBoxConfig;
  fields: TemplateTextFieldConfig[];
}

export interface SchedulePosterLayoutConfig {
  unitName: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
  date: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
  time: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
  venue: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
  panchayath: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
  constituency: {
    xPct: number;
    yPct: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    align: "left" | "center" | "right";
  };
}

export interface UnitTemplateSettings {
  posterTemplateSrc?: string;
  certificateTemplateSrc?: string;
  schedulePosterTemplateSrc?: string;
  districtPresidentName?: string;
  districtSecretaryName?: string;
  posterAccentColor?: string;
  certificateAccentColor?: string;
  posterLayout?: PosterLayoutConfig;
  certificateLayout?: CertificateLayoutConfig;
  schedulePosterLayout?: SchedulePosterLayoutConfig;
}

export type UnitReviewStatus = "pending" | "approved" | "rejected";

export function isUnitConferenceApproved(
  uc: Pick<UnitConferenceItem, "reviewStatus">,
): boolean {
  return uc.reviewStatus !== "pending" && uc.reviewStatus !== "rejected";
}

export interface UnitConferenceItem {
  id: string;
  unitName: string;
  unitNameMl?: string;
  wardNo?: string;
  constituency: string;
  panchayath?: string;
  zone: "North" | "Central" | "Coastal" | "East";
  wing: WingCategory;
  date: string;
  delegates: number;
  president: string;
  secretary: string;
  treasurer?: string;
  photoSrc: string;
  photoAlt: string;
  inaugurationPhotoSrc?: string;
  audiencePhotoSrc?: string;
  affiliationCode?: string;
  reviewStatus?: UnitReviewStatus;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  committee?: {
    president: UnitCommitteeMemberInput;
    generalSecretary: UnitCommitteeMemberInput;
    treasurer: UnitCommitteeMemberInput;
    vicePresidents: UnitCommitteeMemberInput[];
    jointSecretaries: UnitCommitteeMemberInput[];
  };
}

export const QUICK_STRIP_ITEMS = [
  {
    id: "committee",
    title: "Committee",
    subtitle: "District & 16 constituency leaders",
    href: "/committee",
  },
  {
    id: "events",
    title: "Events",
    subtitle: "Reports, photos & programmes",
    href: "/events",
  },
  {
    id: "units",
    title: "Unit Campaign",
    subtitle: "Live statistics & conferences",
    href: "/units",
  },
] as const;

export const INSTAGRAM_HANDLE = "@msf_malappuram_dc_official";
export const INSTAGRAM_URL = "https://www.instagram.com/msf_malappuram_dc_official/";

// Real CMS records are stored in Cloudflare D1 / Admin Portal (zero sample records)
export const EVENTS_DATA: EventItem[] = [];
export const INSTAGRAM_POSTS: InstagramPost[] = [];
export const CIRCULARS_DATA: CircularItem[] = [];
export const GALLERY_FOLDERS: GalleryFolder[] = [];
export const GALLERY_PHOTOS: GalleryPhoto[] = [];
export const INITIAL_UNIT_CONFERENCES: UnitConferenceItem[] = [];
export const INITIAL_UPCOMING_EVENTS: UpcomingScheduleItem[] = [];
export const DEFAULT_COMMITTEE_MEMBERS: CommitteeMemberRecord[] = [];

const RAW_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "thehindu-campus-express",
    publisherId: "thehindu",
    publisherName: "The Hindu",
    date: "08 Oct 2026",
    publishedAt: "2026-10-08T21:20:17+05:30",
    url: "https://www.thehindu.com/news/national/kerala/msf-campus-express-campaign-to-conclude-on-oct-9/article71560543.ece",
    title: "msf ‘Campus Express’ campaign to conclude on Oct. 9",
    excerpt:
      "The msf Campus Express outreach toured colleges across Malappuram including Mankada, Perinthalmanna, Tirurkad, and Ramapuram before concluding on October 9.",
    imageSrc: "/images/news/hindu-campus-express.jpg",
    imageAlt: "msf Campus Express outreach photograph from The Hindu",
  },
  {
    id: "onmanorama-onam-cyber-action",
    publisherId: "onmanorama",
    publisherName: "Onmanorama",
    date: "03 Sep 2026",
    publishedAt: "2026-09-03T17:35:31+05:30",
    url: "https://www.onmanorama.com/news/kerala/2026/09/03/morphed-images-of-female-students-from-onam-event-surface-in-malappuram-msf-seeks-police-action.html",
    title:
      "Morphed images of female students from Onam event surface in Malappuram; msf seeks police action",
    excerpt:
      "msf Malappuram approached the District Police Chief seeking urgent cybercrime investigation and strict action against circulation of morphed photos of college women.",
    imageSrc: "/images/news/onmanorama-msf.jpg",
    imageAlt: "msf banner photo used in Onmanorama report on Malappuram police action",
  },
  {
    id: "nie-staff-resolution",
    publisherId: "newindianexpress",
    publisherName: "The New Indian Express",
    date: "06 Jul 2026",
    publishedAt: "2026-07-06T02:33:31Z",
    url: "https://www.newindianexpress.com/states/kerala/2026/Jul/06/msf-resolution-targets-league-ministers-over-staff-appointments",
    title: "msf resolution targets League ministers over staff appointments",
    excerpt:
      "The msf Malappuram district committee adopted a resolution urging transparency and recognition of grassroots student activists in ministerial personal staff appointments.",
    imageSrc: "/images/news/nie-staff.jpg",
    imageAlt: "msf speaker addressing a meeting reported by The New Indian Express",
  },
  {
    id: "featured-msf-video",
    publisherId: "thehindu",
    publisherName: "msf Malappuram",
    date: "Featured video",
    publishedAt: "2026-12-18T00:00:00+05:30",
    url: "https://youtu.be/HDo28DZonRU?si=u8njqvTinWhtoHkZ",
    title: "Featured msf video",
    excerpt: "Watch the featured video from msf Malappuram on YouTube.",
    imageSrc: "https://img.youtube.com/vi/HDo28DZonRU/hqdefault.jpg",
    imageAlt: "Thumbnail for the featured msf Malappuram YouTube video",
    video: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [...RAW_NEWS_ARTICLES].sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
);

export const DISTRICT_METRICS = [
  { label: "Assembly Constituencies", value: "16", detail: "District network" },
  { label: "Active Units Formed", value: "0", detail: "Unit campaign live" },
  { label: "Unit Conferences", value: "0", detail: "Logged this term" },
] as const;

export const UNIT_CAMPAIGN_TOTAL_TARGET = 2000;

export const CONSTITUENCY_COMMITTEES: ConstituencyMeta[] = [
  { id: "malappuram", name: "Malappuram", zone: "Central", charteredUnits: 0, targetUnits: 0 },
  { id: "manjeri", name: "Manjeri", zone: "Central", charteredUnits: 0, targetUnits: 0 },
  { id: "perinthalmanna", name: "Perinthalmanna", zone: "East", charteredUnits: 0, targetUnits: 0 },
  { id: "tirur", name: "Tirur", zone: "Coastal", charteredUnits: 0, targetUnits: 0 },
  { id: "kondotty", name: "Kondotty", zone: "North", charteredUnits: 0, targetUnits: 0 },
  { id: "nilambur", name: "Nilambur", zone: "East", charteredUnits: 0, targetUnits: 0 },
  { id: "kottakkal", name: "Kottakkal", zone: "Central", charteredUnits: 0, targetUnits: 0 },
  { id: "ponnani", name: "Ponnani", zone: "Coastal", charteredUnits: 0, targetUnits: 0 },
  { id: "tirurangadi", name: "Tirurangadi", zone: "Coastal", charteredUnits: 0, targetUnits: 0 },
  { id: "vengara", name: "Vengara", zone: "Central", charteredUnits: 0, targetUnits: 0 },
  { id: "tanur", name: "Tanur", zone: "Coastal", charteredUnits: 0, targetUnits: 0 },
  { id: "wandoor", name: "Wandoor", zone: "East", charteredUnits: 0, targetUnits: 0 },
  { id: "eranad", name: "Eranad", zone: "North", charteredUnits: 0, targetUnits: 0 },
  { id: "vallikkunnu", name: "Vallikkunnu", zone: "North", charteredUnits: 0, targetUnits: 0 },
  { id: "mankada", name: "Mankada", zone: "East", charteredUnits: 0, targetUnits: 0 },
  { id: "thavanur", name: "Thavanur", zone: "Coastal", charteredUnits: 0, targetUnits: 0 },
  { id: TEST_CONSTITUENCY_ID, name: "testConstituency", zone: "Central", charteredUnits: 0, targetUnits: 0 },
];

export const PUBLIC_CONSTITUENCY_COMMITTEES = CONSTITUENCY_COMMITTEES.filter(
  (constituency) => isPublicConstituency(constituency.id),
);

export const DISTRICT_ARCHIVE_LEADERS: ArchiveLeader[] = [
  {
    id: "leader-ch-muhammed-koya",
    name: "CH Muhammed Koya",
    duration: "1927–1983",
    photoSrc: "/images/leaders/ch-muhammed-koya.jpg",
  },
  {
    id: "leader-muhammad-ali-shihab",
    name: "Panakkad Sayed Muhammad Ali Shihab Thangal",
    duration: "1936–2009",
    photoSrc: "/images/leaders/shihab-thangal.jpg",
  },
  {
    id: "leader-hyder-ali-shihab",
    name: "Panakkad Sayed Hyder Ali Shihab Thangal",
    duration: "1947–2022",
    photoSrc: "/images/leaders/hyderali-thangal.jpg",
  },
  {
    id: "leader-seethi-sahib",
    name: "K. M. Seethi Sahib",
    duration: "1899–1961",
    photoSrc: "/images/leaders/seethi-sahib.jpg",
  },
  {
    id: "leader-e-ahammed",
    name: "E Ahammed",
    duration: "1938–2017",
    photoSrc: "/images/leaders/e-ahammed.jpg",
  },
];

export const STAMP_PALETTE = [
  "#0f8a3c",
  "#d92d20",
  "#1d56d4",
  "#eab308",
  "#c026d3",
  "#6d28d9",
  "#ea580c",
] as const;

/**
 * Formats small early-campaign percentages (e.g. 1 / 2000 = 0.05%) without rounding down to 0%,
 * and provides a minimum visible indicator width whenever at least one unit is formed.
 */
export function formatCampaignProgress(
  formed: number,
  target: number,
): { label: string; barValue: number } {
  if (target <= 0 || formed <= 0) {
    return { label: "0", barValue: 0 };
  }
  const pct = Math.min(100, (formed / target) * 100);
  const label =
    pct < 0.1
      ? pct.toFixed(2)
      : pct < 10
        ? pct.toFixed(1).replace(/\.0$/, "")
        : String(Math.round(pct));
  return {
    label,
    barValue: Math.max(2, Math.round(pct * 100) / 100),
  };
}
