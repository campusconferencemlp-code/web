import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getOrgSession } from "@/lib/auth";
import {
  deleteUpcomingEvent,
  getCmsSnapshot,
  saveCmsImageUpload,
  upsertUpcomingEvent,
  writeAuditLog,
} from "@/lib/cms-db";
import type { UpcomingScheduleItem } from "@/data/msf-data";
import {
  deleteConstituencyLocalBody,
  generateBulkLocalBodyAccounts,
  getConstituencyPortalSnapshot,
  getLocalBodyPortalSnapshot,
  getOrgAccountById,
  resetSingleOrgAccountPassword,
  saveConstituencyCommitteeAndSync,
  saveConstituencyLocalBodies,
  saveLocalBodyCommittee,
  saveLocalBodyUnits,
  type CommitteeSetupPayload,
} from "@/lib/org-portal-db";

function sanitizeLocationLink(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requestedRole = searchParams.get("role");
  const preferredRole =
    requestedRole === "constituency" || requestedRole === "localbody"
      ? requestedRole
      : undefined;
  const session = await getOrgSession(preferredRole);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (preferredRole && preferredRole !== session.role) {
    return NextResponse.json(
      {
        error: `Signed in as ${session.role} (${session.username}). Sign out first to switch portals.`,
      },
      { status: 403 },
    );
  }

  if (session.role === "constituency") {
    const snapshot = await getConstituencyPortalSnapshot(session.accountId);
    if (!snapshot) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }
    return NextResponse.json(snapshot);
  }

  const snapshot = await getLocalBodyPortalSnapshot(session.accountId);
  if (!snapshot) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }
  return NextResponse.json(snapshot);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      role?: "constituency" | "localbody";
      action:
        | "saveCommittee"
        | "saveLocalBodies"
        | "deleteLocalBody"
        | "generateBulkLocalBodyAccounts"
        | "resetLocalBodyPassword"
        | "saveUnitsWards"
        | "toggleWardFormed"
        | "scheduleUnit"
        | "deleteScheduledUnit";
      data: Record<string, unknown>;
    };

    const preferredRole =
      body.role === "constituency" || body.role === "localbody"
        ? body.role
        : undefined;
    const session = await getOrgSession(preferredRole);
    if (!session) {
      return NextResponse.json(
        {
          error:
            "Session expired or unauthorized. Please sign in again to save.",
        },
        { status: 401 },
      );
    }

    const account = await getOrgAccountById(session.accountId);
    if (!account) {
      return NextResponse.json({ error: "Account not found" }, { status: 401 });
    }

    switch (body.action) {
      case "saveCommittee": {
        const payload = body.data as unknown as CommitteeSetupPayload;
        if (
          !payload?.president?.name?.trim() ||
          !payload?.president?.phone?.trim() ||
          !payload?.generalSecretary?.name?.trim() ||
          !payload?.generalSecretary?.phone?.trim() ||
          !payload?.treasurer?.name?.trim() ||
          !payload?.treasurer?.phone?.trim()
        ) {
          return NextResponse.json(
            {
              error:
                "President, General Secretary, and Treasurer names and phone numbers are required.",
            },
            { status: 400 },
          );
        }

        if (account.role === "constituency") {
          await saveConstituencyCommitteeAndSync(account, payload);
          await writeAuditLog(
            account.username,
            "SAVE_COMMITTEE",
            "constituency_committee",
            account.constituencyName,
          );
          revalidatePath("/committee");
          revalidatePath("/units");
          revalidatePath("/");
        } else {
          await saveLocalBodyCommittee(account, payload);
          await writeAuditLog(
            account.username,
            "SAVE_COMMITTEE",
            "localbody_committee",
            account.panchayathName || account.constituencyName,
          );
          revalidatePath("/units");
          revalidatePath("/");
        }
        break;
      }

      case "saveLocalBodies": {
        const payloadData = body.data;
        if (account.role !== "constituency") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const rawBodies = Array.isArray(payloadData?.bodies)
          ? (payloadData.bodies as Array<{
              name: string;
              kind: "Municipality" | "Grama Panchayath";
              targetUnits?: number;
            }>)
          : [];
        const saved = await saveConstituencyLocalBodies(account, rawBodies);
        await writeAuditLog(
          account.username,
          "SAVE_LOCAL_BODIES",
          "panchayaths",
          `${saved.length} local bodies under ${account.constituencyName}`,
        );
        revalidatePath("/");
        revalidatePath("/units");
        break;
      }

      case "deleteLocalBody": {
        if (account.role !== "constituency") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const panchayathId = String(body.data?.panchayathId || "").trim();
        const { deletedName } = await deleteConstituencyLocalBody(
          account,
          panchayathId,
        );
        await writeAuditLog(
          account.username,
          "DELETE_LOCAL_BODY",
          "panchayaths",
          `${deletedName} under ${account.constituencyName}`,
        );
        revalidatePath("/");
        revalidatePath("/units");
        revalidatePath("/campaigns");
        break;
      }

      case "generateBulkLocalBodyAccounts": {
        if (account.role !== "constituency") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const generatedCredentials = await generateBulkLocalBodyAccounts(
          account.constituencyId,
        );
        await writeAuditLog(
          account.username,
          "GENERATE_CREDENTIALS",
          "localbody_accounts",
          `Bulk generated ${generatedCredentials.length} local body logins for ${account.constituencyName}`,
        );
        const snapshot = await getConstituencyPortalSnapshot(account.id);
        return NextResponse.json({ snapshot, generatedCredentials });
      }

      case "resetLocalBodyPassword": {
        if (account.role !== "constituency") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const targetId = String(body.data?.accountId || "");
        const target = await getOrgAccountById(targetId);
        if (
          !target ||
          target.role !== "localbody" ||
          target.constituencyId !== account.constituencyId
        ) {
          return NextResponse.json(
            { error: "Local body account not found in your constituency." },
            { status: 404 },
          );
        }
        const cred = await resetSingleOrgAccountPassword(target.id);
        await writeAuditLog(
          account.username,
          "RESET_PASSWORD",
          "localbody_accounts",
          `Reset login password for ${cred.username}`,
        );
        const snapshot = await getConstituencyPortalSnapshot(account.id);
        return NextResponse.json({ snapshot, generatedCredentials: [cred] });
      }

      case "saveUnitsWards": {
        if (account.role !== "localbody") {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const rawUnits = Array.isArray(body.data?.units)
          ? (body.data.units as Array<{
              id?: string;
              wardName: string;
              wardNumber: string;
            }>)
          : [];
        const replaceMissing = Boolean(body.data?.replaceMissing);
        const saved = await saveLocalBodyUnits(
          account,
          rawUnits,
          replaceMissing,
        );
        await writeAuditLog(
          account.username,
          "SAVE_WARDS",
          "units_wards",
          `${saved.length} units/wards under ${account.panchayathName || ""}`,
        );
        revalidatePath("/");
        revalidatePath("/units");
        break;
      }

      case "toggleWardFormed": {
        return NextResponse.json(
          {
            error:
              "Units can only be marked formed after District Admin reviews and accepts the Unit Registration.",
          },
          { status: 403 },
        );
      }

      case "scheduleUnit": {
        const title = String(body.data?.unitName || "").trim();
        const unitNameMl =
          String(body.data?.unitNameMl || "").trim() || undefined;
        const date = String(body.data?.date || "").trim();
        const venue = String(body.data?.venue || "").trim();
        const locationLink = sanitizeLocationLink(body.data?.locationLink);
        const wardNo = String(body.data?.wardNo || "").trim() || undefined;
        const time = String(body.data?.time || "").trim() || undefined;
        const description =
          String(body.data?.description || "").trim() || undefined;
        const panchayath =
          account.role === "localbody"
            ? account.panchayathName || ""
            : String(body.data?.panchayath || "").trim();

        if (!title || !date || !venue || !panchayath) {
          return NextResponse.json(
            {
              error:
                "Unit name, Panchayath/Municipality, date, and venue are required.",
            },
            { status: 400 },
          );
        }

        const itemId = `upunit-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
        const rawPosterDataUrl =
          typeof body.data?.posterDataUrl === "string" &&
          body.data.posterDataUrl.startsWith("data:image/")
            ? body.data.posterDataUrl
            : undefined;
        let posterSrc: string | undefined;
        if (rawPosterDataUrl) {
          posterSrc = await saveCmsImageUpload("events", itemId, rawPosterDataUrl);
        }

        const item: UpcomingScheduleItem = {
          id: itemId,
          kind: "unit",
          title,
          unitNameMl,
          date,
          time,
          venue,
          locationLink,
          posterSrc,
          constituency: account.constituencyName,
          panchayath,
          wardNo,
          organizerLabel:
            account.role === "localbody"
              ? `${account.panchayathName || panchayath} (${account.panchayathKind || "Local Body"})`
              : `${account.constituencyName} Constituency`,
          description,
          createdByRole: account.role,
          createdAt: new Date().toISOString(),
        };

        await upsertUpcomingEvent(item);
        await writeAuditLog(
          account.username,
          "SCHEDULE_UNIT",
          "upcoming_events",
          `${item.title} (${item.panchayath}, ${item.constituency})`,
        );
        revalidatePath("/");
        break;
      }

      case "deleteScheduledUnit": {
        const id = String(body.data?.id || "").trim();
        if (!id) {
          return NextResponse.json(
            { error: "Schedule ID is required." },
            { status: 400 },
          );
        }
        const { upcomingEvents } = await getCmsSnapshot();
        const target = upcomingEvents.find((u) => u.id === id);
        if (!target || target.kind !== "unit") {
          return NextResponse.json(
            { error: "Scheduled unit conference not found." },
            { status: 404 },
          );
        }
        if (
          (target.constituency || "").toLowerCase() !==
          account.constituencyName.toLowerCase()
        ) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        if (
          account.role === "localbody" &&
          (target.panchayath || "").toLowerCase() !==
            (account.panchayathName || "").toLowerCase()
        ) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        await deleteUpcomingEvent(id);
        await writeAuditLog(
          account.username,
          "DELETE_SCHEDULED_UNIT",
          "upcoming_events",
          target.title,
        );
        revalidatePath("/");
        break;
      }

      default:
        return NextResponse.json(
          { error: "Unsupported portal action." },
          { status: 400 },
        );
    }

    const snapshot =
      account.role === "constituency"
        ? await getConstituencyPortalSnapshot(account.id)
        : await getLocalBodyPortalSnapshot(account.id);
    return NextResponse.json({ snapshot });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to save portal update.",
      },
      { status: 500 },
    );
  }
}
