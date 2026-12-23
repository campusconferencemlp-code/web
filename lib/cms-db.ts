import { promises as fs, mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  CONSTITUENCY_COMMITTEES,
  DEFAULT_COMMITTEE_MEMBERS,
  DISTRICT_METRICS,
  EVENTS_DATA,
  GALLERY_FOLDERS,
  GALLERY_PHOTOS,
  INITIAL_UNIT_CONFERENCES,
  INSTAGRAM_POSTS,
  isPublicConstituency,
  isUnitConferenceApproved,
  mergeDefaultCampaigns,
  UNIT_CAMPAIGN_TOTAL_TARGET,
  type BloodGroup,
  type CampaignItem,
  type CircularItem,
  type CommitteeMemberRecord,
  type EventItem,
  type GalleryFolder,
  type GalleryPhoto,
  type InstagramPost,
  type UnitCommitteeMemberInput,
  type UnitConferenceItem,
  type UnitTemplateSettings,
  type UpcomingScheduleItem,
} from "@/data/msf-data";
import {
  d1Batch,
  d1BatchQuery,
  d1Query,
  isD1Configured,
  type D1Statement,
} from "@/lib/cloudflare-d1";
import { isR2Configured, uploadToR2 } from "@/lib/cloudflare-r2";

export interface AboutSettings {
  eyebrow: string;
  headline: string;
  summary: string;
  unitCampaignTarget: number;
  heroImageSrc?: string;
  heroCtaLabel?: string;
  heroCtaHref?: string;
  campaignCtaLabel?: string;
  campaignCtaHref?: string;
  metrics: Array<{ label: string; value: string; detail: string }>;
}

export interface ConstituencyRecord {
  id: string;
  name: string;
  zone: "North" | "Central" | "Coastal" | "East";
  charteredUnits: number;
  targetUnits: number;
}

export interface PanchayathRecord {
  id: string;
  constituencyId: string;
  constituencyName: string;
  name: string;
  kind: "Municipality" | "Grama Panchayath";
  formedUnits: number;
  targetUnits: number;
  activeCampuses: number;
  status: "Completed" | "On Track" | "Attention";
}

export interface AuditLogEntry {
  id: number;
  actor: string;
  action: string;
  entity: string;
  detail: string;
  createdAt: string;
}

export interface UnitConferenceArchiveImage {
  id: string;
  photoSrc: string;
  photoAlt: string;
}

export interface CmsSnapshot {
  about: AboutSettings;
  unitTemplates: UnitTemplateSettings;
  events: EventItem[];
  feedPosts: InstagramPost[];
  circulars: CircularItem[];
  upcomingEvents: UpcomingScheduleItem[];
  campaigns: CampaignItem[];
  galleryFolders: GalleryFolder[];
  gallery: GalleryPhoto[];
  constituencies: ConstituencyRecord[];
  panchayaths: PanchayathRecord[];
  unitConferences: UnitConferenceItem[];
  committeeMembers: CommitteeMemberRecord[];
  auditLogs: AuditLogEntry[];
}

export const DEFAULT_UNIT_TEMPLATES: UnitTemplateSettings = {
  districtPresidentName: "District President",
  districtSecretaryName: "District General Secretary",
  posterAccentColor: "#056037",
  certificateAccentColor: "#056037",
};

const DEFAULT_ABOUT: AboutSettings = {
  eyebrow: "About msf Malappuram",
  headline:
    "Standing with every student across Malappuram's schools, colleges & universities.",
  summary:
    "Inspired by the educational renaissance championed by Prof. C.H. Muhammed Koya, msf Malappuram works for Plus One seat parity, transparent Calicut University governance, Haritha women's empowerment, and grassroots student solidarity across 16 constituencies.",
  unitCampaignTarget: UNIT_CAMPAIGN_TOTAL_TARGET,
  heroImageSrc: "/images/hero-showcase.jpg",
  heroCtaLabel: "Unit Registration",
  heroCtaHref: "/units?report=1",
  campaignCtaLabel: "Explore Unit Tally",
  campaignCtaHref: "/units",
  metrics: [...DISTRICT_METRICS],
};

// Local bodies are populated exclusively by Constituency logins (zero pre-seeded local bodies).
const SEED_PANCHAYATHS_BY_CONST: Record<
  string,
  Array<[string, "Municipality" | "Grama Panchayath"]>
