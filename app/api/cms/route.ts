import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteConstituency,
  deleteEvent,
  deleteFeedPost,
  deleteGalleryPhoto,
  getCmsSnapshot,
  saveCmsImageUpload,
  updateAboutSettings,
  upsertConstituency,
  upsertEvent,
  upsertFeedPost,
  upsertGalleryPhoto,
  upsertPanchayath,
  upsertUnitConference,
  writeAuditLog,
  type AboutSettings,
  type ConstituencyRecord,
  type PanchayathRecord,
} from "@/lib/cms-db";
import type {
  EventItem,
  GalleryPhoto,
  InstagramPost,
  UnitConferenceItem,
} from "@/data/msf-data";

export async function GET() {
  const session = await getAdminSession();
  const snapshot = await getCmsSnapshot();
  return NextResponse.json({
    ...snapshot,
    auditLogs: session ? snapshot.auditLogs : [],
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      type:
        | "about"
        | "event"
        | "feed"
        | "gallery"
        | "constituency"
        | "panchayath"
        | "unitConference";
      data: Record<string, unknown>;
      photoDataUrl?: string;
    };

    switch (body.type) {
      case "about": {
        const about = { ...(body.data as unknown as AboutSettings) };
        if (body.photoDataUrl) {
          about.heroImageSrc = await saveCmsImageUpload(
            "hero",
            "banner",
            body.photoDataUrl,
          );
        }
        await updateAboutSettings(about);
        await writeAuditLog(session.email, "UPDATE", "about", about.headline);
        break;
      }

      case "event": {
        const d = body.data as Partial<EventItem>;
        const id = d.id?.trim() || `ev-${Date.now()}`;
        let imageSrc = d.imageSrc || "/images/prog-seminar.jpg";
        if (body.photoDataUrl) {
          imageSrc = await saveCmsImageUpload("events", id, body.photoDataUrl);
        }
        const event: EventItem = {
          id,
          tag: String(d.tag || "District Event"),
          category:
            (d.category as EventItem["category"]) || "Convention",
          title: String(d.title || "Untitled Event").toUpperCase(),
          subtitle: String(d.subtitle || ""),
          date: String(d.date || "Dec 2026"),
          venue: String(d.venue || "Malappuram"),
          attendance: String(d.attendance || "250+ Students"),
          imageSrc,
          imageAlt: String(d.imageAlt || d.title || "MSF Event photo"),
          wing: String(d.wing || "College Unit"),
          report: {
            overview: String(d.report?.overview || d.subtitle || ""),
            outcomes: Array.isArray(d.report?.outcomes)
              ? d.report.outcomes.filter(Boolean)
              : ["Adopted district action charter"],
            coordinator: String(
              d.report?.coordinator || "Malappuram District Secretariat",
            ),
          },
          photos:
            Array.isArray(d.photos) && d.photos.length > 0
              ? d.photos
              : [
                  {
                    id: `${id}-cover`,
                    src: imageSrc,
                    alt: String(d.title || "Event photo"),
                    caption: String(d.venue || "Malappuram"),
                  },
                ],
        };
        await upsertEvent(event);
        await writeAuditLog(session.email, "UPSERT", "events", event.title);
        break;
      }

      case "feed": {
        const d = body.data as Partial<InstagramPost>;
        const id = d.id?.trim() || `ig-${Date.now()}`;
        let imageSrc = d.imageSrc || "/images/ig-poster-1.jpg";
        if (body.photoDataUrl) {
          imageSrc = await saveCmsImageUpload("feed", id, body.photoDataUrl);
        }
        const post: InstagramPost = {
          id,
          handle: "@msf_malappuram_dc_official",
          timestamp: String(d.timestamp || "14 December 2026"),
          caption: String(d.caption || "MSF Malappuram Campaign Poster"),
          location: String(d.location || "Malappuram"),
          likes: String(d.likes || "New"),
          imageSrc,
          imageAlt: String(d.imageAlt || d.caption || "District Feed Poster"),
          url: String(
            d.url || "https://www.instagram.com/msf_malappuram_dc_official/",
          ),
        };
        await upsertFeedPost(post);
        await writeAuditLog(session.email, "UPSERT", "district_feed", post.timestamp);
        break;
      }

      case "gallery": {
        const d = body.data as Partial<GalleryPhoto>;
        const id = d.id?.trim() || `gal-${Date.now()}`;
        let src = d.src || "/images/hero-auditorium.jpg";
        if (body.photoDataUrl) {
          src = await saveCmsImageUpload("gallery", id, body.photoDataUrl);
        }
        const photo: GalleryPhoto = {
          id,
          title: String(d.title || "MSF Archive Photo"),
          album: (d.album as GalleryPhoto["album"]) || "Conventions",
          location: String(d.location || "Malappuram"),
          date: String(d.date || "Dec 2026"),
          src,
          alt: String(d.alt || d.title || "MSF Gallery image"),
        };
        await upsertGalleryPhoto(photo);
        await writeAuditLog(session.email, "UPSERT", "gallery", photo.title);
        break;
      }

      case "constituency": {
        const d = body.data as Partial<ConstituencyRecord>;
        const name = String(d.name || "").trim();
        if (!name) {
          return NextResponse.json(
            { error: "Constituency name is required" },
            { status: 400 },
          );
        }
        const id =
          d.id?.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const rec: ConstituencyRecord = {
          id,
          name,
          zone: (d.zone as ConstituencyRecord["zone"]) || "Central",
          charteredUnits: Math.max(0, Number(d.charteredUnits ?? 0)),
          targetUnits: Math.max(1, Number(d.targetUnits ?? 15)),
        };
        await upsertConstituency(rec);
        await writeAuditLog(session.email, "UPSERT", "constituencies", rec.name);
        break;
      }

      case "panchayath": {
        const d = body.data as Partial<PanchayathRecord>;
        const name = String(d.name || "").trim();
        const constituencyId = String(d.constituencyId || "").trim();
        const constituencyName = String(d.constituencyName || "").trim();
        if (!name || !constituencyId) {
          return NextResponse.json(
            { error: "Panchayath name and constituency are required" },
            { status: 400 },
          );
        }
        const id =
          d.id?.trim() ||
          `${constituencyId}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        await upsertPanchayath({
          id,
          constituencyId,
          constituencyName,
          name,
          kind:
            d.kind === "Municipality" ? "Municipality" : "Grama Panchayath",
          formedUnits: Math.max(0, Number(d.formedUnits ?? 0)),
          targetUnits: Math.max(1, Number(d.targetUnits ?? 5)),
          activeCampuses: Math.max(0, Number(d.activeCampuses ?? 1)),
        });
        await writeAuditLog(
          session.email,
          "UPSERT",
          "panchayaths",
          `${name} (${constituencyName})`,
        );
        break;
      }

      case "unitConference": {
        const d = body.data as Partial<UnitConferenceItem>;
        const id = d.id?.trim() || `uc-${Date.now()}`;
        let photoSrc = d.photoSrc || "/images/unit-conference.jpg";
        if (body.photoDataUrl) {
          photoSrc = await saveCmsImageUpload("units", id, body.photoDataUrl);
        }
        const uc: UnitConferenceItem = {
          id,
          unitName: String(d.unitName || "New Unit Committee"),
          constituency: String(d.constituency || "Malappuram"),
          zone: (d.zone as UnitConferenceItem["zone"]) || "Central",
          wing: (d.wing as UnitConferenceItem["wing"]) || "College",
          date: String(d.date || "Dec 2026"),
          delegates: Math.max(10, Number(d.delegates ?? 100)),
          president: String(d.president || "Unit President"),
          secretary: String(d.secretary || "Unit Secretary"),
          photoSrc,
          photoAlt: String(d.photoAlt || `${d.unitName} unit conference`),
        };
        await upsertUnitConference(uc);
        await writeAuditLog(session.email, "UPSERT", "unit_conferences", uc.unitName);
        break;
      }

      default:
        return NextResponse.json(
          { error: "Unsupported CMS entity type" },
          { status: 400 },
        );
    }

    const snapshot = await getCmsSnapshot();
    revalidatePath("/");
    revalidatePath("/events");
    revalidatePath("/gallery");
    revalidatePath("/units");
    revalidatePath("/committee");
    return NextResponse.json(snapshot);
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to save CMS change.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  if (!type || !id) {
    return NextResponse.json(
      { error: "Both type and id parameters are required" },
      { status: 400 },
    );
  }

  if (type === "event") await deleteEvent(id);
  else if (type === "feed") await deleteFeedPost(id);
  else if (type === "gallery") await deleteGalleryPhoto(id);
  else if (type === "constituency") await deleteConstituency(id);
  else {
    return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
  }

  await writeAuditLog(session.email, "DELETE", type, id);
  const snapshot = await getCmsSnapshot();
  revalidatePath("/");
  revalidatePath("/events");
  revalidatePath("/gallery");
  revalidatePath("/units");
  revalidatePath("/committee");
  return NextResponse.json(snapshot);
}
