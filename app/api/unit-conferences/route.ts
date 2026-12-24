import { NextResponse } from "next/server";
import {
  CONSTITUENCY_COMMITTEES,
  type BloodGroup,
  type UnitCommitteeMemberInput,
  type UnitConferenceItem,
  type WingCategory,
} from "@/data/msf-data";
import {
  getUnitsPageData,
  invalidateCmsCache,
  saveCmsImageUpload,
  upsertUnitConference,
  writeAuditLog,
} from "@/lib/cms-db";

interface OfficerPayload {
  name: string;
  phone?: string;
  bloodGroup?: BloodGroup | "";
  photoDataUrl?: string;
}

interface ReportUnitConferencePayload {
  unitName: string;
  unitNameMl?: string;
  wardNo?: string;
  constituency: string;
  panchayath: string;
  wing?: WingCategory;
  delegates?: number;
  venuePhotoDataUrl?: string;
  audiencePhotoDataUrl?: string;
  president: OfficerPayload;
  generalSecretary: OfficerPayload;
  treasurer: OfficerPayload;
  vicePresidents?: OfficerPayload[];
  jointSecretaries?: OfficerPayload[];
}

async function uploadOptionalPhoto(
  prefix: string,
  dataUrl?: string,
): Promise<string | undefined> {
  if (!dataUrl || !dataUrl.startsWith("data:image/")) return undefined;
  return saveCmsImageUpload("units", prefix, dataUrl);
}

async function cleanSecondaryRoster(
  prefix: string,
  list?: OfficerPayload[],
  allowPhotos = false,
): Promise<UnitCommitteeMemberInput[]> {
  if (!Array.isArray(list)) return [];
  const filtered = list
    .map((m) => ({
      name: String(m?.name || "").trim(),
      phone: String(m?.phone || "").trim() || undefined,
      bloodGroup: (String(m?.bloodGroup || "").trim() || undefined) as
        | BloodGroup
        | undefined,
      photoDataUrl: allowPhotos ? m?.photoDataUrl : undefined,
    }))
    .filter((m) => m.name.length > 0);

  return Promise.all(
    filtered.map(async (m, idx) => {
      const photoSrc = await uploadOptionalPhoto(
        `${prefix}-${idx + 1}`,
        m.photoDataUrl,
      );
      return {
        name: m.name,
        phone: m.phone,
        bloodGroup: m.bloodGroup,
        photoSrc,
      };
    }),
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReportUnitConferencePayload;

    const unitName = String(body.unitName || "").trim();
    const unitNameMl = String(body.unitNameMl || "").trim() || undefined;
    const wardNo = String(body.wardNo || "").trim() || undefined;
    const constituency = String(body.constituency || "").trim();
    const panchayath = String(body.panchayath || "").trim();
    const presName = String(body.president?.name || "").trim();
    const presPhone = String(body.president?.phone || "").trim();
    const secName = String(body.generalSecretary?.name || "").trim();
    const secPhone = String(body.generalSecretary?.phone || "").trim();
    const treasName = String(body.treasurer?.name || "").trim();
    const treasPhone = String(body.treasurer?.phone || "").trim();

    if (!unitName || !constituency || !panchayath) {
      return NextResponse.json(
        {
          error:
            "Unit name, constituency, and panchayath/municipality are required.",
        },
        { status: 400 },
      );
    }

    if (
      !presName ||
      !presPhone ||
      !secName ||
      !secPhone ||
      !treasName ||
      !treasPhone
    ) {
      return NextResponse.json(
        {
          error:
            "President, General Secretary, and Treasurer names and phone numbers are required.",
        },
        { status: 400 },
      );
    }

    const id = `uc-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const affiliationCode = `MSF-MLP-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

    const validVpCount = (body.vicePresidents ?? []).filter(
      (v) => String(v?.name || "").trim().length > 0,
    ).length;
    const validJsCount = (body.jointSecretaries ?? []).filter(
      (j) => String(j?.name || "").trim().length > 0,
    ).length;
    const allowSecondaryPhotos = validVpCount === 4 && validJsCount === 4;

    const [
      venuePhotoUrl,
      audiencePhotoUrl,
      presPhotoUrl,
      secPhotoUrl,
      treasPhotoUrl,
      cleanedVps,
      cleanedJss,
    ] = await Promise.all([
      uploadOptionalPhoto(`${id}-venue`, body.venuePhotoDataUrl),
      uploadOptionalPhoto(`${id}-audience`, body.audiencePhotoDataUrl),
      uploadOptionalPhoto(`${id}-pres`, body.president.photoDataUrl),
      uploadOptionalPhoto(`${id}-sec`, body.generalSecretary.photoDataUrl),
      uploadOptionalPhoto(`${id}-treas`, body.treasurer.photoDataUrl),
      cleanSecondaryRoster(`${id}-vp`, body.vicePresidents, allowSecondaryPhotos),
      cleanSecondaryRoster(`${id}-js`, body.jointSecretaries, allowSecondaryPhotos),
    ]);

    const matchedConst = CONSTITUENCY_COMMITTEES.find(
      (c) => c.name.toLowerCase() === constituency.toLowerCase(),
    );
    const todayLabel = new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }).format(new Date());

    const conference: UnitConferenceItem = {
      id,
      unitName,
      unitNameMl,
      wardNo,
      constituency,
      panchayath,
      zone: matchedConst?.zone ?? "Central",
      wing: (body.wing as WingCategory) || "College",
      date: todayLabel,
      delegates: Math.max(10, Number(body.delegates ?? 100)),
      president: presName,
      secretary: secName,
      treasurer: treasName,
      photoSrc: venuePhotoUrl || audiencePhotoUrl || "/images/unit-conference.jpg",
      photoAlt: `${unitName} venue conference photograph`,
      inaugurationPhotoSrc: venuePhotoUrl,
      audiencePhotoSrc: audiencePhotoUrl,
      affiliationCode,
      reviewStatus: "pending",
      committee: {
        president: {
          name: presName,
          phone: presPhone,
          bloodGroup: (body.president.bloodGroup || undefined) as
            | BloodGroup
            | undefined,
          photoSrc: presPhotoUrl,
        },
        generalSecretary: {
          name: secName,
          phone: secPhone,
          bloodGroup: (body.generalSecretary.bloodGroup || undefined) as
            | BloodGroup
            | undefined,
          photoSrc: secPhotoUrl,
        },
        treasurer: {
          name: treasName,
          phone: treasPhone,
          bloodGroup: (body.treasurer.bloodGroup || undefined) as
            | BloodGroup
            | undefined,
          photoSrc: treasPhotoUrl,
        },
        vicePresidents: cleanedVps,
        jointSecretaries: cleanedJss,
      },
    };

    await upsertUnitConference(conference);
    invalidateCmsCache();
    await writeAuditLog(
      "unit-report",
      "SUBMIT_REVIEW",
      "unit_conferences",
      `${unitName} (${panchayath}, ${constituency}) · ${affiliationCode} [Pending Admin Review]`,
    );

    const updated = await getUnitsPageData();

    return NextResponse.json({
      conference,
      pendingReview: true,
      unitTemplates: updated.unitTemplates,
      constituencies: updated.constituencies,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not submit unit conference report.",
      },
      { status: 500 },
    );
  }
}