> = {};

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS feed_posts (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS circulars (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS upcoming_events (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery_folders (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery_photos (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS constituencies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  zone TEXT NOT NULL,
  chartered_units INTEGER NOT NULL,
  target_units INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS panchayaths (
  id TEXT PRIMARY KEY,
  constituency_id TEXT NOT NULL,
  constituency_name TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL,
  formed_units INTEGER NOT NULL,
  target_units INTEGER NOT NULL,
  active_campuses INTEGER NOT NULL,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS unit_conferences (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS committee_members (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS org_accounts (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  constituency_id TEXT NOT NULL,
  constituency_name TEXT NOT NULL,
  panchayath_id TEXT,
  panchayath_name TEXT,
  panchayath_kind TEXT,
  setup_completed INTEGER NOT NULL DEFAULT 0,
  committee_json TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS units_wards (
  id TEXT PRIMARY KEY,
  panchayath_id TEXT NOT NULL,
  panchayath_name TEXT NOT NULL,
  constituency_id TEXT NOT NULL,
  constituency_name TEXT NOT NULL,
  ward_name TEXT NOT NULL,
  ward_number TEXT NOT NULL,
  formed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  detail TEXT NOT NULL,
  created_at TEXT NOT NULL
);
`;

const DB_PATH = path.join(process.cwd(), "data", "msf-cms.db");

let localDbSingleton: DatabaseSync | null = null;
let initPromise: Promise<void> | null = null;
let cachedSnapshot: CmsSnapshot | null = null;
let cacheExpiresAt = 0;
let inflightSnapshot: Promise<CmsSnapshot> | null = null;

const SNAPSHOT_TTL_MS = 30_000;

export function invalidateCmsCache(): void {
  cachedSnapshot = null;
  cacheExpiresAt = 0;
  inflightSnapshot = null;
}

function computeStatus(
  formed: number,
  target: number,
): "Completed" | "On Track" | "Attention" {
  if (target <= 0) return "Attention";
  if (formed >= target) return "Completed";
  if (formed / target >= 0.55) return "On Track";
  return "Attention";
}

function getLocalDb(): DatabaseSync {
  if (localDbSingleton) return localDbSingleton;

  mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  localDbSingleton = db;
  return db;
}

async function rawQuery<T = Record<string, unknown>>(
  sql: string,
  params: Array<string | number | null> = [],
): Promise<T[]> {
  if (isD1Configured()) {
    return d1Query<T>(sql, params);
  }
  const db = getLocalDb();
  const stmt = db.prepare(sql);
  if (/^\s*select\b/i.test(sql)) {
    return stmt.all(...params) as T[];
  }
  stmt.run(...params);
  return [];
}

async function rawBatch(statements: D1Statement[]): Promise<void> {
  if (statements.length === 0) return;
  if (isD1Configured()) {
    await d1Batch(statements);
    return;
  }
  const db = getLocalDb();
  db.exec("BEGIN;");
  try {
    for (const s of statements) {
      db.prepare(s.sql).run(...(s.params ?? []));
    }
    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
}

async function applyUnitAndConstituencyReset(): Promise<void> {
  const marker = "reset_registered_units_and_kt_setup_v1";
  const applied = await rawQuery<{ value: string }>(
    "SELECT value FROM site_settings WHERE key = ?",
    [marker],
  );
  if (applied.length > 0) return;

  const members = await rawQuery<{ id: string; payload: string }>(
    "SELECT id, payload FROM committee_members",
  );
  const schedules = await rawQuery<{ id: string; payload: string }>(
    "SELECT id, payload FROM upcoming_events",
  );
  const memberDeletes = members.flatMap((row) => {
    try {
      const member = JSON.parse(row.payload) as CommitteeMemberRecord;
      return member.level === "constituency" &&
        ["kottakkal", "tanur"].includes(member.constituency.toLowerCase())
        ? [{ sql: "DELETE FROM committee_members WHERE id = ?", params: [row.id] }]
        : [];
    } catch {
      return [];
    }
  });
  const scheduleDeletes = schedules.flatMap((row) => {
    try {
      const schedule = JSON.parse(row.payload) as UpcomingScheduleItem;
      return schedule.kind === "unit" &&
        ["kottakkal", "tanur"].includes(String(schedule.constituency ?? "").toLowerCase())
        ? [{ sql: "DELETE FROM upcoming_events WHERE id = ?", params: [row.id] }]
        : [];
    } catch {
      return [];
    }
  });

  await rawBatch([
    { sql: "DELETE FROM unit_conferences" },
    { sql: "DELETE FROM units_wards" },
    { sql: "UPDATE panchayaths SET formed_units = 0, status = 'Attention'" },
    { sql: "UPDATE constituencies SET chartered_units = 0" },
    { sql: "DELETE FROM panchayaths WHERE constituency_id IN (?, ?)", params: ["kottakkal", "tanur"] },
    { sql: "DELETE FROM org_accounts WHERE role = 'localbody' AND constituency_id IN (?, ?)", params: ["kottakkal", "tanur"] },
    { sql: "UPDATE org_accounts SET setup_completed = 0, committee_json = NULL WHERE role = 'constituency' AND constituency_id IN (?, ?)", params: ["kottakkal", "tanur"] },
    { sql: "UPDATE constituencies SET chartered_units = 0, target_units = 0 WHERE id IN (?, ?)", params: ["kottakkal", "tanur"] },
    ...memberDeletes,
    ...scheduleDeletes,
    { sql: "INSERT INTO constituencies (id, name, zone, chartered_units, target_units) VALUES (?, ?, ?, 0, 0) ON CONFLICT(id) DO NOTHING", params: ["test-constituency", "testConstituency", "Central"] },
    { sql: "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO NOTHING", params: [marker, new Date().toISOString()] },
  ]);
}

async function applyLocalbodyLoginReset(): Promise<void> {
  const marker = "reset_localbody_logins_v1";
  const applied = await rawQuery<{ value: string }>(
    "SELECT value FROM site_settings WHERE key = ?",
    [marker],
  );
  if (applied.length > 0) return;

  const schedules = await rawQuery<{ id: string; payload: string }>(
    "SELECT id, payload FROM upcoming_events",
  );
  const scheduleDeletes = schedules.flatMap((row) => {
    try {
      const schedule = JSON.parse(row.payload) as UpcomingScheduleItem;
      return schedule.createdByRole === "localbody"
        ? [{ sql: "DELETE FROM upcoming_events WHERE id = ?", params: [row.id] }]
        : [];
    } catch {
      return [];
    }
  });

  await rawBatch([
    { sql: "DELETE FROM org_accounts WHERE role = 'localbody'" },
    ...scheduleDeletes,
    { sql: "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO NOTHING", params: [marker, new Date().toISOString()] },
  ]);
}

async function countTable(table: string): Promise<number> {
  const rows = await rawQuery<{ c: number | string }>(
    `SELECT COUNT(*) as c FROM ${table}`,
  );
  return Number(rows[0]?.c ?? 0);
}

async function ensureInitialized(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      if (isD1Configured()) {
        // Fast check: 1 query instead of running full DDL + 7 count queries on warm DBs
        try {
          const check = await d1Query<{
            ok: number | string;
            gf: number | string;
            oa: number | string;
            uw: number | string;
            circ: number | string;
            ue: number | string;
          }>(
            "SELECT (SELECT COUNT(*) FROM site_settings WHERE key = ?) as ok, (SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='gallery_folders') as gf, (SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='org_accounts') as oa, (SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='units_wards') as uw, (SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='circulars') as circ, (SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='upcoming_events') as ue",
            ["about"],
          );
          if (
            Number(check[0]?.ok) > 0 &&
            Number(check[0]?.gf) > 0 &&
            Number(check[0]?.oa) > 0 &&
            Number(check[0]?.uw) > 0 &&
            Number(check[0]?.circ) > 0 &&
            Number(check[0]?.ue) > 0
          ) {
            await applyUnitAndConstituencyReset();
            await applyLocalbodyLoginReset();
            return;
          }
        } catch {
          // Table does not exist yet — fall through to schema creation & seed
        }
        await d1Query(SCHEMA_SQL);
      } else {
        getLocalDb().exec(SCHEMA_SQL);
      }

      const [
        settingsCount,
        eventsCount,
        feedCount,
        folderCount,
        galleryCount,
        constCount,
        ucCount,
        committeeCount,
      ] = await Promise.all([
        countTable("site_settings"),
        countTable("events"),
        countTable("feed_posts"),
        countTable("gallery_folders"),
        countTable("gallery_photos"),
        countTable("constituencies"),
        countTable("unit_conferences"),
        countTable("committee_members"),
      ]);

      const seedStatements: D1Statement[] = [];

      if (settingsCount === 0) {
        seedStatements.push({
          sql: "INSERT INTO site_settings (key, value) VALUES (?, ?)",
          params: ["about", JSON.stringify(DEFAULT_ABOUT)],
        });
      }

      if (eventsCount === 0) {
        EVENTS_DATA.forEach((ev, idx) => {
          seedStatements.push({
            sql: "INSERT INTO events (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [ev.id, idx, JSON.stringify(ev)],
          });
        });
      }

      if (feedCount === 0) {
        INSTAGRAM_POSTS.forEach((p, idx) => {
          seedStatements.push({
            sql: "INSERT INTO feed_posts (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [p.id, idx, JSON.stringify(p)],
          });
        });
      }

      if (folderCount === 0) {
        GALLERY_FOLDERS.forEach((f, idx) => {
          seedStatements.push({
            sql: "INSERT INTO gallery_folders (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [f.id, idx, JSON.stringify(f)],
          });
        });
      }

      if (galleryCount === 0) {
        GALLERY_PHOTOS.forEach((g, idx) => {
          seedStatements.push({
            sql: "INSERT INTO gallery_photos (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [g.id, idx, JSON.stringify(g)],
          });
        });
      }

      if (constCount === 0) {
        CONSTITUENCY_COMMITTEES.forEach((c) => {
          seedStatements.push({
            sql: "INSERT INTO constituencies (id, name, zone, chartered_units, target_units) VALUES (?, ?, ?, ?, ?)",
            params: [c.id, c.name, c.zone, c.charteredUnits, c.targetUnits],
          });

          const locals = SEED_PANCHAYATHS_BY_CONST[c.id] ?? [];
          locals.forEach(([pName, pKind]) => {
            const target = c.targetUnits;
            const formed = c.charteredUnits;

            const pId = `${c.id}-${pName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            seedStatements.push({
              sql: "INSERT INTO panchayaths (id, constituency_id, constituency_name, name, kind, formed_units, target_units, active_campuses, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
              params: [
                pId,
                c.id,
                c.name,
                pName,
                pKind,
                formed,
                target,
                0,
                computeStatus(formed, target),
              ],
            });
          });
        });
      }

      if (ucCount === 0) {
        INITIAL_UNIT_CONFERENCES.forEach((uc, idx) => {
          seedStatements.push({
            sql: "INSERT INTO unit_conferences (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [uc.id, idx, JSON.stringify(uc)],
          });
        });
      }

      if (committeeCount === 0) {
        DEFAULT_COMMITTEE_MEMBERS.forEach((m, idx) => {
          seedStatements.push({
            sql: "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, ?, ?)",
            params: [m.id, idx, JSON.stringify(m)],
          });
        });
      }

      if (seedStatements.length > 0) {
        await rawBatch(seedStatements);
      }
      await applyUnitAndConstituencyReset();
      await applyLocalbodyLoginReset();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }

  return initPromise;
}

export async function dbQuery<T = Record<string, unknown>>(
  sql: string,
  params: Array<string | number | null> = [],
): Promise<T[]> {
  await ensureInitialized();
  if (!/^\s*select\b/i.test(sql)) {
    invalidateCmsCache();
  }
  return rawQuery<T>(sql, params);
}

export async function dbBatch(statements: D1Statement[]): Promise<void> {
  await ensureInitialized();
  invalidateCmsCache();
  await rawBatch(statements);
}

export async function dbReadBatch(
  statements: D1Statement[],
): Promise<Array<Array<Record<string, unknown>>>> {
  await ensureInitialized();
  if (isD1Configured()) {
    return d1BatchQuery(statements);
  }
  const db = getLocalDb();
  return statements.map(
    (s) =>
      db.prepare(s.sql).all(...(s.params ?? [])) as Array<
        Record<string, unknown>
      >,
  );
}

export async function writeAuditLog(
  actor: string,
  action: string,
  entity: string,
  detail: string,
): Promise<void> {
  await dbQuery(
    "INSERT INTO audit_logs (actor, action, entity, detail, created_at) VALUES (?, ?, ?, ?, ?)",
    [actor, action, entity, detail, new Date().toISOString()],
  );
}

export async function getCmsSnapshot(): Promise<CmsSnapshot> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    return cachedSnapshot;
  }
  if (inflightSnapshot) {
    return inflightSnapshot;
  }

  inflightSnapshot = (async () => {
    const [
      settingsRows,
      eventRows,
      feedRows,
      circularRows,
      upcomingRows,
      folderRows,
      galleryRows,
      constRows,
      panchayathRows,
      ucRows,
      committeeRows,
      auditRows,
    ] = await dbReadBatch([
      {
        sql: "SELECT key, value FROM site_settings WHERE key IN (?, ?, ?)",
        params: ["about", "unit_templates", "campaigns"],
      },
      { sql: "SELECT payload FROM events ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM feed_posts ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM circulars ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM gallery_folders ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM gallery_photos ORDER BY sort_order ASC" },
      { sql: "SELECT * FROM constituencies ORDER BY name ASC" },
      {
        sql: "SELECT * FROM panchayaths ORDER BY constituency_name ASC, name ASC",
      },
      { sql: "SELECT payload FROM unit_conferences ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM committee_members ORDER BY sort_order ASC" },
      { sql: "SELECT * FROM audit_logs ORDER BY id DESC LIMIT 25" },
    ]);

    const settingsMap = new Map<string, string>();
    for (const r of settingsRows as Array<{ key?: string; value?: string }>) {
      if (r.key && r.value) settingsMap.set(r.key, r.value);
    }
    const about: AboutSettings = settingsMap.get("about")
      ? (JSON.parse(settingsMap.get("about")!) as AboutSettings)
      : DEFAULT_ABOUT;
    const unitTemplates: UnitTemplateSettings = settingsMap.get("unit_templates")
      ? {
          ...DEFAULT_UNIT_TEMPLATES,
          ...(JSON.parse(
            settingsMap.get("unit_templates")!,
          ) as UnitTemplateSettings),
        }
      : DEFAULT_UNIT_TEMPLATES;
    let campaigns: CampaignItem[] = [];
    if (settingsMap.get("campaigns")) {
      try {
        campaigns = JSON.parse(settingsMap.get("campaigns")!) as CampaignItem[];
      } catch {
        campaigns = [];
      }
    }

    const snapshot: CmsSnapshot = {
      about,
      unitTemplates,
      events: eventRows.map((r) => JSON.parse(String(r.payload)) as EventItem),
      feedPosts: feedRows.map(
        (r) => JSON.parse(String(r.payload)) as InstagramPost,
      ),
      circulars: circularRows.map(
        (r) => JSON.parse(String(r.payload)) as CircularItem,
      ),
      upcomingEvents: upcomingRows.map(
        (r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem,
      ),
      campaigns: mergeDefaultCampaigns(campaigns),
      galleryFolders: folderRows.map(
        (r) => JSON.parse(String(r.payload)) as GalleryFolder,
      ),
      gallery: galleryRows.map(
        (r) => JSON.parse(String(r.payload)) as GalleryPhoto,
      ),
      constituencies: constRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        zone: r.zone as ConstituencyRecord["zone"],
        charteredUnits: Number(r.chartered_units),
        targetUnits: Number(r.target_units),
      })),
      panchayaths: panchayathRows.map((r) => ({
        id: String(r.id),
        constituencyId: String(r.constituency_id),
        constituencyName: String(r.constituency_name),
        name: String(r.name),
        kind: r.kind as PanchayathRecord["kind"],
        formedUnits: Number(r.formed_units),
        targetUnits: Number(r.target_units),
        activeCampuses: Number(r.active_campuses),
        status: r.status as PanchayathRecord["status"],
      })),
      unitConferences: ucRows.map(
        (r) => JSON.parse(String(r.payload)) as UnitConferenceItem,
      ),
      committeeMembers: committeeRows.map(
        (r) => JSON.parse(String(r.payload)) as CommitteeMemberRecord,
      ),
      auditLogs: auditRows.map((r) => ({
        id: Number(r.id),
        actor: String(r.actor),
        action: String(r.action),
        entity: String(r.entity),
        detail: String(r.detail),
        createdAt: String(r.created_at),
      })),
    };

    cachedSnapshot = snapshot;
    cacheExpiresAt = Date.now() + SNAPSHOT_TTL_MS;
    return snapshot;
  })().finally(() => {
    inflightSnapshot = null;
  });

  return inflightSnapshot;
}

