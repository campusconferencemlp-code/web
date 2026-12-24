import {
  CONSTITUENCY_COMMITTEES,
  isUnitConferenceApproved,
  STAMP_PALETTE,
  type BloodGroup,
  type CircularItem,
  type CommitteeMemberRecord,
  type UnitCommitteeMemberInput,
  type UnitConferenceItem,
  type UpcomingScheduleItem,
  type WorkingCommitteeNomineeInput,
} from "@/data/msf-data";
import {
  generateReadablePassword,
  hashPasswordScrypt,
} from "@/lib/auth";
import type { D1Statement } from "@/lib/cloudflare-d1";
import {
  DEFAULT_UNIT_TEMPLATES,
  dbBatch,
  dbQuery,
  dbReadBatch,
  invalidateCmsCache,
  saveCmsImageUpload,
  upsertPanchayath,
  type ConstituencyRecord,
  type PanchayathRecord,
} from "@/lib/cms-db";

export type OrgRole = "constituency" | "localbody";

export interface OrgCommitteeData {
  president: UnitCommitteeMemberInput;
  generalSecretary: UnitCommitteeMemberInput;
  treasurer: UnitCommitteeMemberInput;
  vicePresidents: UnitCommitteeMemberInput[];
  jointSecretaries: UnitCommitteeMemberInput[];
  districtWorkingMembers?: WorkingCommitteeNomineeInput[];
}

export interface OrgAccountRecord {
  id: string;
  role: OrgRole;
  username: string;
  passwordHash: string;
  constituencyId: string;
  constituencyName: string;
  panchayathId?: string;
  panchayathName?: string;
  panchayathKind?: "Municipality" | "Grama Panchayath";
  setupCompleted: boolean;
  committee?: OrgCommitteeData;
  createdAt: string;
}

export type PublicOrgAccount = Omit<OrgAccountRecord, "passwordHash">;

export interface GeneratedCredentialRow {
  accountId: string;
  role: OrgRole;
  constituencyId: string;
  constituencyName: string;
  panchayathId?: string;
  panchayathName?: string;
  panchayathKind?: string;
  username: string;
  password: string;
}

export interface UnitWardRecord {
  id: string;
  panchayathId: string;
  panchayathName: string;
  constituencyId: string;
  constituencyName: string;
  wardName: string;
  wardNumber: string;
  formed: boolean;
  createdAt: string;
}

function slugifyId(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "item"
  );
}

function toUsernameSlug(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 20) || "msf"
  );
}

function mapOrgRow(r: Record<string, unknown>): OrgAccountRecord {
  let committee: OrgCommitteeData | undefined;
  if (r.committee_json) {
    try {
      committee = JSON.parse(String(r.committee_json)) as OrgCommitteeData;
    } catch {
      committee = undefined;
    }
  }
  return {
    id: String(r.id),
    role: String(r.role) as OrgRole,
    username: String(r.username),
    passwordHash: String(r.password_hash),
    constituencyId: String(r.constituency_id),
    constituencyName: String(r.constituency_name),
    panchayathId: r.panchayath_id ? String(r.panchayath_id) : undefined,
    panchayathName: r.panchayath_name ? String(r.panchayath_name) : undefined,
    panchayathKind: r.panchayath_kind
      ? (String(r.panchayath_kind) as "Municipality" | "Grama Panchayath")
      : undefined,
    setupCompleted: Number(r.setup_completed) === 1,
    committee,
    createdAt: String(r.created_at),
  };
}

export function sanitizeOrgAccount(acc: OrgAccountRecord): PublicOrgAccount {
  const { passwordHash: _ignored, ...rest } = acc;
  return rest;
}

export async function findOrgAccountByUsername(
  username: string,
  role?: OrgRole,
): Promise<OrgAccountRecord | null> {
  const cleanUser = username.trim().toLowerCase();
  if (!cleanUser) return null;
  const rows = role
    ? await dbQuery(
        "SELECT * FROM org_accounts WHERE LOWER(username) = ? AND role = ? LIMIT 1",
        [cleanUser, role],
      )
    : await dbQuery(
        "SELECT * FROM org_accounts WHERE LOWER(username) = ? LIMIT 1",
        [cleanUser],
      );
  return rows[0] ? mapOrgRow(rows[0]) : null;
}

export async function getOrgAccountById(
  id: string,
): Promise<OrgAccountRecord | null> {
  const rows = await dbQuery(
    "SELECT * FROM org_accounts WHERE id = ? LIMIT 1",
    [id],
  );
  return rows[0] ? mapOrgRow(rows[0]) : null;
}

export async function listAllUnitsWards(): Promise<UnitWardRecord[]> {
  const rows = await dbQuery(
    "SELECT * FROM units_wards ORDER BY constituency_name ASC, panchayath_name ASC, ward_name ASC",
  );
  const mapped: UnitWardRecord[] = rows.map((r) => ({
    id: String(r.id),
    panchayathId: String(r.panchayath_id),
    panchayathName: String(r.panchayath_name),
    constituencyId: String(r.constituency_id),
    constituencyName: String(r.constituency_name),
    wardName: String(r.ward_name),
    wardNumber: String(r.ward_number),
    formed: Number(r.formed) === 1,
    createdAt: String(r.created_at),
  }));
  return deduplicateAndCleanWards(mapped);
}

async function deduplicateAndCleanWards(
  wards: UnitWardRecord[],
): Promise<UnitWardRecord[]> {
  const seenByKey = new Map<string, UnitWardRecord>();
  const deleteIds: string[] = [];
  const affectedPairs = new Map<string, string>();

  for (const w of wards) {
    const key = `${w.panchayathId}::${w.wardName.trim().toLowerCase()}`;
    const existing = seenByKey.get(key);
    if (!existing) {
      seenByKey.set(key, w);
    } else {
      if (!existing.formed && w.formed) {
        deleteIds.push(existing.id);
        seenByKey.set(key, w);
      } else {
        deleteIds.push(w.id);
      }
      affectedPairs.set(w.panchayathId, w.constituencyId);
    }
  }

  if (deleteIds.length > 0) {
    await dbBatch(
      deleteIds.map((id) => ({
        sql: "DELETE FROM units_wards WHERE id = ?",
        params: [id],
      })),
    );
    for (const [pId, cId] of affectedPairs.entries()) {
      await syncPanchayathCountsFromWards(pId, cId);
    }
    invalidateCmsCache();
  }

  return Array.from(seenByKey.values());
}

