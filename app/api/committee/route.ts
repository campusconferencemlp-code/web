import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  CONSTITUENCY_COMMITTEES,
  STAMP_PALETTE,
  type BloodGroup,
  type CommitteeMemberRecord,
} from "@/data/msf-data";
import {
  deleteCommitteeMember,
  getCmsSnapshot,
  invalidateCmsCache,
  resetCommitteeMembers,
  setCommitteeMemberDisplayOrder,
  saveCmsImageUpload,
  upsertCommitteeMember,
  writeAuditLog,
} from "@/lib/cms-db";
import {
  ensurePanchayathUnderConstituency,
  ensureUnitWardUnderLocalBody,
} from "@/lib/org-portal-db";

export async function GET() {
  const { committeeMembers } = await getCmsSnapshot();
  return NextResponse.json({ members: committeeMembers });
}

interface MemberPayload {
  id?: string;
  name?: string;
  role?: string;
  level?: "district" | "constituency";
  constituency?: string;
  panchayath?: string;
  unitName?: string;
  higherPosition?: string;
  subCommitteeName?: string;
  displayOrder?: number;
  phone?: string;
  bloodGroup?: BloodGroup;
  email?: string;
  instagram?: string;
  facebook?: string;
  stampColor?: string;
  photoSrc?: string;
  photoDataUrl?: string;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as MemberPayload;
    const name = String(body.name || "").trim();
    const role = String(body.role || "Committee Member").trim();
    const constituency = String(body.constituency || "Malappuram").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Member name is required" },
        { status: 400 },
      );
    }

    const { committeeMembers } = await getCmsSnapshot();
    const id = `custom-${Date.now()}`;
    const level = body.level === "district" ? "district" : "constituency";
    const matchedConst = CONSTITUENCY_COMMITTEES.find(
      (c) => c.name === constituency,
    );

    let photoSrc = body.photoSrc?.trim() || undefined;
    if (body.photoDataUrl) {
      photoSrc = await saveCmsImageUpload("committee", id, body.photoDataUrl);
    }

    const panchayath = String(body.panchayath || "").trim() || undefined;
    const unitName = String(body.unitName || "").trim() || undefined;
    const higherPosition = String(body.higherPosition || "").trim() || undefined;
    const subCommitteeName = String(body.subCommitteeName || "").trim() || undefined;

    const created: CommitteeMemberRecord = {
      id,
      name,
      role,
      level,
      constituency,
      panchayath,
      unitName,
      higherPosition,
      subCommitteeName,
      displayOrder: Number.isInteger(body.displayOrder) && Number(body.displayOrder) > 0
        ? Number(body.displayOrder)
        : undefined,
      zone: level === "district" ? "District" : matchedConst?.zone ?? "Central",
      phone: String(body.phone || "+91 98470 00000").trim(),
      bloodGroup: body.bloodGroup || "O+",
      email:
        String(body.email || "").trim() ||
        (level === "district"
          ? `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@msfmalappuram.org`
          : ""),
      instagram:
        level === "constituency"
          ? ""
          : String(body.instagram || "").trim() ||
            "https://www.instagram.com/msf_malappuram_dc_official/",
      facebook:
        level === "constituency"
          ? ""
          : String(body.facebook || "").trim() ||
            "https://facebook.com/msfmalappuram",
      photoSrc,
      stampColor:
        body.stampColor ||
        STAMP_PALETTE[committeeMembers.length % STAMP_PALETTE.length],
      qrCodeId: `MSF-MLP-${level === "district" ? "DC" : "AC"}-${String(
        committeeMembers.length + 1,
      ).padStart(3, "0")}`,
    };

    if (panchayath) {
      await ensurePanchayathUnderConstituency({
        constituencyName: constituency,
        panchayathName: panchayath,
      });
    }
    await upsertCommitteeMember(created);
    if (unitName && panchayath) {
      await ensureUnitWardUnderLocalBody({
        constituencyName: constituency,
        panchayathName: panchayath,
        unitName,
      });
    }
    invalidateCmsCache();
    await writeAuditLog(session.email, "CREATE", "committee", created.name);
    const updated = await getCmsSnapshot();
    revalidatePath("/committee");
    revalidatePath("/units");
    revalidatePath("/");
    return NextResponse.json(
      { member: created, members: updated.committeeMembers },
      { status: 201 },
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to save committee member",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as MemberPayload;
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json(
        { error: "Member id is required" },
        { status: 400 },
      );
    }

    const { committeeMembers } = await getCmsSnapshot();
    const existing = committeeMembers.find((m) => m.id === id);
    if (!existing) {
      return NextResponse.json({ error: "Member not found" }, { status: 404 });
    }

    let photoSrc =
      body.photoSrc !== undefined
        ? body.photoSrc.trim() || undefined
        : existing.photoSrc;
    if (body.photoDataUrl) {
      photoSrc = await saveCmsImageUpload("committee", id, body.photoDataUrl);
    }

    const constituency = body.constituency?.trim() || existing.constituency;
    const level = body.level || existing.level;
    const matchedConst = CONSTITUENCY_COMMITTEES.find(
      (c) => c.name === constituency,
    );

    const panchayath =
      body.panchayath !== undefined
        ? body.panchayath.trim() || undefined
        : existing.panchayath;
    const unitName =
      body.unitName !== undefined
        ? body.unitName.trim() || undefined
        : existing.unitName;
    const higherPosition =
      body.higherPosition !== undefined
        ? body.higherPosition.trim() || undefined
        : existing.higherPosition;
    const subCommitteeName =
      body.subCommitteeName !== undefined
        ? body.subCommitteeName.trim() || undefined
        : existing.subCommitteeName;

    const updatedRecord: CommitteeMemberRecord = {
      ...existing,
      name: body.name?.trim() || existing.name,
      role: body.role?.trim() || existing.role,
      level,
      constituency,
      panchayath,
      unitName,
      higherPosition,
      subCommitteeName,
      displayOrder: Number.isInteger(body.displayOrder)
        ? Number(body.displayOrder)
        : existing.displayOrder,
      zone: level === "district" ? "District" : matchedConst?.zone ?? existing.zone,
      phone: body.phone?.trim() || existing.phone,
      bloodGroup: body.bloodGroup || existing.bloodGroup,
      email: body.email !== undefined ? body.email.trim() : existing.email,
      instagram:
        level === "constituency"
          ? ""
          : body.instagram?.trim() || existing.instagram,
      facebook:
        level === "constituency"
          ? ""
          : body.facebook?.trim() || existing.facebook,
      stampColor: body.stampColor || existing.stampColor,
      photoSrc,
    };

    if (panchayath) {
      await ensurePanchayathUnderConstituency({
        constituencyName: constituency,
        panchayathName: panchayath,
      });
    }
    await upsertCommitteeMember(updatedRecord);
    if (unitName && panchayath) {
      await ensureUnitWardUnderLocalBody({
        constituencyName: constituency,
        panchayathName: panchayath,
        unitName,
      });
    }
    invalidateCmsCache();
    await writeAuditLog(session.email, "UPDATE", "committee", updatedRecord.name);
    const updated = await getCmsSnapshot();
    revalidatePath("/committee");
    revalidatePath("/units");
    revalidatePath("/");
    return NextResponse.json({
      member: updatedRecord,
      members: updated.committeeMembers,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unable to update member",
      },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      positions?: Array<{ id?: string; displayOrder?: number }>;
    };
    const positions = (body.positions ?? [])
      .filter(
        (position): position is { id: string; displayOrder: number } =>
          typeof position.id === "string" &&
          Number.isInteger(position.displayOrder) &&
          Number(position.displayOrder) > 0,
      )
      .map((position) => ({
        id: position.id,
        displayOrder: Number(position.displayOrder),
      }));
    if (positions.length === 0) {
      return NextResponse.json({ error: "Committee positions are required" }, { status: 400 });
    }

    await setCommitteeMemberDisplayOrder(positions);
    invalidateCmsCache();
    await writeAuditLog(session.email, "UPDATE", "committee_order", `${positions.length} display positions`);
    const updated = await getCmsSnapshot();
    revalidatePath("/committee");
    return NextResponse.json({ members: updated.committeeMembers });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unable to update committee positions" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("action") === "reset") {
      await resetCommitteeMembers();
      await writeAuditLog(session.email, "RESET", "committee", "Restored defaults");
      const snap = await getCmsSnapshot();
      revalidatePath("/committee");
      return NextResponse.json({ members: snap.committeeMembers });
    }

    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Member id is required" },
        { status: 400 },
      );
    }

    await deleteCommitteeMember(id);
    await writeAuditLog(session.email, "DELETE", "committee", id);
    const snap = await getCmsSnapshot();
    revalidatePath("/committee");
    return NextResponse.json({ members: snap.committeeMembers });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete member" },
      { status: 500 },
    );
  }
}