export async function getPublicCmsSnapshot(): Promise<CmsSnapshot> {
  const snap = await getCmsSnapshot();
  return {
    ...snap,
    constituencies: snap.constituencies.filter((c) => isPublicConstituency(c.id)),
    panchayaths: snap.panchayaths.filter((p) => isPublicConstituency(p.constituencyId)),
    unitConferences: snap.unitConferences.filter(isUnitConferenceApproved),
    auditLogs: [],
  };
}

export async function getHomePageData(): Promise<
  Pick<
    CmsSnapshot,
    "about" | "events" | "feedPosts" | "upcomingEvents" | "constituencies"
  > & {
    unitConferencesCount: number;
    panchayathsCount: number;
    unitConferenceArchiveImages: UnitConferenceArchiveImage[];
  }
> {
  const weeklyArchiveImages = (
    conferences: UnitConferenceItem[],
  ): UnitConferenceArchiveImage[] => {
    const images = conferences
      .filter(isUnitConferenceApproved)
      .flatMap((conference) => {
        const inaugurationPhoto =
          conference.inaugurationPhotoSrc ||
          (conference.photoSrc &&
          conference.photoSrc !== "/images/unit-conference.jpg" &&
          conference.photoSrc !== conference.audiencePhotoSrc
            ? conference.photoSrc
            : undefined);
        const photos: UnitConferenceArchiveImage[] = [];
        if (inaugurationPhoto) {
          photos.push({
            id: `${conference.id}-inauguration`,
            photoSrc: inaugurationPhoto,
            photoAlt: "Unit conference inauguration photograph",
          });
        }
        if (
          conference.audiencePhotoSrc &&
          conference.audiencePhotoSrc !== inaugurationPhoto
        ) {
          photos.push({
            id: `${conference.id}-audience`,
            photoSrc: conference.audiencePhotoSrc,
            photoAlt: "Unit conference audience photograph",
          });
        }
        return photos;
      })
      .sort((a, b) => a.id.localeCompare(b.id));

    if (images.length < 2) return images;
    const week = Math.floor(
      (Date.now() + 4 * 24 * 60 * 60 * 1000) / (7 * 24 * 60 * 60 * 1000),
    );
    const offset = week % images.length;
    return [...images.slice(offset), ...images.slice(0, offset)];
  };

  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    const approvedConferences = cachedSnapshot.unitConferences.filter(
      isUnitConferenceApproved,
    );
    return {
      about: cachedSnapshot.about,
      events: cachedSnapshot.events,
      feedPosts: cachedSnapshot.feedPosts,
      upcomingEvents: cachedSnapshot.upcomingEvents,
      constituencies: cachedSnapshot.constituencies.filter((c) => isPublicConstituency(c.id)),
      unitConferencesCount: approvedConferences.length,
      panchayathsCount: cachedSnapshot.panchayaths.length,
      unitConferenceArchiveImages: weeklyArchiveImages(approvedConferences),
    };
  }
  const [
    aboutRows,
    eventRows,
    feedRows,
    upcomingRows,
    constRows,
    ucRows,
    panCountRows,
  ] = await dbReadBatch([
    { sql: "SELECT value FROM site_settings WHERE key = ?", params: ["about"] },
    { sql: "SELECT payload FROM events ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM feed_posts ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
    {
      sql: "SELECT id, name, zone, chartered_units, target_units FROM constituencies ORDER BY name ASC",
    },
    { sql: "SELECT payload FROM unit_conferences" },
    { sql: "SELECT COUNT(*) as c FROM panchayaths" },
  ]);
  const aboutRow = aboutRows[0] as { value?: string } | undefined;
  const approvedConferences = ucRows.flatMap((r) => {
    try {
      const conference = JSON.parse(String(r.payload)) as UnitConferenceItem;
      return isUnitConferenceApproved(conference) ? [conference] : [];
    } catch {
      return [];
    }
  });
  return {
    about: aboutRow?.value
      ? (JSON.parse(aboutRow.value) as AboutSettings)
      : DEFAULT_ABOUT,
    events: eventRows.map((r) => JSON.parse(String(r.payload)) as EventItem),
    feedPosts: feedRows.map(
      (r) => JSON.parse(String(r.payload)) as InstagramPost,
    ),
    upcomingEvents: upcomingRows.map(
      (r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem,
    ),
    constituencies: constRows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      zone: r.zone as ConstituencyRecord["zone"],
      charteredUnits: Number(r.chartered_units),
      targetUnits: Number(r.target_units),
    })).filter((c) => isPublicConstituency(c.id)),
    unitConferencesCount: approvedConferences.length,
    panchayathsCount: Number(
      (panCountRows[0] as { c?: number | string } | undefined)?.c ?? 0,
    ),
    unitConferenceArchiveImages: weeklyArchiveImages(approvedConferences),
  };
}