export async function ensureUnitWardUnderLocalBody({
  constituencyName,
  panchayathName,
  unitName,
}: {
  constituencyName: string;
  panchayathName?: string;
  unitName?: string;
}): Promise<void> {
  const cleanConst = constituencyName.trim();
  const cleanPan = panchayathName?.trim();
  const cleanUnit = unitName?.trim();
  if (!cleanConst || !cleanPan || !cleanUnit) return;

  const constRows = await dbQuery<{ id: string; name: string }>(
    "SELECT id, name FROM constituencies WHERE LOWER(name) = LOWER(?) LIMIT 1",
    [cleanConst],
  );
  const constRow = constRows[0];
  if (!constRow) return;

  const panRows = await dbQuery<{
    id: string;
    name: string;
    formed_units: number | string;
    target_units: number | string;
    active_campuses: number | string;
  }>(
    "SELECT id, name, formed_units, target_units, active_campuses FROM panchayaths WHERE constituency_id = ? AND LOWER(name) = LOWER(?) LIMIT 1",
    [constRow.id, cleanPan],
  );

  let panchayathId = panRows[0]?.id;
  let canonicalPanName = panRows[0]?.name || cleanPan;
  let currentFormed = Number(panRows[0]?.formed_units ?? 0);
  let currentTarget = Number(panRows[0]?.target_units ?? 0);
  let currentActive = Number(panRows[0]?.active_campuses ?? 0);

  if (!panchayathId) {
    const newId = `${constRow.id}-${slugifyId(cleanPan)}`;
    const createdPan = await upsertPanchayath({
      id: newId,
      constituencyId: constRow.id,
      constituencyName: constRow.name,
      name: cleanPan,
      kind: "Grama Panchayath",
      formedUnits: 0,
      targetUnits: 1,
      activeCampuses: 1,
    });
    panchayathId = createdPan.id;
    canonicalPanName = createdPan.name;
    currentTarget = createdPan.targetUnits;
    currentActive = createdPan.activeCampuses;
  }

  const existingWard = await dbQuery<{ id: string }>(
    "SELECT id FROM units_wards WHERE panchayath_id = ? AND LOWER(ward_name) = LOWER(?) LIMIT 1",
    [panchayathId, cleanUnit],
  );
  if (existingWard[0]) return;

  // Check if unit conference is already logged for this unit so formed state stays accurate
  const ucRows = await dbQuery<{ payload: string }>(
    "SELECT payload FROM unit_conferences",
  );
  const alreadyFormed = ucRows.some((r) => {
    try {
      const uc = JSON.parse(String(r.payload)) as UnitConferenceItem;
      return (
        isUnitConferenceApproved(uc) &&
        uc.constituency.toLowerCase() === constRow.name.toLowerCase() &&
        uc.unitName.trim().toLowerCase() === cleanUnit.toLowerCase() &&
        (!uc.panchayath ||
          uc.panchayath.trim().toLowerCase() === canonicalPanName.toLowerCase())
      );
    } catch {
      return false;
    }
  });

  const existingCountRows = await dbQuery<{ cnt: number | string }>(
    "SELECT COUNT(*) as cnt FROM units_wards WHERE panchayath_id = ?",
    [panchayathId],
  );
  const nextNumber = String(Number(existingCountRows[0]?.cnt ?? 0) + 1);
  const wardId = `${panchayathId}-u-${slugifyId(cleanUnit).slice(0, 18)}-${Date.now().toString().slice(-4)}`;

  await dbQuery(
    "INSERT INTO units_wards (id, panchayath_id, panchayath_name, constituency_id, constituency_name, ward_name, ward_number, formed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      wardId,
      panchayathId,
      canonicalPanName,
      constRow.id,
      constRow.name,
      cleanUnit,
      nextNumber,
      alreadyFormed ? 1 : 0,
      new Date().toISOString(),
    ],
  );

  const agg = await dbQuery<{ total: number | string; formed_cnt: number | string }>(
    "SELECT COUNT(*) as total, COALESCE(SUM(formed), 0) as formed_cnt FROM units_wards WHERE panchayath_id = ?",
    [panchayathId],
  );
  const totalWards = Number(agg[0]?.total ?? 0);
  const formedWards = Number(agg[0]?.formed_cnt ?? 0);
  const nextTarget = Math.max(currentTarget, totalWards);
  const nextFormed = Math.max(currentFormed, formedWards);
  const nextActive = Math.max(currentActive, totalWards);
  const nextStatus =
    nextFormed >= nextTarget
      ? "Completed"
      : nextTarget > 0 && nextFormed / nextTarget >= 0.55
        ? "On Track"
        : "Attention";

  await dbQuery(
    "UPDATE panchayaths SET target_units = ?, formed_units = ?, active_campuses = ?, status = ? WHERE id = ?",
    [nextTarget, nextFormed, nextActive, nextStatus, panchayathId],
  );
  const constAgg = await dbQuery<{ formed: number | string; target: number | string }>(
    "SELECT COALESCE(SUM(formed_units), 0) as formed, COALESCE(SUM(target_units), 0) as target FROM panchayaths WHERE constituency_id = ?",
    [constRow.id],
  );
  await dbQuery(
    "UPDATE constituencies SET chartered_units = ?, target_units = CASE WHEN ? > target_units THEN ? ELSE target_units END WHERE id = ?",
    [
      Number(constAgg[0]?.formed ?? 0),
      Number(constAgg[0]?.target ?? 0),
      Number(constAgg[0]?.target ?? 0),
      constRow.id,
    ],
  );
  invalidateCmsCache();
}

export async function ensurePanchayathUnderConstituency({
  constituencyName,
  panchayathName,
}: {
  constituencyName: string;
  panchayathName: string;
}): Promise<void> {
  const cleanConst = constituencyName.trim();
  const cleanPan = panchayathName.trim();
  if (!cleanConst || !cleanPan) return;

  const constituencyRows = await dbQuery<{ id: string; name: string }>(
    "SELECT id, name FROM constituencies WHERE LOWER(name) = LOWER(?) LIMIT 1",
    [cleanConst],
  );
  const constituency = constituencyRows[0];
  if (!constituency) return;

  const existing = await dbQuery<{ id: string }>(
    "SELECT id FROM panchayaths WHERE constituency_id = ? AND LOWER(name) = LOWER(?) LIMIT 1",
    [constituency.id, cleanPan],
  );
  if (existing.length > 0) return;

  await upsertPanchayath({
    id: `${constituency.id}-${slugifyId(cleanPan)}`,
    constituencyId: constituency.id,
    constituencyName: constituency.name,
    name: cleanPan,
    kind: "Grama Panchayath",
    formedUnits: 0,
    targetUnits: 1,
    activeCampuses: 0,
  });
}

export async function listAllOrgAccountsSummary(): Promise<PublicOrgAccount[]> {
  const rows = await dbQuery(
    "SELECT * FROM org_accounts ORDER BY role ASC, constituency_name ASC, panchayath_name ASC",
  );
  return rows.map((r) => sanitizeOrgAccount(mapOrgRow(r)));
}

async function getAllUsedUsernames(): Promise<Set<string>> {
  const rows = await dbQuery<{ username: string }>(
    "SELECT username FROM org_accounts",
  );
  return new Set(rows.map((r) => String(r.username || "").toLowerCase()));
}

function allocateUniqueUsername(base: string, used: Set<string>): string {
  let candidate = base.toLowerCase();
  if (!used.has(candidate)) {
    used.add(candidate);
    return candidate;
  }
  let n = 2;
  while (used.has(`${candidate}-${n}`)) {
    n += 1;
  }
  const unique = `${candidate}-${n}`;
  used.add(unique);
  return unique;
}

export async function generateBulkConstituencyAccounts(): Promise<
  GeneratedCredentialRow[]
