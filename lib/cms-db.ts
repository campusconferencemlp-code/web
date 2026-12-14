import { promises as fs, mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  CONSTITUENCY_COMMITTEES,
  DEFAULT_COMMITTEE_MEMBERS,
  DISTRICT_METRICS,
  EVENTS_DATA,
  GALLERY_PHOTOS,
  INITIAL_UNIT_CONFERENCES,
  INSTAGRAM_POSTS,
  UNIT_CAMPAIGN_TOTAL_TARGET,
  type CommitteeMemberRecord,
  type EventItem,
  type GalleryPhoto,
  type InstagramPost,
  type UnitConferenceItem,
} from "@/data/msf-data";

export interface AboutSettings {
  eyebrow: string;
  headline: string;
  summary: string;
  unitCampaignTarget: number;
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

export interface CmsSnapshot {
  about: AboutSettings;
  events: EventItem[];
  feedPosts: InstagramPost[];
  gallery: GalleryPhoto[];
  constituencies: ConstituencyRecord[];
  panchayaths: PanchayathRecord[];
  unitConferences: UnitConferenceItem[];
  committeeMembers: CommitteeMemberRecord[];
  auditLogs: AuditLogEntry[];
}

const DEFAULT_ABOUT: AboutSettings = {
  eyebrow: "About MSF Malappuram",
  headline:
    "Standing with every student across Malappuram's schools, colleges & universities.",
  summary:
    "Inspired by the educational renaissance championed by Prof. C.H. Muhammed Koya, MSF Malappuram works for Plus One seat parity, transparent Calicut University governance, Haritha women's empowerment, and grassroots student solidarity across 16 constituencies.",
  unitCampaignTarget: UNIT_CAMPAIGN_TOTAL_TARGET,
  metrics: [...DISTRICT_METRICS],
};

const SEED_PANCHAYATHS_BY_CONST: Record<
  string,
  Array<[string, "Municipality" | "Grama Panchayath"]>
> = {
  malappuram: [
    ["Malappuram", "Municipality"],
    ["Anakkayam", "Grama Panchayath"],
    ["Morayur", "Grama Panchayath"],
    ["Pookkottur", "Grama Panchayath"],
  ],
  manjeri: [
    ["Manjeri", "Municipality"],
    ["Pandikkad", "Grama Panchayath"],
    ["Trikkalangode", "Grama Panchayath"],
  ],
  perinthalmanna: [
    ["Perinthalmanna", "Municipality"],
    ["Angadippuram", "Grama Panchayath"],
    ["Melattur", "Grama Panchayath"],
  ],
  tirur: [
    ["Tirur", "Municipality"],
    ["Thalakkad", "Grama Panchayath"],
    ["Vettom", "Grama Panchayath"],
  ],
  kondotty: [
    ["Kondotty", "Municipality"],
    ["Vazhayoor", "Grama Panchayath"],
    ["Pulikkal", "Grama Panchayath"],
  ],
  nilambur: [
    ["Nilambur", "Municipality"],
    ["Chungathara", "Grama Panchayath"],
    ["Edakkara", "Grama Panchayath"],
  ],
  kottakkal: [
    ["Kottakkal", "Municipality"],
    ["Edarikode", "Grama Panchayath"],
    ["Ponmala", "Grama Panchayath"],
  ],
  ponnani: [
    ["Ponnani", "Municipality"],
    ["Maranchery", "Grama Panchayath"],
    ["Veliyankode", "Grama Panchayath"],
  ],
  tirurangadi: [
    ["Tirurangadi", "Municipality"],
    ["Parappanangadi", "Municipality"],
    ["Nannambra", "Grama Panchayath"],
  ],
  vengara: [
    ["Vengara", "Grama Panchayath"],
    ["A.R. Nagar", "Grama Panchayath"],
    ["Oorakam", "Grama Panchayath"],
  ],
  tanur: [
    ["Tanur", "Municipality"],
    ["Ozhur", "Grama Panchayath"],
    ["Tanalur", "Grama Panchayath"],
  ],
  wandoor: [
    ["Wandoor", "Grama Panchayath"],
    ["Kalikavu", "Grama Panchayath"],
    ["Thiruvali", "Grama Panchayath"],
  ],
  eranad: [
    ["Areekode", "Grama Panchayath"],
    ["Kavanoor", "Grama Panchayath"],
    ["Urangattiri", "Grama Panchayath"],
  ],
  vallikkunnu: [
    ["Tenhipalam", "Grama Panchayath"],
    ["Chelembra", "Grama Panchayath"],
    ["Vallikkunnu", "Grama Panchayath"],
  ],
  mankada: [
    ["Mankada", "Grama Panchayath"],
    ["Koottilangadi", "Grama Panchayath"],
    ["Makkaraparamba", "Grama Panchayath"],
  ],
  thavanur: [
    ["Thavanur", "Grama Panchayath"],
    ["Edappal", "Grama Panchayath"],
    ["Vattamkulam", "Grama Panchayath"],
  ],
};

const DB_PATH = path.join(process.cwd(), "data", "msf-cms.db");

let dbSingleton: DatabaseSync | null = null;

function computeStatus(
  formed: number,
  target: number,
): "Completed" | "On Track" | "Attention" {
  if (formed >= target) return "Completed";
  if (target > 0 && formed / target >= 0.55) return "On Track";
  return "Attention";
}

function getDb(): DatabaseSync {
  if (dbSingleton) return dbSingleton;

  mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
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

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor TEXT NOT NULL,
      action TEXT NOT NULL,
      entity TEXT NOT NULL,
      detail TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  seedIfEmpty(db);
  dbSingleton = db;
  return db;
}

function countTable(db: DatabaseSync, table: string): number {
  const row = db.prepare(`SELECT COUNT(*) as c FROM ${table}`).get() as {
    c: number;
  };
  return Number(row?.c ?? 0);
}

function seedIfEmpty(db: DatabaseSync): void {
  if (countTable(db, "site_settings") === 0) {
    db.prepare("INSERT INTO site_settings (key, value) VALUES (?, ?)").run(
      "about",
      JSON.stringify(DEFAULT_ABOUT),
    );
  }

  if (countTable(db, "events") === 0) {
    const stmt = db.prepare(
      "INSERT INTO events (id, sort_order, payload) VALUES (?, ?, ?)",
    );
    EVENTS_DATA.forEach((ev, idx) => stmt.run(ev.id, idx, JSON.stringify(ev)));
  }

  if (countTable(db, "feed_posts") === 0) {
    const stmt = db.prepare(
      "INSERT INTO feed_posts (id, sort_order, payload) VALUES (?, ?, ?)",
    );
    INSTAGRAM_POSTS.forEach((p, idx) =>
      stmt.run(p.id, idx, JSON.stringify(p)),
    );
  }

  if (countTable(db, "gallery_photos") === 0) {
    const stmt = db.prepare(
      "INSERT INTO gallery_photos (id, sort_order, payload) VALUES (?, ?, ?)",
    );
    GALLERY_PHOTOS.forEach((g, idx) =>
      stmt.run(g.id, idx, JSON.stringify(g)),
    );
  }

  if (countTable(db, "constituencies") === 0) {
    const stmtC = db.prepare(
      "INSERT INTO constituencies (id, name, zone, chartered_units, target_units) VALUES (?, ?, ?, ?, ?)",
    );
    const stmtP = db.prepare(
      "INSERT INTO panchayaths (id, constituency_id, constituency_name, name, kind, formed_units, target_units, active_campuses, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    );

    CONSTITUENCY_COMMITTEES.forEach((c) => {
      stmtC.run(c.id, c.name, c.zone, c.charteredUnits, c.targetUnits);

      const locals = SEED_PANCHAYATHS_BY_CONST[c.id] ?? [
        [`${c.name} Central`, "Grama Panchayath"],
      ];
      let remFormed = c.charteredUnits;
      let remTarget = c.targetUnits;

      locals.forEach(([pName, pKind], idx) => {
        const isLast = idx === locals.length - 1;
        const target = isLast
          ? Math.max(2, remTarget)
          : Math.max(2, Math.round(c.targetUnits / locals.length));
        const formed = isLast
          ? Math.max(0, remFormed)
          : Math.min(target, Math.max(1, Math.round(c.charteredUnits / locals.length)));
        remTarget = Math.max(0, remTarget - target);
        remFormed = Math.max(0, remFormed - formed);

        const pId = `${c.id}-${pName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        stmtP.run(
          pId,
          c.id,
          c.name,
          pName,
          pKind,
          formed,
          target,
          Math.max(2, formed + 1),
          computeStatus(formed, target),
        );
      });
    });
  }

  if (countTable(db, "unit_conferences") === 0) {
    const stmt = db.prepare(
      "INSERT INTO unit_conferences (id, sort_order, payload) VALUES (?, ?, ?)",
    );
    INITIAL_UNIT_CONFERENCES.forEach((uc, idx) =>
      stmt.run(uc.id, idx, JSON.stringify(uc)),
    );
  }

  if (countTable(db, "committee_members") === 0) {
    const stmt = db.prepare(
      "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, ?, ?)",
    );
    DEFAULT_COMMITTEE_MEMBERS.forEach((m, idx) =>
      stmt.run(m.id, idx, JSON.stringify(m)),
    );
  }
}

export function writeAuditLog(
  actor: string,
  action: string,
  entity: string,
  detail: string,
): void {
  const db = getDb();
  db.prepare(
    "INSERT INTO audit_logs (actor, action, entity, detail, created_at) VALUES (?, ?, ?, ?, ?)",
  ).run(actor, action, entity, detail, new Date().toISOString());
}

export function getCmsSnapshot(): CmsSnapshot {
  const db = getDb();

  const aboutRow = db
    .prepare("SELECT value FROM site_settings WHERE key = ?")
    .get("about") as { value: string } | undefined;
  const about: AboutSettings = aboutRow
    ? JSON.parse(aboutRow.value)
    : DEFAULT_ABOUT;

  const events = (
    db
      .prepare("SELECT payload FROM events ORDER BY sort_order ASC")
      .all() as Array<{ payload: string }>
  ).map((r) => JSON.parse(r.payload) as EventItem);

  const feedPosts = (
    db
      .prepare("SELECT payload FROM feed_posts ORDER BY sort_order ASC")
      .all() as Array<{ payload: string }>
  ).map((r) => JSON.parse(r.payload) as InstagramPost);

  const gallery = (
    db
      .prepare("SELECT payload FROM gallery_photos ORDER BY sort_order ASC")
      .all() as Array<{ payload: string }>
  ).map((r) => JSON.parse(r.payload) as GalleryPhoto);

  const constituencies = (
    db
      .prepare("SELECT * FROM constituencies ORDER BY name ASC")
      .all() as Array<{
      id: string;
      name: string;
      zone: ConstituencyRecord["zone"];
      chartered_units: number;
      target_units: number;
    }>
  ).map((r) => ({
    id: r.id,
    name: r.name,
    zone: r.zone,
    charteredUnits: r.chartered_units,
    targetUnits: r.target_units,
  }));

  const panchayaths = (
    db
      .prepare(
        "SELECT * FROM panchayaths ORDER BY constituency_name ASC, name ASC",
      )
      .all() as Array<{
      id: string;
      constituency_id: string;
      constituency_name: string;
      name: string;
      kind: PanchayathRecord["kind"];
      formed_units: number;
      target_units: number;
      active_campuses: number;
      status: PanchayathRecord["status"];
    }>
  ).map((r) => ({
    id: r.id,
    constituencyId: r.constituency_id,
    constituencyName: r.constituency_name,
    name: r.name,
    kind: r.kind,
    formedUnits: r.formed_units,
    targetUnits: r.target_units,
    activeCampuses: r.active_campuses,
    status: r.status,
  }));

  const unitConferences = (
    db
      .prepare("SELECT payload FROM unit_conferences ORDER BY sort_order ASC")
      .all() as Array<{ payload: string }>
  ).map((r) => JSON.parse(r.payload) as UnitConferenceItem);

  const committeeMembers = (
    db
      .prepare("SELECT payload FROM committee_members ORDER BY sort_order ASC")
      .all() as Array<{ payload: string }>
  ).map((r) => JSON.parse(r.payload) as CommitteeMemberRecord);

  const auditLogs = (
    db
      .prepare("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 25")
      .all() as Array<{
      id: number;
      actor: string;
      action: string;
      entity: string;
      detail: string;
      created_at: string;
    }>
  ).map((r) => ({
    id: r.id,
    actor: r.actor,
    action: r.action,
    entity: r.entity,
    detail: r.detail,
    createdAt: r.created_at,
  }));

  return {
    about,
    events,
    feedPosts,
    gallery,
    constituencies,
    panchayaths,
    unitConferences,
    committeeMembers,
    auditLogs,
  };
}

export function updateAboutSettings(about: AboutSettings): void {
  const db = getDb();
  db.prepare(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  ).run("about", JSON.stringify(about));
}

export function upsertEvent(ev: EventItem): void {
  const db = getDb();
  const exists = db.prepare("SELECT id FROM events WHERE id = ?").get(ev.id);
  if (exists) {
    db.prepare("UPDATE events SET payload = ? WHERE id = ?").run(
      JSON.stringify(ev),
      ev.id,
    );
  } else {
    db.prepare("UPDATE events SET sort_order = sort_order + 1").run();
    db.prepare(
      "INSERT INTO events (id, sort_order, payload) VALUES (?, 0, ?)",
    ).run(ev.id, JSON.stringify(ev));
  }
}

export function deleteEvent(id: string): void {
  getDb().prepare("DELETE FROM events WHERE id = ?").run(id);
}

export function upsertFeedPost(post: InstagramPost): void {
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM feed_posts WHERE id = ?")
    .get(post.id);
  if (exists) {
    db.prepare("UPDATE feed_posts SET payload = ? WHERE id = ?").run(
      JSON.stringify(post),
      post.id,
    );
  } else {
    db.prepare("UPDATE feed_posts SET sort_order = sort_order + 1").run();
    db.prepare(
      "INSERT INTO feed_posts (id, sort_order, payload) VALUES (?, 0, ?)",
    ).run(post.id, JSON.stringify(post));
  }
}

export function deleteFeedPost(id: string): void {
  getDb().prepare("DELETE FROM feed_posts WHERE id = ?").run(id);
}

export function upsertGalleryPhoto(photo: GalleryPhoto): void {
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM gallery_photos WHERE id = ?")
    .get(photo.id);
  if (exists) {
    db.prepare("UPDATE gallery_photos SET payload = ? WHERE id = ?").run(
      JSON.stringify(photo),
      photo.id,
    );
  } else {
    db.prepare("UPDATE gallery_photos SET sort_order = sort_order + 1").run();
    db.prepare(
      "INSERT INTO gallery_photos (id, sort_order, payload) VALUES (?, 0, ?)",
    ).run(photo.id, JSON.stringify(photo));
  }
}

export function deleteGalleryPhoto(id: string): void {
  getDb().prepare("DELETE FROM gallery_photos WHERE id = ?").run(id);
}

export function upsertConstituency(rec: ConstituencyRecord): void {
  getDb()
    .prepare(
      "INSERT INTO constituencies (id, name, zone, chartered_units, target_units) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, zone = excluded.zone, chartered_units = excluded.chartered_units, target_units = excluded.target_units",
    )
    .run(rec.id, rec.name, rec.zone, rec.charteredUnits, rec.targetUnits);
}

export function deleteConstituency(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM panchayaths WHERE constituency_id = ?").run(id);
  db.prepare("DELETE FROM constituencies WHERE id = ?").run(id);
}

export function upsertPanchayath(
  rec: Omit<PanchayathRecord, "status">,
): PanchayathRecord {
  const db = getDb();
  const status = computeStatus(rec.formedUnits, rec.targetUnits);
  db.prepare(
    "INSERT INTO panchayaths (id, constituency_id, constituency_name, name, kind, formed_units, target_units, active_campuses, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET constituency_id = excluded.constituency_id, constituency_name = excluded.constituency_name, name = excluded.name, kind = excluded.kind, formed_units = excluded.formed_units, target_units = excluded.target_units, active_campuses = excluded.active_campuses, status = excluded.status",
  ).run(
    rec.id,
    rec.constituencyId,
    rec.constituencyName,
    rec.name,
    rec.kind,
    rec.formedUnits,
    rec.targetUnits,
    rec.activeCampuses,
    status,
  );
  // Recalculate constituency aggregate chartered/target units from its panchayaths
  const agg = db
    .prepare(
      "SELECT COALESCE(SUM(formed_units), 0) as formed, COALESCE(SUM(target_units), 0) as target FROM panchayaths WHERE constituency_id = ?",
    )
    .get(rec.constituencyId) as { formed: number; target: number };
  db.prepare(
    "UPDATE constituencies SET chartered_units = ?, target_units = ? WHERE id = ?",
  ).run(agg.formed, agg.target, rec.constituencyId);

  return { ...rec, status };
}

export function upsertUnitConference(uc: UnitConferenceItem): void {
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM unit_conferences WHERE id = ?")
    .get(uc.id);
  if (exists) {
    db.prepare("UPDATE unit_conferences SET payload = ? WHERE id = ?").run(
      JSON.stringify(uc),
      uc.id,
    );
  } else {
    db.prepare("UPDATE unit_conferences SET sort_order = sort_order + 1").run();
    db.prepare(
      "INSERT INTO unit_conferences (id, sort_order, payload) VALUES (?, 0, ?)",
    ).run(uc.id, JSON.stringify(uc));
  }
}

export function upsertCommitteeMember(member: CommitteeMemberRecord): void {
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM committee_members WHERE id = ?")
    .get(member.id);
  if (exists) {
    db.prepare("UPDATE committee_members SET payload = ? WHERE id = ?").run(
      JSON.stringify(member),
      member.id,
    );
  } else {
    db.prepare(
      "UPDATE committee_members SET sort_order = sort_order + 1",
    ).run();
    db.prepare(
      "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, 0, ?)",
    ).run(member.id, JSON.stringify(member));
  }
}

export function deleteCommitteeMember(id: string): void {
  getDb().prepare("DELETE FROM committee_members WHERE id = ?").run(id);
}

export function resetCommitteeMembers(): void {
  const db = getDb();
  db.prepare("DELETE FROM committee_members").run();
  const stmt = db.prepare(
    "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, ?, ?)",
  );
  DEFAULT_COMMITTEE_MEMBERS.forEach((m, idx) =>
    stmt.run(m.id, idx, JSON.stringify(m)),
  );
}

export async function saveCmsImageUpload(
  subdir: "committee" | "events" | "feed" | "gallery" | "units",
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
  const dir = path.join(process.cwd(), "public", "uploads", subdir);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, fileName), buf);
  return `/uploads/${subdir}/${fileName}`;
}