export async function getCommitteePageData(): Promise<CommitteeMemberRecord[]> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    return cachedSnapshot.committeeMembers;
  }
  const rows = await dbQuery<{ payload: string }>(
    "SELECT payload FROM committee_members ORDER BY sort_order ASC",
  );
  return rows.map((r) => JSON.parse(String(r.payload)) as CommitteeMemberRecord);
}

export async function getEventsPageData(): Promise<EventItem[]> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    return cachedSnapshot.events;
  }
  const rows = await dbQuery<{ payload: string }>(
    "SELECT payload FROM events ORDER BY sort_order ASC",
  );
  return rows.map((r) => JSON.parse(String(r.payload)) as EventItem);
}

export async function getGalleryPageData(): Promise<{
  folders: GalleryFolder[];
  photos: GalleryPhoto[];
}> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    return {
      folders: cachedSnapshot.galleryFolders,
      photos: cachedSnapshot.gallery,
    };
  }
  const [folderRows, photoRows] = await dbReadBatch([
    { sql: "SELECT payload FROM gallery_folders ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM gallery_photos ORDER BY sort_order ASC" },
  ]);
  return {
    folders: folderRows.map(
      (r) => JSON.parse(String(r.payload)) as GalleryFolder,
    ),
    photos: photoRows.map(
      (r) => JSON.parse(String(r.payload)) as GalleryPhoto,
    ),
  };
}