> {
  const [constRows, existingRows, allAccountRows] = await Promise.all([
    dbQuery<{ id: string; name: string }>(
      "SELECT id, name FROM constituencies ORDER BY name ASC",
    ),
    dbQuery("SELECT * FROM org_accounts WHERE role = ?", ["constituency"]),
    dbQuery<{ id: string; username: string }>(
      "SELECT id, username FROM org_accounts",
    ),
  ]);
  const existingByConstId = new Map<string, OrgAccountRecord>();
  const existingByConstName = new Map<string, OrgAccountRecord>();
  for (const r of existingRows) {
    const mapped = mapOrgRow(r);
    existingByConstId.set(mapped.constituencyId, mapped);
    existingByConstName.set(
      mapped.constituencyName.trim().toLowerCase(),
      mapped,
    );
  }
  const usedIds = new Set(allAccountRows.map((r) => String(r.id)));
  const usedUsernames = new Set(
    allAccountRows.map((r) => String(r.username || "").toLowerCase()),
  );

  const now = new Date().toISOString();
  const stmts: D1Statement[] = [];
  const generated: GeneratedCredentialRow[] = [];

  for (const c of constRows) {
    const existing =
      existingByConstId.get(c.id) ||
      existingByConstName.get(c.name.trim().toLowerCase());
    const plainPassword = generateReadablePassword("Const");
    const hash = hashPasswordScrypt(plainPassword);

    if (existing) {
      stmts.push({
        sql: "UPDATE org_accounts SET password_hash = ?, constituency_id = ?, constituency_name = ? WHERE id = ?",
        params: [hash, c.id, c.name, existing.id],
      });
      generated.push({
        accountId: existing.id,
        role: "constituency",
        constituencyId: c.id,
        constituencyName: c.name,
        username: existing.username,
        password: plainPassword,
      });
      continue;
    }

    let id = `acc-const-${c.id}`;
    if (usedIds.has(id)) {
      id = `acc-const-${c.id}-${Date.now().toString(36)}`;
    }
    usedIds.add(id);

    const username = allocateUniqueUsername(
      `${toUsernameSlug(c.name)}.const`,
      usedUsernames,
    );

    stmts.push({
      sql: "INSERT INTO org_accounts (id, role, username, password_hash, constituency_id, constituency_name, panchayath_id, panchayath_name, panchayath_kind, setup_completed, committee_json, created_at) VALUES (?, 'constituency', ?, ?, ?, ?, NULL, NULL, NULL, 0, NULL, ?) ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash, constituency_id = excluded.constituency_id, constituency_name = excluded.constituency_name",
      params: [id, username, hash, c.id, c.name, now],
    });

    generated.push({
      accountId: id,
      role: "constituency",
      constituencyId: c.id,
      constituencyName: c.name,
      username,
      password: plainPassword,
    });
  }

  if (stmts.length > 0) await dbBatch(stmts);
  return generated;
}

export async function resetSingleOrgAccountPassword(
  accountId: string,
  constituencyId?: string,
  constituencyName?: string,
): Promise<GeneratedCredentialRow> {
  let existing = accountId.trim()
    ? await getOrgAccountById(accountId.trim())
    : null;

  if (!existing && constituencyId?.trim()) {
    const byConst = await dbQuery(
      "SELECT * FROM org_accounts WHERE role = 'constituency' AND constituency_id = ? LIMIT 1",
      [constituencyId.trim()],
    );
    if (byConst[0]) {
      existing = mapOrgRow(byConst[0]);
    }
  }

  if (!existing && constituencyName?.trim()) {
    const byName = await dbQuery(
      "SELECT * FROM org_accounts WHERE role = 'constituency' AND LOWER(constituency_name) = ? LIMIT 1",
      [constituencyName.trim().toLowerCase()],
    );
    if (byName[0]) {
      existing = mapOrgRow(byName[0]);
    }
  }

  if (!existing && constituencyId?.trim() && constituencyName?.trim()) {
    const cleanConstId = constituencyId.trim();
    const cleanConstName = constituencyName.trim();
    const allAccountRows = await dbQuery<{ id: string; username: string }>(
      "SELECT id, username FROM org_accounts",
    );
    const usedIds = new Set(allAccountRows.map((r) => String(r.id)));
    const usedUsernames = new Set(
      allAccountRows.map((r) => String(r.username || "").toLowerCase()),
    );

    let id = accountId.trim() || `acc-const-${cleanConstId}`;
    if (usedIds.has(id)) {
      id = `acc-const-${cleanConstId}-${Date.now().toString(36)}`;
    }
    const username = allocateUniqueUsername(
      `${toUsernameSlug(cleanConstName)}.const`,
      usedUsernames,
    );
    const plainPassword = generateReadablePassword("Const");
    const now = new Date().toISOString();
    await dbQuery(
      "INSERT INTO org_accounts (id, role, username, password_hash, constituency_id, constituency_name, setup_completed, created_at) VALUES (?, 'constituency', ?, ?, ?, ?, 0, ?) ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash, constituency_id = excluded.constituency_id, constituency_name = excluded.constituency_name",
      [
        id,
        username,
        hashPasswordScrypt(plainPassword),
        cleanConstId,
        cleanConstName,
        now,
      ],
    );
    return {
      accountId: id,
      role: "constituency",
      constituencyId: cleanConstId,
      constituencyName: cleanConstName,
      username,
      password: plainPassword,
    };
  }
  if (!existing) {
    throw new Error("Account not found.");
  }
  const plainPassword = generateReadablePassword(
    existing.role === "constituency" ? "Const" : "Local",
  );
  await dbQuery("UPDATE org_accounts SET password_hash = ? WHERE id = ?", [
    hashPasswordScrypt(plainPassword),
    existing.id,
  ]);
  return {
    accountId: existing.id,
    role: existing.role,
    constituencyId: existing.constituencyId,
    constituencyName: existing.constituencyName,
    panchayathId: existing.panchayathId,
    panchayathName: existing.panchayathName,
    panchayathKind: existing.panchayathKind,
    username: existing.username,
    password: plainPassword,
  };
}

