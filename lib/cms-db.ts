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
import {
  d1Batch,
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
`;

const DB_PATH = path.join(process.cwd(), "data", "msf-cms.db");

let localDbSingleton: DatabaseSync | null = null;
let initPromise: Promise<void> | null = null;

function computeStatus(
  formed: number,
  target: number,
): "Completed" | "On Track" | "Attention" {
  if (formed >= target) return "Completed";
  if (target > 0 && formed / target >= 0.55) return "On Track";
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
        await d1Query(SCHEMA_SQL);
      } else {
        getLocalDb().exec(SCHEMA_SQL);
      }

      const [
        settingsCount,
        eventsCount,
        feedCount,
        galleryCount,
        constCount,
        ucCount,
        committeeCount,
      ] = await Promise.all([
        countTable("site_settings"),
        countTable("events"),
        countTable("feed_posts"),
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
              : Math.min(
                  target,
                  Math.max(1, Math.round(c.charteredUnits / locals.length)),
                );
            remTarget = Math.max(0, remTarget - target);
            remFormed = Math.max(0, remFormed - formed);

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
                Math.max(2, formed + 1),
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
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }

  return initPromise;
}

async function dbQuery<T = Record<string, unknown>>(
  sql: string,
  params: Array<string | number | null> = [],
): Promise<T[]> {
  await ensureInitialized();
  return rawQuery<T>(sql, params);
}

async function dbBatch(statements: D1Statement[]): Promise<void> {
  await ensureInitialized();
  await rawBatch(statements);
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
  const [
    aboutRows,
    eventRows,
    feedRows,
    galleryRows,
    constRows,
    panchayathRows,
    ucRows,
    committeeRows,
    auditRows,
  ] = await Promise.all([
    dbQuery<{ value: string }>("SELECT value FROM site_settings WHERE key = ?", [
      "about",
    ]),
    dbQuery<{ payload: string }>(
      "SELECT payload FROM events ORDER BY sort_order ASC",
    ),
    dbQuery<{ payload: string }>(
      "SELECT payload FROM feed_posts ORDER BY sort_order ASC",
    ),
    dbQuery<{ payload: string }>(
      "SELECT payload FROM gallery_photos ORDER BY sort_order ASC",
    ),
    dbQuery<{
      id: string;
      name: string;
      zone: ConstituencyRecord["zone"];
      chartered_units: number | string;
      target_units: number | string;
    }>("SELECT * FROM constituencies ORDER BY name ASC"),
    dbQuery<{
      id: string;
      constituency_id: string;
      constituency_name: string;
      name: string;
      kind: PanchayathRecord["kind"];
      formed_units: number | string;
      target_units: number | string;
      active_campuses: number | string;
      status: PanchayathRecord["status"];
    }>("SELECT * FROM panchayaths ORDER BY constituency_name ASC, name ASC"),
    dbQuery<{ payload: string }>(
      "SELECT payload FROM unit_conferences ORDER BY sort_order ASC",
    ),
    dbQuery<{ payload: string }>(
      "SELECT payload FROM committee_members ORDER BY sort_order ASC",
    ),
    dbQuery<{
      id: number | string;
      actor: string;
      action: string;
      entity: string;
      detail: string;
      created_at: string;
    }>("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 25"),
  ]);

  const about: AboutSettings = aboutRows[0]
    ? (JSON.parse(aboutRows[0].value) as AboutSettings)
    : DEFAULT_ABOUT;

  return {
    about,
    events: eventRows.map((r) => JSON.parse(r.payload) as EventItem),
    feedPosts: feedRows.map((r) => JSON.parse(r.payload) as InstagramPost),
    gallery: galleryRows.map((r) => JSON.parse(r.payload) as GalleryPhoto),
    constituencies: constRows.map((r) => ({
      id: r.id,
      name: r.name,
      zone: r.zone,
      charteredUnits: Number(r.chartered_units),
      targetUnits: Number(r.target_units),
    })),
    panchayaths: panchayathRows.map((r) => ({
      id: r.id,
      constituencyId: r.constituency_id,
      constituencyName: r.constituency_name,
      name: r.name,
      kind: r.kind,
      formedUnits: Number(r.formed_units),
      targetUnits: Number(r.target_units),
      activeCampuses: Number(r.active_campuses),
      status: r.status,
    })),
    unitConferences: ucRows.map(
      (r) => JSON.parse(r.payload) as UnitConferenceItem,
    ),
    committeeMembers: committeeRows.map(
      (r) => JSON.parse(r.payload) as CommitteeMemberRecord,
    ),
    auditLogs: auditRows.map((r) => ({
      id: Number(r.id),
      actor: r.actor,
      action: r.action,
      entity: r.entity,
      detail: r.detail,
      createdAt: r.created_at,
    })),
  };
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

export async function upsertGalleryPhoto(photo: GalleryPhoto): Promise<void> {
  await upsertOrderedJson("gallery_photos", photo.id, photo);
}

export async function deleteGalleryPhoto(id: string): Promise<void> {
  await dbQuery("DELETE FROM gallery_photos WHERE id = ?", [id]);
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
    "UPDATE constituencies SET chartered_units = ?, target_units = ? WHERE id = ?",
    [formedSum, targetSum, rec.constituencyId],
  );

  return { ...rec, status };
}

export async function upsertUnitConference(
  uc: UnitConferenceItem,
): Promise<void> {
  await upsertOrderedJson("unit_conferences", uc.id, uc);
}

export async function upsertCommitteeMember(
  member: CommitteeMemberRecord,
): Promise<void> {
  await upsertOrderedJson("committee_members", member.id, member);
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

  if (isR2Configured()) {
    const mimeType = `image/${ext === "jpg" ? "jpeg" : ext}`;
    return uploadToR2(`${subdir}/${fileName}`, buf, mimeType);
  }

  const dir = path.join(process.cwd(), "public", "uploads", subdir);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, fileName), buf);
  return `/uploads/${subdir}/${fileName}`;
}