export async function getPostersPageData(): Promise<{
  feedPosts: InstagramPost[];
  heroImageSrc?: string;
}> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    return {
      feedPosts: cachedSnapshot.feedPosts,
      heroImageSrc: cachedSnapshot.gallery[0]?.src,
    };
  }
  const [feedRows, photoRows] = await dbReadBatch([
    { sql: "SELECT payload FROM feed_posts ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM gallery_photos ORDER BY sort_order ASC LIMIT 1" },
  ]);
  const firstPhoto = photoRows[0]
    ? (JSON.parse(String(photoRows[0].payload)) as GalleryPhoto)
    : undefined;
  return {
    feedPosts: feedRows.map(
      (r) => JSON.parse(String(r.payload)) as InstagramPost,
    ),
    heroImageSrc: firstPhoto?.src,
  };
}

export function computeTotalUnitTarget(
  panchayaths: Array<{ targetUnits: number; constituencyId?: string }>,
  constituencies: Array<{ targetUnits: number; id?: string }>,
): number {
  const targetsByConstituency = new Map<string, number>();
  let unassignedPanchayathTargets = 0;

  for (const panchayath of panchayaths) {
    const target = Math.max(0, Number(panchayath.targetUnits ?? 0));
    if (panchayath.constituencyId) {
      targetsByConstituency.set(
        panchayath.constituencyId,
        (targetsByConstituency.get(panchayath.constituencyId) ?? 0) + target,
      );
    } else {
      unassignedPanchayathTargets += target;
    }
  }

  if (!panchayaths.some((p) => p.constituencyId)) {
    const panchayathTotal = panchayaths.reduce(
      (sum, p) => sum + Math.max(0, Number(p.targetUnits ?? 0)),
      0,
    );
    if (panchayathTotal > 0) return panchayathTotal;
  }

  return (
    unassignedPanchayathTargets +
    constituencies.reduce((sum, constituency) => {
      const panchayathTarget = constituency.id
        ? targetsByConstituency.get(constituency.id)
        : undefined;
      return (
        sum +
        (panchayathTarget ??
          Math.max(0, Number(constituency.targetUnits ?? 0)))
      );
    }, 0)
  );
}

export async function getCampaignsPageData(): Promise<{
  campaigns: CampaignItem[];
  constituencies: ConstituencyRecord[];
  panchayaths: PanchayathRecord[];
  unitConferences: UnitConferenceItem[];
  upcomingEvents: UpcomingScheduleItem[];
  unitCampaignTarget: number;
}> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    const publicConstituencies = cachedSnapshot.constituencies.filter((c) => isPublicConstituency(c.id));
    const publicPanchayaths = cachedSnapshot.panchayaths.filter((p) => isPublicConstituency(p.constituencyId));
    return {
      campaigns: cachedSnapshot.campaigns,
      constituencies: publicConstituencies,
      panchayaths: publicPanchayaths,
      unitConferences: cachedSnapshot.unitConferences.filter(
        isUnitConferenceApproved,
      ),
      upcomingEvents: cachedSnapshot.upcomingEvents,
      unitCampaignTarget: computeTotalUnitTarget(
        publicPanchayaths,
        publicConstituencies,
      ),
    };
  }
  const [settingsRows, constRows, panRows, ucRows, upcomingRows] =
    await dbReadBatch([
      {
        sql: "SELECT key, value FROM site_settings WHERE key IN (?, ?)",
        params: ["about", "campaigns"],
      },
      {
        sql: "SELECT id, name, zone, chartered_units, target_units FROM constituencies ORDER BY name ASC",
      },
      {
        sql: "SELECT * FROM panchayaths ORDER BY constituency_name ASC, name ASC",
      },
      { sql: "SELECT payload FROM unit_conferences ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
    ]);

  const settingsMap = new Map<string, string>();
  for (const r of settingsRows as Array<{ key?: string; value?: string }>) {
    if (r.key && r.value) settingsMap.set(r.key, r.value);
  }
  const about = settingsMap.get("about")
    ? (JSON.parse(settingsMap.get("about")!) as AboutSettings)
    : DEFAULT_ABOUT;
  let parsedCampaigns: CampaignItem[] = [];
  if (settingsMap.get("campaigns")) {
    try {
      parsedCampaigns = JSON.parse(settingsMap.get("campaigns")!) as CampaignItem[];
    } catch {
      parsedCampaigns = [];
    }
  }

  const mappedConstituencies = constRows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    zone: r.zone as ConstituencyRecord["zone"],
    charteredUnits: Number(r.chartered_units),
    targetUnits: Number(r.target_units),
  })).filter((c) => isPublicConstituency(c.id));
  const mappedPanchayaths = panRows.map((r) => ({
    id: String(r.id),
    constituencyId: String(r.constituency_id),
    constituencyName: String(r.constituency_name),
    name: String(r.name),
    kind: r.kind as PanchayathRecord["kind"],
    formedUnits: Number(r.formed_units),
    targetUnits: Number(r.target_units),
    activeCampuses: Number(r.active_campuses),
    status: r.status as PanchayathRecord["status"],
  })).filter((p) => isPublicConstituency(p.constituencyId));

  return {
    campaigns: mergeDefaultCampaigns(parsedCampaigns),
    constituencies: mappedConstituencies,
    panchayaths: mappedPanchayaths,
    unitConferences: ucRows
      .map((r) => JSON.parse(String(r.payload)) as UnitConferenceItem)
      .filter(isUnitConferenceApproved),
    upcomingEvents: upcomingRows.map(
      (r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem,
    ),
    unitCampaignTarget: computeTotalUnitTarget(
      mappedPanchayaths,
      mappedConstituencies,
    ),
  };
}

export async function getUnitsPageData(): Promise<{
  constituencies: ConstituencyRecord[];
  unitConferences: UnitConferenceItem[];
  upcomingEvents: UpcomingScheduleItem[];
  unitCampaignTarget: number;
  unitTemplates: UnitTemplateSettings;
}> {
  if (cachedSnapshot && Date.now() < cacheExpiresAt) {
    const publicConstituencies = cachedSnapshot.constituencies.filter((c) => isPublicConstituency(c.id));
    const publicPanchayaths = cachedSnapshot.panchayaths.filter((p) => isPublicConstituency(p.constituencyId));
    return {
      constituencies: publicConstituencies,
      unitConferences: cachedSnapshot.unitConferences.filter(
        isUnitConferenceApproved,
      ),
      upcomingEvents: cachedSnapshot.upcomingEvents,
      unitCampaignTarget: computeTotalUnitTarget(
        publicPanchayaths,
        publicConstituencies,
      ),
      unitTemplates: cachedSnapshot.unitTemplates,
    };
  }
  const [settingsRows, constRows, panRows, ucRows, upcomingRows] = await dbReadBatch([
    {
      sql: "SELECT key, value FROM site_settings WHERE key IN (?, ?)",
      params: ["about", "unit_templates"],
    },
    {
      sql: "SELECT id, name, zone, chartered_units, target_units FROM constituencies ORDER BY name ASC",
    },
    {
      sql: "SELECT constituency_id, target_units FROM panchayaths",
    },
    { sql: "SELECT payload FROM unit_conferences ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
  ]);
  const settingsMap = new Map<string, string>();
  for (const r of settingsRows as Array<{ key?: string; value?: string }>) {
    if (r.key && r.value) settingsMap.set(r.key, r.value);
  }
  const unitTemplates: UnitTemplateSettings = settingsMap.get("unit_templates")
    ? {
        ...DEFAULT_UNIT_TEMPLATES,
        ...(JSON.parse(
          settingsMap.get("unit_templates")!,
        ) as UnitTemplateSettings),
      }
    : DEFAULT_UNIT_TEMPLATES;
  const mappedConstituencies = constRows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    zone: r.zone as ConstituencyRecord["zone"],
    charteredUnits: Number(r.chartered_units),
    targetUnits: Number(r.target_units),
  })).filter((c) => isPublicConstituency(c.id));
  const mappedPanTargets = panRows.map((r) => ({
    constituencyId: String(r.constituency_id),
    targetUnits: Number(r.target_units),
  })).filter((p) => isPublicConstituency(p.constituencyId));
  return {
    constituencies: mappedConstituencies,
    unitConferences: ucRows
      .map((r) => JSON.parse(String(r.payload)) as UnitConferenceItem)
      .filter(isUnitConferenceApproved),
    upcomingEvents: upcomingRows.map(
      (r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem,
    ),
    unitCampaignTarget: computeTotalUnitTarget(
      mappedPanTargets,
      mappedConstituencies,
    ),
    unitTemplates,
  };
}