export async function generateBulkLocalBodyAccounts(
  constituencyId: string,
): Promise<GeneratedCredentialRow[]> {
  const localRows = await dbQuery<{
    id: string;
    constituency_id: string;
    constituency_name: string;
    name: string;
    kind: string;
  }>(
    "SELECT id, constituency_id, constituency_name, name, kind FROM panchayaths WHERE constituency_id = ? ORDER BY name ASC",
    [constituencyId],
  );

  if (localRows.length === 0) {
    throw new Error(
      "List at least one Panchayath or Municipality under this constituency first.",
    );
  }

  const [existingRows, allAccountRows] = await Promise.all([
    dbQuery(
      "SELECT * FROM org_accounts WHERE role = 'localbody' AND constituency_id = ?",
      [constituencyId],
    ),
    dbQuery<{ id: string; username: string }>(
      "SELECT id, username FROM org_accounts",
    ),
  ]);
  const existingByPan = new Map<string, OrgAccountRecord>();
  for (const r of existingRows) {
    const mapped = mapOrgRow(r);
    if (mapped.panchayathId) existingByPan.set(mapped.panchayathId, mapped);
  }
  const usedIds = new Set(allAccountRows.map((r) => String(r.id)));
  const usedUsernames = new Set(
    allAccountRows.map((r) => String(r.username || "").toLowerCase()),
  );

  const now = new Date().toISOString();
  const stmts: D1Statement[] = [];
  const generated: GeneratedCredentialRow[] = [];

  for (const p of localRows) {
    const existing = existingByPan.get(p.id);
    const plainPassword = generateReadablePassword("Unit");
    const hash = hashPasswordScrypt(plainPassword);

    if (existing) {
      stmts.push({
        sql: "UPDATE org_accounts SET password_hash = ?, panchayath_name = ?, panchayath_kind = ? WHERE id = ?",
        params: [hash, p.name, p.kind, existing.id],
      });
      generated.push({
        accountId: existing.id,
        role: "localbody",
        constituencyId: p.constituency_id,
        constituencyName: p.constituency_name,
        panchayathId: p.id,
        panchayathName: p.name,
        panchayathKind: p.kind,
        username: existing.username,
        password: plainPassword,
      });
      continue;
    }

    let id = `acc-lb-${p.id}`;
    if (usedIds.has(id)) {
      id = `acc-lb-${p.id}-${Date.now().toString(36)}`;
    }
    usedIds.add(id);

    const suffix = p.kind === "Municipality" ? "mun" : "gp";
    const username = allocateUniqueUsername(
      `${toUsernameSlug(p.name)}.${toUsernameSlug(p.constituency_name).slice(0, 4)}.${suffix}`,
      usedUsernames,
    );

    stmts.push({
      sql: "INSERT INTO org_accounts (id, role, username, password_hash, constituency_id, constituency_name, panchayath_id, panchayath_name, panchayath_kind, setup_completed, committee_json, created_at) VALUES (?, 'localbody', ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?) ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash, panchayath_id = excluded.panchayath_id, panchayath_name = excluded.panchayath_name, panchayath_kind = excluded.panchayath_kind",
      params: [
        id,
        username,
        hash,
        p.constituency_id,
        p.constituency_name,
        p.id,
        p.name,
        p.kind,
        now,
      ],
    });

    generated.push({
      accountId: id,
      role: "localbody",
      constituencyId: p.constituency_id,
      constituencyName: p.constituency_name,
      panchayathId: p.id,
      panchayathName: p.name,
      panchayathKind: p.kind,
      username,
      password: plainPassword,
    });
  }

  if (stmts.length > 0) await dbBatch(stmts);
  return generated;
}

export interface CommitteeSetupPayload {
  president: {
    name: string;
    phone: string;
    email?: string;
    bloodGroup?: BloodGroup | "";
    photoDataUrl?: string;
    photoSrc?: string;
    panchayath?: string;
    unitName?: string;
  };
  generalSecretary: {
    name: string;
    phone: string;
    email?: string;
    bloodGroup?: BloodGroup | "";
    photoDataUrl?: string;
    photoSrc?: string;
    panchayath?: string;
    unitName?: string;
  };
  treasurer: {
    name: string;
    phone: string;
    email?: string;
    bloodGroup?: BloodGroup | "";
    photoDataUrl?: string;
    photoSrc?: string;
    panchayath?: string;
    unitName?: string;
  };
  vicePresidents: Array<{
    name: string;
    phone?: string;
    bloodGroup?: BloodGroup | "";
    panchayath?: string;
    unitName?: string;
  }>;
  jointSecretaries: Array<{
    name: string;
    phone?: string;
    bloodGroup?: BloodGroup | "";
    panchayath?: string;
    unitName?: string;
  }>;
  districtWorkingMembers?: Array<{
    name: string;
    phone?: string;
    bloodGroup?: BloodGroup | "";
    panchayath?: string;
    unitName: string;
    position: string;
  }>;
}

async function resolveOfficerUploads(
  subdir: "committee" | "units",
  prefix: string,
  payload: CommitteeSetupPayload,
): Promise<OrgCommitteeData> {
  const [presUrl, secUrl, treasUrl] = await Promise.all([
    payload.president.photoDataUrl?.startsWith("data:image/")
      ? saveCmsImageUpload(subdir, `${prefix}-pres`, payload.president.photoDataUrl)
      : Promise.resolve(payload.president.photoSrc),
    payload.generalSecretary.photoDataUrl?.startsWith("data:image/")
      ? saveCmsImageUpload(
          subdir,
          `${prefix}-sec`,
          payload.generalSecretary.photoDataUrl,
        )
      : Promise.resolve(payload.generalSecretary.photoSrc),
    payload.treasurer.photoDataUrl?.startsWith("data:image/")
      ? saveCmsImageUpload(
          subdir,
          `${prefix}-treas`,
          payload.treasurer.photoDataUrl,
        )
      : Promise.resolve(payload.treasurer.photoSrc),
  ]);

  return {
    president: {
      name: payload.president.name.trim(),
      phone: payload.president.phone.trim(),
      email: payload.president.email?.trim() || undefined,
      bloodGroup: (payload.president.bloodGroup || "") as BloodGroup | "",
      photoSrc: presUrl,
      panchayath: payload.president.panchayath?.trim() || undefined,
      unitName: payload.president.unitName?.trim() || undefined,
    },
    generalSecretary: {
      name: payload.generalSecretary.name.trim(),
      phone: payload.generalSecretary.phone.trim(),
      email: payload.generalSecretary.email?.trim() || undefined,
      bloodGroup: (payload.generalSecretary.bloodGroup || "") as BloodGroup | "",
      photoSrc: secUrl,
      panchayath: payload.generalSecretary.panchayath?.trim() || undefined,
      unitName: payload.generalSecretary.unitName?.trim() || undefined,
    },
    treasurer: {
      name: payload.treasurer.name.trim(),
      phone: payload.treasurer.phone.trim(),
      email: payload.treasurer.email?.trim() || undefined,
      bloodGroup: (payload.treasurer.bloodGroup || "") as BloodGroup | "",
      photoSrc: treasUrl,
      panchayath: payload.treasurer.panchayath?.trim() || undefined,
      unitName: payload.treasurer.unitName?.trim() || undefined,
    },
    vicePresidents: payload.vicePresidents
      .map((m) => ({
        name: m.name.trim(),
        phone: m.phone?.trim() || undefined,
        bloodGroup: (m.bloodGroup || "") as BloodGroup | "",
        panchayath: m.panchayath?.trim() || undefined,
        unitName: m.unitName?.trim() || undefined,
      }))
      .filter((m) => m.name.length > 0),
    jointSecretaries: payload.jointSecretaries
      .map((m) => ({
        name: m.name.trim(),
        phone: m.phone?.trim() || undefined,
        bloodGroup: (m.bloodGroup || "") as BloodGroup | "",
        panchayath: m.panchayath?.trim() || undefined,
        unitName: m.unitName?.trim() || undefined,
      }))
      .filter((m) => m.name.length > 0),
    districtWorkingMembers: (payload.districtWorkingMembers ?? [])
      .map((m) => ({
        name: m.name.trim(),
        phone: m.phone?.trim() || undefined,
        bloodGroup: (m.bloodGroup || "") as BloodGroup | "",
        panchayath: m.panchayath?.trim() || undefined,
        unitName: m.unitName?.trim() || "",
        position: m.position?.trim() || "District Working Committee Member",
      }))
      .filter((m) => m.name.length > 0),
  };
}