export async function updateUnitTemplates(
  templates: UnitTemplateSettings,
): Promise<void> {
  await dbQuery(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    ["unit_templates", JSON.stringify(templates)],
  );
}

export async function updateAboutSettings(
  about: AboutSettings,
): Promise<void> {
  await dbQuery(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    ["about", JSON.stringify(about)],
  );
}

async function upsertOrderedJson(
  table:
    | "events"
    | "feed_posts"
    | "circulars"
    | "upcoming_events"
    | "gallery_folders"
    | "gallery_photos"
    | "unit_conferences"
    | "committee_members",
  id: string,
  item: unknown,
): Promise<void> {
  const existing = await dbQuery<{ id: string }>(
    `SELECT id FROM ${table} WHERE id = ?`,
    [id],
  );
  if (existing.length > 0) {
    await dbQuery(`UPDATE ${table} SET payload = ? WHERE id = ?`, [
      JSON.stringify(item),
      id,
    ]);
  } else {
    await dbBatch([
      { sql: `UPDATE ${table} SET sort_order = sort_order + 1` },
      {
        sql: `INSERT INTO ${table} (id, sort_order, payload) VALUES (?, 0, ?)`,
        params: [id, JSON.stringify(item)],
      },
    ]);
  }
}

export async function upsertEvent(ev: EventItem): Promise<void> {
  await upsertOrderedJson("events", ev.id, ev);
}

export async function deleteEvent(id: string): Promise<void> {
  await dbQuery("DELETE FROM events WHERE id = ?", [id]);
}

export async function upsertFeedPost(post: InstagramPost): Promise<void> {
  await upsertOrderedJson("feed_posts", post.id, post);
}

export async function deleteFeedPost(id: string): Promise<void> {
  await dbQuery("DELETE FROM feed_posts WHERE id = ?", [id]);
}

export async function upsertCircular(circular: CircularItem): Promise<void> {
  await upsertOrderedJson("circulars", circular.id, circular);
}

export async function deleteCircular(id: string): Promise<void> {
  await dbQuery("DELETE FROM circulars WHERE id = ?", [id]);
}

export async function upsertCampaign(item: CampaignItem): Promise<CampaignItem[]> {
  const rows = await dbQuery<{ value: string }>(
    "SELECT value FROM site_settings WHERE key = ? LIMIT 1",
    ["campaigns"],
  );
  let list: CampaignItem[] = [];
  if (rows[0]?.value) {
    try {
      list = JSON.parse(String(rows[0].value)) as CampaignItem[];
    } catch {
      list = [];
    }
  }
  const idx = list.findIndex((c) => c.id === item.id);
  const next =
    idx >= 0
      ? list.map((c) => (c.id === item.id ? item : c))
      : [item, ...list];
  await dbQuery(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    ["campaigns", JSON.stringify(next)],
  );
  invalidateCmsCache();
  return next;
}

export async function deleteCampaign(id: string): Promise<CampaignItem[]> {
  const rows = await dbQuery<{ value: string }>(
    "SELECT value FROM site_settings WHERE key = ? LIMIT 1",
    ["campaigns"],
  );
  let list: CampaignItem[] = [];
  if (rows[0]?.value) {
    try {
      list = JSON.parse(String(rows[0].value)) as CampaignItem[];
    } catch {
      list = [];
    }
  }
  const next = list.filter((c) => c.id !== id);
  await dbQuery(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    ["campaigns", JSON.stringify(next)],
  );
  invalidateCmsCache();
  return next;
}

export async function upsertUpcomingEvent(
  item: UpcomingScheduleItem,
): Promise<void> {
  await upsertOrderedJson("upcoming_events", item.id, item);
}

export async function deleteUpcomingEvent(id: string): Promise<void> {
  await dbQuery("DELETE FROM upcoming_events WHERE id = ?", [id]);
}

async function deleteRowsById(
  table: "feed_posts" | "gallery_photos",
  ids: string[],
): Promise<number> {
  const uniqueIds = Array.from(
    new Set(ids.map((id) => id.trim()).filter(Boolean)),
  );
  if (uniqueIds.length === 0) return 0;
  const statements: D1Statement[] = uniqueIds.map((id) => ({
    sql: `DELETE FROM ${table} WHERE id = ?`,
    params: [id],
  }));
  await dbBatch(statements);
  return uniqueIds.length;
}

export async function deleteFeedPosts(ids: string[]): Promise<number> {
  return deleteRowsById("feed_posts", ids);
}

export async function upsertGalleryFolder(
  folder: GalleryFolder,
): Promise<void> {
  await upsertOrderedJson("gallery_folders", folder.id, folder);
}

export async function deleteGalleryFolder(id: string): Promise<void> {
  const rows = await dbQuery<{ id: string; payload: string }>(
    "SELECT id, payload FROM gallery_photos",
  );
  const matchingIds = rows
    .filter((r) => {
      try {
        const parsed = JSON.parse(String(r.payload)) as GalleryPhoto;
        return parsed.folderId === id;
      } catch {
        return false;
      }
    })
    .map((r) => r.id);

  const stmts: D1Statement[] = [
    { sql: "DELETE FROM gallery_folders WHERE id = ?", params: [id] },
    ...matchingIds.map((pid) => ({
      sql: "DELETE FROM gallery_photos WHERE id = ?",
      params: [pid],
    })),
  ];
  await dbBatch(stmts);
}

export async function upsertGalleryPhoto(photo: GalleryPhoto): Promise<void> {
  await upsertOrderedJson("gallery_photos", photo.id, photo);
  if (photo.folderId) {
    const folderRows = await dbQuery<{ payload: string }>(
      "SELECT payload FROM gallery_folders WHERE id = ?",
      [photo.folderId],
    );
    if (folderRows[0]) {
      const folder = JSON.parse(String(folderRows[0].payload)) as GalleryFolder;
      if (!folder.coverSrc) {
        await upsertOrderedJson("gallery_folders", folder.id, {
          ...folder,
          coverSrc: photo.src,
        });
      }
    }
  }
}

export async function deleteGalleryPhoto(id: string): Promise<void> {
  await dbQuery("DELETE FROM gallery_photos WHERE id = ?", [id]);
}

export async function deleteGalleryPhotos(ids: string[]): Promise<number> {
  return deleteRowsById("gallery_photos", ids);
}

export async function upsertConstituency(
  rec: ConstituencyRecord,
): Promise<void> {
  await dbQuery(
    "INSERT INTO constituencies (id, name, zone, chartered_units, target_units) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, zone = excluded.zone, chartered_units = excluded.chartered_units, target_units = excluded.target_units",
    [rec.id, rec.name, rec.zone, rec.charteredUnits, rec.targetUnits],
  );
}

export async function deleteConstituency(id: string): Promise<void> {
  await dbBatch([
    { sql: "DELETE FROM panchayaths WHERE constituency_id = ?", params: [id] },
    { sql: "DELETE FROM constituencies WHERE id = ?", params: [id] },
  ]);
}

export async function upsertPanchayath(
  rec: Omit<PanchayathRecord, "status">,
): Promise<PanchayathRecord> {
  const status = computeStatus(rec.formedUnits, rec.targetUnits);
  await dbQuery(
    "INSERT INTO panchayaths (id, constituency_id, constituency_name, name, kind, formed_units, target_units, active_campuses, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET constituency_id = excluded.constituency_id, constituency_name = excluded.constituency_name, name = excluded.name, kind = excluded.kind, formed_units = excluded.formed_units, target_units = excluded.target_units, active_campuses = excluded.active_campuses, status = excluded.status",
    [
      rec.id,
      rec.constituencyId,
      rec.constituencyName,
      rec.name,
      rec.kind,
      rec.formedUnits,
      rec.targetUnits,
      rec.activeCampuses,
      status,
    ],
  );

  const aggRows = await dbQuery<{
    formed: number | string;
    target: number | string;
  }>(
    "SELECT COALESCE(SUM(formed_units), 0) as formed, COALESCE(SUM(target_units), 0) as target FROM panchayaths WHERE constituency_id = ?",
    [rec.constituencyId],
  );
  const formedSum = Number(aggRows[0]?.formed ?? 0);
  const targetSum = Number(aggRows[0]?.target ?? 0);

  await dbQuery(
    "UPDATE constituencies SET chartered_units = ?, target_units = CASE WHEN ? > 0 THEN ? ELSE target_units END WHERE id = ?",
    [formedSum, targetSum, targetSum, rec.constituencyId],
  );

  return { ...rec, status };
}

export async function upsertUnitConference(
  uc: UnitConferenceItem,
): Promise<void> {
  await upsertOrderedJson("unit_conferences", uc.id, uc);
}

export async function deleteUnitConference(id: string): Promise<void> {
  await dbQuery("DELETE FROM unit_conferences WHERE id = ?", [id]);
}

export async function incrementConstituencyUnitCount(
  constituencyName: string,
  panchayathName?: string,
  wardNo?: string,
  unitName?: string,
): Promise<void> {
  const cleanConst = constituencyName.trim();
  const cleanPan = panchayathName?.trim();

  if (cleanPan) {
    const panRows = await dbQuery<{
      id: string;
      constituency_id: string;
      constituency_name: string;
      name: string;
      formed_units: number | string;
      target_units: number | string;
    }>(
      "SELECT id, constituency_id, constituency_name, name, formed_units, target_units FROM panchayaths WHERE LOWER(constituency_name) = LOWER(?) AND LOWER(name) = LOWER(?) LIMIT 1",
      [cleanConst, cleanPan],
    );

    if (panRows[0]) {
      const p = panRows[0];
      const nextFormed = Number(p.formed_units ?? 0) + 1;
      const targetUnits = Number(p.target_units ?? 10);
      const nextStatus = computeStatus(nextFormed, targetUnits);

      const stmts: D1Statement[] = [
        {
          sql: "UPDATE panchayaths SET formed_units = ?, status = ? WHERE id = ?",
          params: [nextFormed, nextStatus, p.id],
        },
        {
          sql: "UPDATE constituencies SET chartered_units = COALESCE((SELECT SUM(formed_units) FROM panchayaths WHERE constituency_id = constituencies.id), chartered_units + 1) WHERE id = ?",
          params: [p.constituency_id],
        },
      ];

      if (unitName?.trim()) {
        const cleanUnit = unitName.trim();
        const cleanWard = wardNo?.trim() || "";
        const wardId = `ward-${p.id}-${cleanWard ? cleanWard.toLowerCase().replace(/[^a-z0-9]+/g, "-") : cleanUnit.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24)}`;
        const existingWards = await dbQuery<{ id: string }>(
          "SELECT id FROM units_wards WHERE panchayath_id = ? AND (LOWER(ward_name) = LOWER(?) OR (? != '' AND LOWER(ward_number) = LOWER(?))) LIMIT 1",
          [p.id, cleanUnit, cleanWard, cleanWard],
        );
        if (existingWards[0]) {
          stmts.push({
            sql: "UPDATE units_wards SET formed = 1 WHERE id = ?",
            params: [existingWards[0].id],
          });
        } else {
          stmts.push({
            sql: "INSERT INTO units_wards (id, panchayath_id, panchayath_name, constituency_id, constituency_name, ward_name, ward_number, formed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)",
            params: [
              wardId,
              p.id,
              p.name,
              p.constituency_id,
              p.constituency_name,
              cleanUnit,
              cleanWard || "1",
              new Date().toISOString(),
            ],
          });
        }
      }

      await dbBatch(stmts);
      invalidateCmsCache();
      return;
    }
  }

  await dbQuery(
    "UPDATE constituencies SET chartered_units = chartered_units + 1 WHERE LOWER(name) = LOWER(?)",
    [cleanConst],
  );
  invalidateCmsCache();
}