async function syncCommitteeMemberUnits(
  constituencyName: string,
  committee: OrgCommitteeData,
  fixedPanchayathName?: string,
): Promise<void> {
  const entries: Array<{ panchayath?: string; unitName?: string }> = [
    committee.president,
    committee.generalSecretary,
    committee.treasurer,
    ...committee.vicePresidents,
    ...committee.jointSecretaries,
    ...(committee.districtWorkingMembers ?? []),
  ];

  const seen = new Set<string>();
  for (const entry of entries) {
    const pan = (fixedPanchayathName || entry.panchayath || "").trim();
    const unit = (entry.unitName || "").trim();
    if (!pan) continue;
    await ensurePanchayathUnderConstituency({
      constituencyName,
      panchayathName: pan,
    });
    if (!unit) continue;
    const dedupeKey = `${constituencyName.toLowerCase()}::${pan.toLowerCase()}::${unit.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    await ensureUnitWardUnderLocalBody({
      constituencyName,
      panchayathName: pan,
      unitName: unit,
    });
  }
}

export async function saveConstituencyCommitteeAndSync(
  account: OrgAccountRecord,
  input: CommitteeSetupPayload,
): Promise<OrgCommitteeData> {
  const committee = await resolveOfficerUploads(
    "committee",
    `c-${account.constituencyId}`,
    input,
  );

  // Sync President, General Secretary, Treasurer directly onto public /committee page
  const constMeta = CONSTITUENCY_COMMITTEES.find(
    (c) =>
      c.id === account.constituencyId ||
      c.name.toLowerCase() === account.constituencyName.toLowerCase(),
  );
  const zone = constMeta?.zone ?? "Central";
  const colorOffset = Array.from(account.constituencyId).reduce(
    (sum, ch) => sum + ch.charCodeAt(0),
    0,
  );

  const syncedBearers: Array<{
    key: string;
    role: string;
    member: UnitCommitteeMemberInput;
    sortOrder: number;
    stampColor: string;
  }> = [
    {
      key: `const-${account.constituencyId}-president`,
      role: "President",
      member: committee.president,
      sortOrder: 100,
      stampColor: STAMP_PALETTE[colorOffset % STAMP_PALETTE.length],
    },
    {
      key: `const-${account.constituencyId}-secretary`,
      role: "General Secretary",
      member: committee.generalSecretary,
      sortOrder: 101,
      stampColor: STAMP_PALETTE[(colorOffset + 2) % STAMP_PALETTE.length],
    },
    {
      key: `const-${account.constituencyId}-treasurer`,
      role: "Treasurer",
      member: committee.treasurer,
      sortOrder: 102,
      stampColor: STAMP_PALETTE[(colorOffset + 4) % STAMP_PALETTE.length],
    },
  ];

  const existingMemberRows = await dbQuery<{
    id: string;
    payload: string;
  }>("SELECT id, payload FROM committee_members WHERE id IN (?, ?, ?)", [
    syncedBearers[0].key,
    syncedBearers[1].key,
    syncedBearers[2].key,
  ]);
  const existingMap = new Map<string, CommitteeMemberRecord>();
  for (const r of existingMemberRows) {
    existingMap.set(r.id, JSON.parse(r.payload) as CommitteeMemberRecord);
  }

  const stmts: D1Statement[] = [
    {
      sql: "UPDATE org_accounts SET committee_json = ? WHERE id = ?",
      params: [JSON.stringify(committee), account.id],
    },
  ];

  syncedBearers.forEach((b) => {
    const prev = existingMap.get(b.key);
    const rec: CommitteeMemberRecord = {
      id: b.key,
      name: b.member.name,
      role: b.role,
      level: "constituency",
      constituency: account.constituencyName,
      panchayath: b.member.panchayath,
      unitName: b.member.unitName,
      zone,
      phone: b.member.phone || "",
      bloodGroup: (b.member.bloodGroup || "") as BloodGroup | "",
      email: b.member.email?.trim() || "",
      instagram: "",
      facebook: "",
      photoSrc: b.member.photoSrc || prev?.photoSrc,
      stampColor: prev?.stampColor || b.stampColor,
      qrCodeId:
        prev?.qrCodeId ||
        `MSF-MLP-${account.constituencyId.toUpperCase().slice(0, 4)}-${b.role.slice(0, 3).toUpperCase()}`,
    };
    stmts.push({
      sql: "INSERT INTO committee_members (id, sort_order, payload) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload",
      params: [rec.id, b.sortOrder, JSON.stringify(rec)],
    });
  });

  await dbBatch(stmts);
  await syncCommitteeMemberUnits(account.constituencyName, committee);
  invalidateCmsCache();
  return committee;
}

export async function saveConstituencyLocalBodies(
  account: OrgAccountRecord,
  bodies: Array<{
    name: string;
    kind: "Municipality" | "Grama Panchayath";
    targetUnits?: number;
  }>,
): Promise<PanchayathRecord[]> {
  const cleaned = bodies
    .map((b) => ({
      name: b.name.trim(),
      kind: (b.kind === "Municipality"
        ? "Municipality"
        : "Grama Panchayath") as "Municipality" | "Grama Panchayath",
      targetUnits: Math.max(1, Number(b.targetUnits ?? 10)),
    }))
    .filter((b) => b.name.length > 0);

  if (cleaned.length === 0) {
    throw new Error("Add at least one Panchayath or Municipality.");
  }

  const results: PanchayathRecord[] = [];
  for (const b of cleaned) {
    const id = `${account.constituencyId}-${slugifyId(b.name)}`;
    const existingRows = await dbQuery<{
      formed_units: number | string;
      active_campuses: number | string;
    }>(
      "SELECT formed_units, active_campuses FROM panchayaths WHERE id = ? LIMIT 1",
      [id],
    );
    const saved = await upsertPanchayath({
      id,
      constituencyId: account.constituencyId,
      constituencyName: account.constituencyName,
      name: b.name,
      kind: b.kind,
      formedUnits: Number(existingRows[0]?.formed_units ?? 0),
      targetUnits: b.targetUnits,
      activeCampuses: Number(existingRows[0]?.active_campuses ?? 0),
    });
    results.push(saved);
  }

  // Mark setup complete when committee_json is saved
  const fresh = await getOrgAccountById(account.id);
  if (fresh?.committee) {
    await dbQuery("UPDATE org_accounts SET setup_completed = 1 WHERE id = ?", [
      account.id,
    ]);
    await syncCommitteeMemberUnits(account.constituencyName, fresh.committee);
  }
  invalidateCmsCache();

  return results;
}

export async function deleteConstituencyLocalBody(
  account: OrgAccountRecord,
  panchayathId: string,
): Promise<{ deletedName: string }> {
  const cleanId = panchayathId.trim();
  if (!cleanId) {
    throw new Error("Local body ID is required.");
  }
  const existing = await dbQuery<{
    id: string;
    name: string;
    constituency_id: string;
  }>(
    "SELECT id, name, constituency_id FROM panchayaths WHERE id = ? AND constituency_id = ? LIMIT 1",
    [cleanId, account.constituencyId],
  );
  if (!existing[0]) {
    throw new Error("Local body not found under this constituency.");
  }
  const deletedName = String(existing[0].name);

  await dbBatch([
    {
      sql: "DELETE FROM panchayaths WHERE id = ? AND constituency_id = ?",
      params: [cleanId, account.constituencyId],
    },
    {
      sql: "DELETE FROM org_accounts WHERE role = 'localbody' AND constituency_id = ? AND panchayath_id = ?",
      params: [account.constituencyId, cleanId],
    },
    {
      sql: "DELETE FROM units_wards WHERE constituency_id = ? AND panchayath_id = ?",
      params: [account.constituencyId, cleanId],
    },
  ]);

  const remaining = await dbQuery<{
    formed_units: number | string;
    target_units: number | string;
  }>(
    "SELECT formed_units, target_units FROM panchayaths WHERE constituency_id = ?",
    [account.constituencyId],
  );
  const sumTarget = remaining.reduce(
    (sum, r) => sum + Number(r.target_units ?? 0),
    0,
  );
  const sumFormed = remaining.reduce(
    (sum, r) => sum + Number(r.formed_units ?? 0),
    0,
  );
  await dbQuery(
    "UPDATE constituencies SET target_units = ?, chartered_units = ? WHERE id = ?",
    [sumTarget, sumFormed, account.constituencyId],
  );
  invalidateCmsCache();
  return { deletedName };
}

export async function saveLocalBodyCommittee(
  account: OrgAccountRecord,
  input: CommitteeSetupPayload,
): Promise<OrgCommitteeData> {
  const committee = await resolveOfficerUploads(
    "units",
    `lb-${account.panchayathId || account.id}`,
    input,
  );
  await dbQuery("UPDATE org_accounts SET committee_json = ? WHERE id = ?", [
    JSON.stringify(committee),
    account.id,
  ]);
  if (account.panchayathName) {
    await syncCommitteeMemberUnits(
      account.constituencyName,
      committee,
      account.panchayathName,
    );
  }
  return committee;
}

export async function saveLocalBodyUnits(
  account: OrgAccountRecord,
  units: Array<{ id?: string; wardName: string; wardNumber: string }>,
  replaceMissing = false,
): Promise<UnitWardRecord[]> {
  if (!account.panchayathId || !account.panchayathName) {
    throw new Error("Local body reference missing on account.");
  }

  const dedupedInput: Array<{
    id?: string;
    wardName: string;
    wardNumber: string;
  }> = [];
  const seenNames = new Set<string>();
  for (const u of units) {
    const wardName = u.wardName.trim();
    const wardNumber = u.wardNumber.trim() || "1";
    if (!wardName) continue;
    const key = wardName.toLowerCase();
    if (seenNames.has(key)) continue;
    seenNames.add(key);
    dedupedInput.push({ id: u.id, wardName, wardNumber });
  }

  if (dedupedInput.length === 0) {
    throw new Error("Add at least one unit / ward name and number.");
  }

  const [existingRows, ucRows] = await dbReadBatch([
    {
      sql: "SELECT * FROM units_wards WHERE panchayath_id = ?",
      params: [account.panchayathId],
    },
    { sql: "SELECT payload FROM unit_conferences" },
  ]);

  const approvedConfs = ucRows
    .map((r) => {
      try {
        return JSON.parse(String(r.payload)) as UnitConferenceItem;
      } catch {
        return null;
      }
    })
    .filter(
      (uc): uc is UnitConferenceItem =>
        Boolean(uc) &&
        isUnitConferenceApproved(uc!) &&
        uc!.constituency.toLowerCase() ===
          account.constituencyName.toLowerCase() &&
        (uc!.panchayath || "").toLowerCase() ===
          (account.panchayathName || "").toLowerCase(),
    );

  const existingById = new Map<
    string,
    {
      id: string;
      formed: boolean;
      createdAt: string;
      wardName: string;
      wardNumber: string;
    }
  >();
  const existingByName = new Map<
    string,
    {
      id: string;
      formed: boolean;
      createdAt: string;
      wardName: string;
      wardNumber: string;
    }
  >();
  for (const r of existingRows) {
    const item = {
      id: String(r.id),
      formed: Number(r.formed) === 1,
      createdAt: String(r.created_at),
      wardName: String(r.ward_name),
      wardNumber: String(r.ward_number),
    };
    existingById.set(item.id, item);
    const nameKey = item.wardName.trim().toLowerCase();
    const prev = existingByName.get(nameKey);
    if (!prev || (!prev.formed && item.formed)) {
      existingByName.set(nameKey, item);
    }
  }

  const now = new Date().toISOString();
  const stmts: D1Statement[] = [];
  const keptIds = new Set<string>();
  const resultList: UnitWardRecord[] = [];

  for (let i = 0; i < dedupedInput.length; i++) {
    const u = dedupedInput[i];
    const matched =
      (u.id ? existingById.get(u.id) : undefined) ||
      existingByName.get(u.wardName.toLowerCase());

    if (matched) {
      keptIds.add(matched.id);
      stmts.push({
        sql: "UPDATE units_wards SET ward_name = ?, ward_number = ? WHERE id = ?",
        params: [u.wardName, u.wardNumber, matched.id],
      });
      resultList.push({
        id: matched.id,
        panchayathId: account.panchayathId,
        panchayathName: account.panchayathName,
        constituencyId: account.constituencyId,
        constituencyName: account.constituencyName,
        wardName: u.wardName,
        wardNumber: u.wardNumber,
        formed: matched.formed,
        createdAt: matched.createdAt,
      });
    } else {
      const hasApprovedConf = approvedConfs.some(
        (uc) => uc.unitName.trim().toLowerCase() === u.wardName.toLowerCase(),
      );
      const id = `${account.panchayathId}-w-${slugifyId(u.wardNumber)}-${slugifyId(u.wardName).slice(0, 12)}-${Date.now().toString().slice(-4)}-${i}`;
      keptIds.add(id);
      stmts.push({
        sql: "INSERT INTO units_wards (id, panchayath_id, panchayath_name, constituency_id, constituency_name, ward_name, ward_number, formed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        params: [
          id,
          account.panchayathId,
          account.panchayathName,
          account.constituencyId,
          account.constituencyName,
          u.wardName,
          u.wardNumber,
          hasApprovedConf ? 1 : 0,
          now,
        ],
      });
      resultList.push({
        id,
        panchayathId: account.panchayathId,
        panchayathName: account.panchayathName,
        constituencyId: account.constituencyId,
        constituencyName: account.constituencyName,
        wardName: u.wardName,
        wardNumber: u.wardNumber,
        formed: hasApprovedConf,
        createdAt: now,
      });
    }
  }

  for (const r of existingRows) {
    const existingId = String(r.id);
    if (!keptIds.has(existingId)) {
      const isFormed = Number(r.formed) === 1;
      if (!isFormed && replaceMissing) {
        stmts.push({
          sql: "DELETE FROM units_wards WHERE id = ?",
          params: [existingId],
        });
      }
    }
  }

  if (stmts.length > 0) await dbBatch(stmts);
  await syncPanchayathCountsFromWards(
    account.panchayathId,
    account.constituencyId,
  );

  const fresh = await getOrgAccountById(account.id);
  if (fresh?.committee) {
    await dbQuery("UPDATE org_accounts SET setup_completed = 1 WHERE id = ?", [
      account.id,
    ]);
  }
  invalidateCmsCache();

  return resultList;
}

export async function toggleUnitWardFormed(
  account: OrgAccountRecord,
  wardId: string,
  formed: boolean,
): Promise<void> {
  if (!account.panchayathId) return;
  await dbQuery(
    "UPDATE units_wards SET formed = ? WHERE id = ? AND panchayath_id = ?",
    [formed ? 1 : 0, wardId, account.panchayathId],
  );
  await syncPanchayathCountsFromWards(
    account.panchayathId,
    account.constituencyId,
  );
}

async function syncPanchayathCountsFromWards(
  panchayathId: string,
  constituencyId: string,
): Promise<void> {
  const agg = await dbQuery<{ total: number | string; formed_cnt: number | string }>(
    "SELECT COUNT(*) as total, COALESCE(SUM(formed), 0) as formed_cnt FROM units_wards WHERE panchayath_id = ?",
    [panchayathId],
  );
  const totalWards = Number(agg[0]?.total ?? 0);
  const formedWards = Number(agg[0]?.formed_cnt ?? 0);
  if (totalWards > 0) {
    const status =
      formedWards >= totalWards
        ? "Completed"
        : formedWards / totalWards >= 0.55
          ? "On Track"
          : "Attention";
    await dbQuery(
      "UPDATE panchayaths SET target_units = ?, formed_units = ?, active_campuses = ?, status = ? WHERE id = ?",
      [totalWards, formedWards, totalWards, status, panchayathId],
    );
    const constAgg = await dbQuery<{ formed: number | string; target: number | string }>(
      "SELECT COALESCE(SUM(formed_units), 0) as formed, COALESCE(SUM(target_units), 0) as target FROM panchayaths WHERE constituency_id = ?",
      [constituencyId],
    );
    await dbQuery(
      "UPDATE constituencies SET chartered_units = ?, target_units = CASE WHEN ? > 0 THEN ? ELSE target_units END WHERE id = ?",
      [
        Number(constAgg[0]?.formed ?? 0),
        Number(constAgg[0]?.target ?? 0),
        Number(constAgg[0]?.target ?? 0),
        constituencyId,
      ],
    );
  }
}

export async function getConstituencyPortalSnapshot(accountId: string) {
  const account = await getOrgAccountById(accountId);
  if (!account || account.role !== "constituency") return null;

  const [
    constRows,
    panRows,
    wardRows,
    lbAccRows,
    ucRows,
    circularRows,
    upcomingRows,
    tplRows,
  ] = await dbReadBatch([
    {
      sql: "SELECT * FROM constituencies WHERE id = ? LIMIT 1",
      params: [account.constituencyId],
    },
    {
      sql: "SELECT * FROM panchayaths WHERE constituency_id = ? ORDER BY name ASC",
      params: [account.constituencyId],
    },
    {
      sql: "SELECT * FROM units_wards WHERE constituency_id = ? ORDER BY panchayath_name ASC, ward_number ASC",
      params: [account.constituencyId],
    },
    {
      sql: "SELECT * FROM org_accounts WHERE role = 'localbody' AND constituency_id = ? ORDER BY panchayath_name ASC",
      params: [account.constituencyId],
    },
    { sql: "SELECT payload FROM unit_conferences ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM circulars ORDER BY sort_order ASC" },
    { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
    {
      sql: "SELECT value FROM site_settings WHERE key = ? LIMIT 1",
      params: ["unit_templates"],
    },
  ]);

  const cRow = constRows[0] as Record<string, unknown> | undefined;
  const constituency: ConstituencyRecord | null = cRow
    ? {
        id: String(cRow.id),
        name: String(cRow.name),
        zone: cRow.zone as ConstituencyRecord["zone"],
        charteredUnits: Number(cRow.chartered_units),
        targetUnits: Number(cRow.target_units),
      }
    : null;

  const panchayaths: PanchayathRecord[] = panRows.map((r) => ({
    id: String(r.id),
    constituencyId: String(r.constituency_id),
    constituencyName: String(r.constituency_name),
    name: String(r.name),
    kind: r.kind as PanchayathRecord["kind"],
    formedUnits: Number(r.formed_units),
    targetUnits: Number(r.target_units),
    activeCampuses: Number(r.active_campuses),
    status: r.status as PanchayathRecord["status"],
  }));

  const unitsWards = await deduplicateAndCleanWards(
    wardRows.map((r) => ({
      id: String(r.id),
      panchayathId: String(r.panchayath_id),
      panchayathName: String(r.panchayath_name),
      constituencyId: String(r.constituency_id),
      constituencyName: String(r.constituency_name),
      wardName: String(r.ward_name),
      wardNumber: String(r.ward_number),
      formed: Number(r.formed) === 1,
      createdAt: String(r.created_at),
    })),
  );

  const localBodyAccounts: PublicOrgAccount[] = lbAccRows.map((r) =>
    sanitizeOrgAccount(mapOrgRow(r)),
  );

  const scopedConfs = ucRows
    .map((r) => JSON.parse(String(r.payload)) as UnitConferenceItem)
    .filter(
      (uc) =>
        uc.constituency.toLowerCase() === account.constituencyName.toLowerCase(),
    );
  const unitConferences = scopedConfs.filter(isUnitConferenceApproved);
  const pendingConferences = scopedConfs.filter(
    (uc) => uc.reviewStatus === "pending",
  );
  let unitTemplates = DEFAULT_UNIT_TEMPLATES;
  const tplVal = (tplRows[0] as { value?: string } | undefined)?.value;
  if (tplVal) {
    try {
      unitTemplates = {
        ...DEFAULT_UNIT_TEMPLATES,
        ...JSON.parse(tplVal),
      };
    } catch {
      unitTemplates = DEFAULT_UNIT_TEMPLATES;
    }
  }

  const circulars = circularRows
    .map((r) => JSON.parse(String(r.payload)) as CircularItem)
    .filter((c) => {
      const audience = c.targetAudience ?? "both";
      if (audience !== "both" && audience !== "constituency") return false;
      if (
        c.targetConstituencyId &&
        c.targetConstituencyId !== "all" &&
        c.targetConstituencyId !== account.constituencyId
      ) {
        return false;
      }
      return true;
    });

  const scheduledUnits = upcomingRows
    .map((r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem)
    .filter(
      (u) =>
        u.kind === "unit" &&
        (u.constituency || "").toLowerCase() ===
          account.constituencyName.toLowerCase(),
    );

  return {
    account: sanitizeOrgAccount(account),
    constituency,
    panchayaths,
    unitsWards,
    localBodyAccounts,
    unitConferences,
    pendingConferences,
    unitTemplates,
    circulars,
    scheduledUnits,
  };
}

export async function getLocalBodyPortalSnapshot(accountId: string) {
  const account = await getOrgAccountById(accountId);
  if (!account || account.role !== "localbody" || !account.panchayathId) {
    return null;
  }

  const [panRows, wardRows, ucRows, circularRows, upcomingRows, tplRows] =
    await dbReadBatch([
      {
        sql: "SELECT * FROM panchayaths WHERE id = ? LIMIT 1",
        params: [account.panchayathId],
      },
      {
        sql: "SELECT * FROM units_wards WHERE panchayath_id = ? ORDER BY ward_number ASC, ward_name ASC",
        params: [account.panchayathId],
      },
      { sql: "SELECT payload FROM unit_conferences ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM circulars ORDER BY sort_order ASC" },
      { sql: "SELECT payload FROM upcoming_events ORDER BY sort_order ASC" },
      {
        sql: "SELECT value FROM site_settings WHERE key = ? LIMIT 1",
        params: ["unit_templates"],
      },
    ]);

  const pRow = panRows[0] as Record<string, unknown> | undefined;
  const unitsWards = await deduplicateAndCleanWards(
    wardRows.map((r) => ({
      id: String(r.id),
      panchayathId: String(r.panchayath_id),
      panchayathName: String(r.panchayath_name),
      constituencyId: String(r.constituency_id),
      constituencyName: String(r.constituency_name),
      wardName: String(r.ward_name),
      wardNumber: String(r.ward_number),
      formed: Number(r.formed) === 1,
      createdAt: String(r.created_at),
    })),
  );

  const actualFormed = unitsWards.filter((w) => w.formed).length;
  const actualTotal = unitsWards.length;
  const panchayath: PanchayathRecord | null = pRow
    ? {
        id: String(pRow.id),
        constituencyId: String(pRow.constituency_id),
        constituencyName: String(pRow.constituency_name),
        name: String(pRow.name),
        kind: pRow.kind as PanchayathRecord["kind"],
        formedUnits: actualTotal > 0 ? actualFormed : Number(pRow.formed_units),
        targetUnits: actualTotal > 0 ? actualTotal : Number(pRow.target_units),
        activeCampuses:
          actualTotal > 0 ? actualTotal : Number(pRow.active_campuses),
        status: pRow.status as PanchayathRecord["status"],
      }
    : null;

  const targetName = (account.panchayathName || "").toLowerCase();
  const scopedConfs = ucRows
    .map((r) => JSON.parse(String(r.payload)) as UnitConferenceItem)
    .filter(
      (uc) =>
        uc.constituency.toLowerCase() ===
          account.constituencyName.toLowerCase() &&
        (uc.panchayath || "").toLowerCase() === targetName,
    );
  const unitConferences = scopedConfs.filter(isUnitConferenceApproved);
  const pendingConferences = scopedConfs.filter(
    (uc) => uc.reviewStatus === "pending",
  );
  let unitTemplates = DEFAULT_UNIT_TEMPLATES;
  const tplVal = (tplRows[0] as { value?: string } | undefined)?.value;
  if (tplVal) {
    try {
      unitTemplates = {
        ...DEFAULT_UNIT_TEMPLATES,
        ...JSON.parse(tplVal),
      };
    } catch {
      unitTemplates = DEFAULT_UNIT_TEMPLATES;
    }
  }

  const circulars = circularRows
    .map((r) => JSON.parse(String(r.payload)) as CircularItem)
    .filter((c) => {
      const audience = c.targetAudience ?? "both";
      if (audience !== "both" && audience !== "localbody") return false;
      if (
        c.targetConstituencyId &&
        c.targetConstituencyId !== "all" &&
        c.targetConstituencyId !== account.constituencyId
      ) {
        return false;
      }
      return true;
    });

  const scheduledUnits = upcomingRows
    .map((r) => JSON.parse(String(r.payload)) as UpcomingScheduleItem)
    .filter(
      (u) =>
        u.kind === "unit" &&
        (u.constituency || "").toLowerCase() ===
          account.constituencyName.toLowerCase() &&
        (u.panchayath || "").toLowerCase() === targetName,
    );

  return {
    account: sanitizeOrgAccount(account),
    panchayath,
    unitsWards,
    unitConferences,
    pendingConferences,
    unitTemplates,
    circulars,
    scheduledUnits,
  };
}

export async function clearConstituencyData(
  constituencyId: string,
  constituencyName: string,
): Promise<void> {
  const normName = constituencyName.trim().toLowerCase();
  const [ucRows, cmRows, ueRows] = await Promise.all([
    dbQuery<{ id: string; payload: string }>(
      "SELECT id, payload FROM unit_conferences",
    ),
    dbQuery<{ id: string; payload: string }>(
      "SELECT id, payload FROM committee_members",
    ),
    dbQuery<{ id: string; payload: string }>(
      "SELECT id, payload FROM upcoming_events",
    ),
  ]);

  const stmts: D1Statement[] = [
    {
      sql: "DELETE FROM org_accounts WHERE role = 'localbody' AND constituency_id = ?",
      params: [constituencyId],
    },
    {
      sql: "UPDATE org_accounts SET setup_completed = 0, committee_json = NULL WHERE role = 'constituency' AND constituency_id = ?",
      params: [constituencyId],
    },
    {
      sql: "DELETE FROM panchayaths WHERE constituency_id = ?",
      params: [constituencyId],
    },
    {
      sql: "DELETE FROM units_wards WHERE constituency_id = ?",
      params: [constituencyId],
    },
    {
      sql: "UPDATE constituencies SET chartered_units = 0, target_units = 0 WHERE id = ?",
      params: [constituencyId],
    },
  ];

  for (const row of ucRows) {
    try {
      const uc = JSON.parse(row.payload) as { constituency?: string };
      if ((uc.constituency || "").trim().toLowerCase() === normName) {
        stmts.push({
          sql: "DELETE FROM unit_conferences WHERE id = ?",
          params: [row.id],
        });
      }
    } catch {
      // ignore malformed payload
    }
  }

  for (const row of cmRows) {
    try {
      const cm = JSON.parse(row.payload) as {
        level?: string;
        constituency?: string;
      };
      if (
        row.id.startsWith(`const-${constituencyId}-`) ||
        (cm.level === "constituency" &&
          (cm.constituency || "").trim().toLowerCase() === normName)
      ) {
        stmts.push({
          sql: "DELETE FROM committee_members WHERE id = ?",
          params: [row.id],
        });
      }
    } catch {
      // ignore malformed payload
    }
  }

  for (const row of ueRows) {
    try {
      const ue = JSON.parse(row.payload) as {
        kind?: string;
        constituency?: string;
      };
      if (
        ue.kind === "unit" &&
        (ue.constituency || "").trim().toLowerCase() === normName
      ) {
        stmts.push({
          sql: "DELETE FROM upcoming_events WHERE id = ?",
          params: [row.id],
        });
      }
    } catch {
      // ignore malformed payload
    }
  }

  await dbBatch(stmts);
  invalidateCmsCache();
}