export async function decrementConstituencyUnitCount(
  constituencyName: string,
  panchayathName?: string,
  wardNo?: string,
  unitName?: string,
): Promise<void> {
  const cleanConst = constituencyName.trim();
  const cleanPan = panchayathName?.trim();

  if (cleanPan) {
    const panRows = await dbQuery<{
      id: string;
      constituency_id: string;
      formed_units: number | string;
      target_units: number | string;
    }>(
      "SELECT id, constituency_id, formed_units, target_units FROM panchayaths WHERE LOWER(constituency_name) = LOWER(?) AND LOWER(name) = LOWER(?) LIMIT 1",
      [cleanConst, cleanPan],
    );

    if (panRows[0]) {
      const p = panRows[0];
      const nextFormed = Math.max(0, Number(p.formed_units ?? 0) - 1);
      const targetUnits = Number(p.target_units ?? 10);
      const nextStatus = computeStatus(nextFormed, targetUnits);

      const stmts: D1Statement[] = [
        {
          sql: "UPDATE panchayaths SET formed_units = ?, status = ? WHERE id = ?",
          params: [nextFormed, nextStatus, p.id],
        },
        {
          sql: "UPDATE constituencies SET chartered_units = COALESCE((SELECT SUM(formed_units) FROM panchayaths WHERE constituency_id = constituencies.id), MAX(0, chartered_units - 1)) WHERE id = ?",
          params: [p.constituency_id],
        },
      ];

      if (unitName?.trim()) {
        const cleanUnit = unitName.trim();
        const cleanWard = wardNo?.trim() || "";
        stmts.push({
          sql: "UPDATE units_wards SET formed = 0 WHERE panchayath_id = ? AND (LOWER(ward_name) = LOWER(?) OR (? != '' AND LOWER(ward_number) = LOWER(?)))",
          params: [p.id, cleanUnit, cleanWard, cleanWard],
        });
      }

      await dbBatch(stmts);
      invalidateCmsCache();
      return;
    }
  }

  await dbQuery(
    "UPDATE constituencies SET chartered_units = MAX(0, chartered_units - 1) WHERE LOWER(name) = LOWER(?)",
    [cleanConst],
  );
  invalidateCmsCache();
}

export async function upsertCommitteeMember(
  member: CommitteeMemberRecord,
): Promise<void> {
  await upsertOrderedJson("committee_members", member.id, member);
}

export async function setCommitteeMemberDisplayOrder(
  positions: Array<{ id: string; displayOrder: number }>,
): Promise<void> {
  const rows = await dbQuery<{ id: string; payload: string }>(
    "SELECT id, payload FROM committee_members",
  );
  const membersById = new Map(
    rows.map((row) => [row.id, JSON.parse(row.payload) as CommitteeMemberRecord]),
  );
  const statements = positions.flatMap(({ id, displayOrder }) => {
    const member = membersById.get(id);
    if (
      !member ||
      member.level !== "district" ||
      !(/vice president|joint secretary/i.test(member.role)) ||
      !Number.isInteger(displayOrder) ||
      displayOrder < 1
    ) {
      return [];
    }
    return [{
      sql: "UPDATE committee_members SET payload = ? WHERE id = ?",
      params: [JSON.stringify({ ...member, displayOrder }), id],
    }];
  });
  await dbBatch(statements);
}

export async function deleteCommitteeMember(id: string): Promise<void> {
  await dbQuery("DELETE FROM committee_members WHERE id = ?", [id]);
}

export async function resetCommitteeMembers(): Promise<void> {
  const stmts: D1Statement[] = [{ sql: "DELETE FROM committee_members" }];
  DEFAULT_COMMITTEE_MEMBERS.forEach((m, idx) => {
    stmts.push({
      sql: "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, ?, ?)",
      params: [m.id, idx, JSON.stringify(m)],
    });
  });
  await dbBatch(stmts);
}

export async function saveCmsImageUpload(
  subdir:
    | "committee"
    | "events"
    | "feed"
    | "gallery"
    | "units"
    | "hero"
    | "templates"
    | "campaigns",
  prefix: string,
  dataUrl: string,
): Promise<string> {
  const match =
    /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(
      dataUrl,
    );
  if (!match) {
    throw new Error("Unsupported image format. Use PNG, JPG, WebP, or GIF.");
  }

  const buf = Buffer.from(match[2], "base64");
  if (buf.byteLength > 4 * 1024 * 1024) {
    throw new Error("Uploaded image exceeds 4 MB size limit.");
  }

  const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
  const safePrefix = prefix.replace(/[^a-z0-9_-]/gi, "").slice(0, 32) || "img";
  const fileName = `${safePrefix}-${Date.now()}.${ext}`;

  if (isR2Configured()) {
    const mimeType = `image/${ext === "jpg" ? "jpeg" : ext}`;
    return uploadToR2(`${subdir}/${fileName}`, buf, mimeType);
  }

  const dir = path.join(process.cwd(), "public", "uploads", subdir);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, fileName), buf);
  return `/uploads/${subdir}/${fileName}`;
}

const ALLOWED_DOCUMENT_TYPES: Record<
  string,
  { ext: string; label: string; mime: string }
> = {
  "application/pdf": { ext: "pdf", label: "PDF", mime: "application/pdf" },
  "application/msword": {
    ext: "doc",
    label: "DOC",
    mime: "application/msword",
  },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
    ext: "docx",
    label: "DOCX",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
  "application/vnd.ms-excel": {
    ext: "xls",
    label: "XLS",
    mime: "application/vnd.ms-excel",
  },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
    ext: "xlsx",
    label: "XLSX",
    mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
  "text/plain": { ext: "txt", label: "TXT", mime: "text/plain" },
  "image/png": { ext: "png", label: "PNG", mime: "image/png" },
  "image/jpeg": { ext: "jpg", label: "JPG", mime: "image/jpeg" },
  "image/jpg": { ext: "jpg", label: "JPG", mime: "image/jpeg" },
  "image/webp": { ext: "webp", label: "WEBP", mime: "image/webp" },
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function saveCmsDocumentUpload(
  prefix: string,
  originalName: string,
  dataUrl: string,
): Promise<{
  url: string;
  fileName: string;
  fileType: string;
  fileSizeLabel: string;
}> {
  const match = /^data:([^;]+);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl);
  if (!match) {
    throw new Error("Invalid document upload payload.");
  }

  const rawMime = match[1].trim().toLowerCase();
  const extFromName = path.extname(originalName).replace(".", "").toLowerCase();
  let spec = ALLOWED_DOCUMENT_TYPES[rawMime];

  if (!spec && extFromName) {
    spec =
      Object.values(ALLOWED_DOCUMENT_TYPES).find((s) => s.ext === extFromName) ||
      (extFromName === "jpeg" ? ALLOWED_DOCUMENT_TYPES["image/jpeg"] : undefined!);
  }

  if (!spec) {
    throw new Error(
      "Unsupported file format. Upload PDF, DOC, DOCX, XLS, XLSX, TXT, or an image.",
    );
  }

  const buf = Buffer.from(match[2], "base64");
  if (buf.byteLength > 3.5 * 1024 * 1024) {
    throw new Error("Document size must be 3.5 MB or smaller.");
  }

  const safePrefix =
    prefix.replace(/[^a-z0-9_-]/gi, "").slice(0, 32) || "circular";
  const storageFileName = `${safePrefix}-${Date.now()}.${spec.ext}`;
  const displayFileName =
    originalName.trim() || `circular-${Date.now()}.${spec.ext}`;

  const url = isR2Configured()
    ? await uploadToR2(`circulars/${storageFileName}`, buf, spec.mime)
    : await (async () => {
        const dir = path.join(process.cwd(), "public", "uploads", "circulars");
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(path.join(dir, storageFileName), buf);
        return `/uploads/circulars/${storageFileName}`;
      })();

  return {
    url,
    fileName: displayFileName,
    fileType: spec.label,
    fileSizeLabel: formatFileSize(buf.byteLength),
  };
}
