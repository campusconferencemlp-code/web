import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  decrementConstituencyUnitCount,
  deleteCircular,
  deleteCampaign,
  deleteConstituency,
  deleteEvent,
  deleteFeedPost,
  deleteFeedPosts,
  deleteGalleryFolder,
  deleteGalleryPhoto,
  deleteGalleryPhotos,
  deleteUnitConference,
  deleteUpcomingEvent,
  getCmsSnapshot,
  incrementConstituencyUnitCount,
  invalidateCmsCache,
  saveCmsDocumentUpload,
  saveCmsImageUpload,
  updateAboutSettings,
  updateUnitTemplates,
  upsertCircular,
  upsertCampaign,
  upsertConstituency,
  upsertEvent,
  upsertFeedPost,
  upsertGalleryFolder,
  upsertGalleryPhoto,
  upsertPanchayath,
  upsertUnitConference,
  upsertUpcomingEvent,
  writeAuditLog,
  type AboutSettings,
  type ConstituencyRecord,
  type PanchayathRecord,
} from "@/lib/cms-db";
import {
  isPublicConstituency,
  isUnitConferenceApproved,
  TEST_CONSTITUENCY_ID,
  type CampaignItem,
  type CampaignLevel,
  type CircularItem,
  EventItem,
  GalleryFolder,
  GalleryPhoto,
  InstagramPost,
  UnitConferenceItem,
  UnitTemplateSettings,
  UpcomingScheduleItem,
} from "@/data/msf-data";
import {
  generateBulkConstituencyAccounts,
  listAllOrgAccountsSummary,
  listAllUnitsWards,
  resetSingleOrgAccountPassword,
  clearConstituencyData,
  type GeneratedCredentialRow,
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

export async function GET() {
  const session = await getAdminSession();
  const snapshot = await getCmsSnapshot();
  return NextResponse.json({
    ...snapshot,
    constituencies: session
      ? snapshot.constituencies
      : snapshot.constituencies.filter((c) => isPublicConstituency(c.id)),
    panchayaths: session
      ? snapshot.panchayaths
      : snapshot.panchayaths.filter((p) => isPublicConstituency(p.constituencyId)),
    unitConferences: session
      ? snapshot.unitConferences
      : snapshot.unitConferences.filter(isUnitConferenceApproved),
    circulars: session ? snapshot.circulars : [],
    auditLogs: session ? snapshot.auditLogs : [],
    orgAccounts: session ? await listAllOrgAccountsSummary() : [],
    unitsWards: session ? await listAllUnitsWards() : [],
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
        | "unitTemplates"
        | "generateBulkConstituencyAccounts"
        | "resetConstituencyPassword"
        | "clearConstituencyData";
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
        const d = body.data as Partial<EventItem> & {
          completingUpcomingId?: string;
          extraPhotos?: Array<{
            id?: string;
            src?: string;
            alt?: string;
            caption?: string;
            dataUrl?: string;
          }>;
        };
        const id = d.id?.trim() || `ev-${Date.now()}`;
        let imageSrc = d.imageSrc || "/images/prog-seminar.jpg";
        if (body.photoDataUrl) {
          imageSrc = await saveCmsImageUpload("events", id, body.photoDataUrl);
        }
        const resolvedPhotos: EventItem["photos"] = [
          {
            id: `${id}-cover`,
            src: imageSrc,
            alt: String(d.title || "Event photo"),
            caption: String(d.venue || "Malappuram"),
          },
        ];
        if (Array.isArray(d.extraPhotos) && d.extraPhotos.length > 0) {
          for (let i = 0; i < d.extraPhotos.length; i++) {
            const p = d.extraPhotos[i];
            let pSrc = p.src?.trim() || "";
            if (p.dataUrl) {
              pSrc = await saveCmsImageUpload("events", `${id}-extra-${i}`, p.dataUrl);
            }
            if (pSrc && pSrc !== imageSrc) {
              resolvedPhotos.push({
                id: p.id?.trim() || `${id}-photo-${i + 1}`,
                src: pSrc,
                alt: String(p.alt || d.title || "Event photo"),
                caption: String(p.caption || d.venue || "Malappuram"),
              });
            }
          }
        } else if (Array.isArray(d.photos) && d.photos.length > 0) {
          for (const p of d.photos) {
            if (p.src && p.src !== imageSrc) {
              resolvedPhotos.push(p);
            }
          }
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
          imageAlt: String(d.imageAlt || d.title || "msf Event photo"),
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
          photos: resolvedPhotos,
        };
        await upsertEvent(event);
        if (d.completingUpcomingId?.trim()) {
          await deleteUpcomingEvent(d.completingUpcomingId.trim());
        }
        await writeAuditLog(session.email, "UPSERT", "events", event.title);
        break;
      }

      case "campaign": {
        const d = body.data as Partial<CampaignItem> & {
          bannerDataUrl?: string;
        };
        const title = String(d.title || "").trim();
        if (!title) {
          return NextResponse.json(
            { error: "Campaign title is required." },
            { status: 400 },
          );
        }
        const id = d.id?.trim() || `camp-${Date.now()}`;
        const rawLevel = String(d.level || "unit");
        const level: CampaignLevel =
          rawLevel === "constituency" || rawLevel === "panchayath"
            ? rawLevel
            : "unit";
        let bannerSrc = d.bannerSrc?.trim() || undefined;
        const uploadBanner = d.bannerDataUrl || body.photoDataUrl;
        if (uploadBanner) {
          bannerSrc = await saveCmsImageUpload("campaigns", id, uploadBanner);
        }
        const item: CampaignItem = {
          id,
          title,
          description: d.description ? String(d.description).trim() : undefined,
          bannerSrc,
          level,
          isOpen: d.isOpen !== false,
          targetDate: d.targetDate ? String(d.targetDate).trim() : undefined,
          trackingMode:
            d.trackingMode === "custom" ? "custom" : "unit_conference",
          unitStatuses: d.unitStatuses || {},
          createdAt: d.createdAt || new Date().toISOString(),
        };
        await upsertCampaign(item);
        await writeAuditLog(session.email, "UPSERT_CAMPAIGN", "campaigns", item.title);
        break;
      }

      case "upcomingEvent": {
        const d = body.data as Partial<UpcomingScheduleItem>;
        const title = String(d.title || "").trim();
        const date = String(d.date || "").trim();
        const venue = String(d.venue || "").trim();
        const locationLink = sanitizeLocationLink(d.locationLink);
        if (!title || !date || !venue) {
          return NextResponse.json(
            { error: "Event title, date, and venue are required." },
            { status: 400 },
          );
        }
        const id = d.id?.trim() || `upev-${Date.now()}`;
        const posterSrc = body.photoDataUrl
          ? await saveCmsImageUpload("events", id, body.photoDataUrl)
          : d.posterSrc;
        const item: UpcomingScheduleItem = {
          id,
          kind: "event",
          title,
          date,
          time: d.time ? String(d.time).trim() : undefined,
          venue,
          locationLink,
          organizerLabel:
            String(d.organizerLabel || "").trim() ||
            "msf Malappuram District Committee",
          description: d.description ? String(d.description).trim() : undefined,
          posterSrc,
          createdByRole: "admin",
          createdAt: d.createdAt || new Date().toISOString(),
        };
        await upsertUpcomingEvent(item);
        await writeAuditLog(
          session.email,
          "SCHEDULE_EVENT",
          "upcoming_events",
          item.title,
        );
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
          caption: String(d.caption || "msf Malappuram Campaign Poster"),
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

      case "circular": {
        const d = body.data as Partial<CircularItem> & {
          documentDataUrl?: string;
        };
        const title = String(d.title || "").trim();
        if (!title) {
          return NextResponse.json(
            { error: "Circular title is required" },
            { status: 400 },
          );
        }
        const id = d.id?.trim() || `circ-${Date.now()}`;
        let fileUrl = String(d.fileUrl || "").trim();
        let fileName = String(d.fileName || "document.pdf").trim();
        let fileType = String(d.fileType || "PDF").trim();
        let fileSizeLabel = d.fileSizeLabel ? String(d.fileSizeLabel) : undefined;

        const uploadDataUrl = d.documentDataUrl || body.photoDataUrl;
        if (uploadDataUrl) {
          const uploaded = await saveCmsDocumentUpload(
            id,
            fileName,
            uploadDataUrl,
          );
          fileUrl = uploaded.url;
          fileName = uploaded.fileName;
          fileType = uploaded.fileType;
          fileSizeLabel = uploaded.fileSizeLabel;
        }

        if (!fileUrl) {
          return NextResponse.json(
            { error: "Please upload a document file for the circular." },
            { status: 400 },
          );
        }

        const audienceRaw = String(d.targetAudience || "both");
        const targetAudience: CircularItem["targetAudience"] =
          audienceRaw === "constituency" || audienceRaw === "localbody"
            ? audienceRaw
            : "both";
        const targetConstituencyId =
          d.targetConstituencyId && String(d.targetConstituencyId).trim() !== "all"
            ? String(d.targetConstituencyId).trim()
            : "all";

        const item: CircularItem = {
          id,
          title,
          refNumber: d.refNumber ? String(d.refNumber).trim() : undefined,
          category: d.category ? String(d.category).trim() : "General",
          targetAudience,
          targetConstituencyId,
          targetConstituencyName:
            targetConstituencyId === "all"
              ? "All Constituencies"
              : d.targetConstituencyName
                ? String(d.targetConstituencyName).trim()
                : undefined,
          issuedDate: String(d.issuedDate || "December 2026").trim(),
          description: d.description ? String(d.description).trim() : undefined,
          fileUrl,
          fileName,
          fileType,
          fileSizeLabel,
        };
        await upsertCircular(item);
        await writeAuditLog(session.email, "UPSERT", "circulars", item.title);
        break;
      }

      case "galleryFolder": {
        const d = body.data as Partial<GalleryFolder>;
        const name = String(d.name || "").trim();
        if (!name) {
          return NextResponse.json(
            { error: "Folder / Event name is required" },
            { status: 400 },
          );
        }
        const id =
          d.id?.trim() ||
          `${name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 36)}-${Date.now().toString().slice(-4)}`;
        const rawEventIds = Array.isArray(d.eventIds)
          ? d.eventIds
          : d.eventId
            ? [d.eventId]
            : [];
        const eventIds = Array.from(
          new Set(rawEventIds.map((v) => String(v || "").trim()).filter(Boolean)),
        );
        const folder: GalleryFolder = {
          id,
          name,
          eventId: eventIds[0] || undefined,
          eventIds: eventIds.length > 0 ? eventIds : undefined,
          description: String(d.description || "").trim(),
          location: String(d.location || "Malappuram").trim(),
          date: String(d.date || "Dec 2026").trim(),
          coverSrc: d.coverSrc?.trim() || undefined,
        };
        await upsertGalleryFolder(folder);
        await writeAuditLog(
          session.email,
          "UPSERT",
          "gallery_folder",
          folder.name,
        );
        break;
      }

      case "gallery": {
        const d = body.data as Partial<GalleryPhoto>;
        const id = d.id?.trim() || `gal-${Date.now()}`;
        const folderId = d.folderId?.trim() || undefined;
        let src = d.src || "/images/hero-auditorium.jpg";
        if (body.photoDataUrl) {
          const prefix = folderId ? `${folderId}_${id}` : id;
          src = await saveCmsImageUpload("gallery", prefix, body.photoDataUrl);
        }
        const photo: GalleryPhoto = {
          id,
          folderId,
          title: String(d.title || "msf Archive Photo"),
          album: String(d.album || "District Gallery"),
          location: String(d.location || "Malappuram"),
          date: String(d.date || "Dec 2026"),
          src,
          alt: String(d.alt || d.title || "msf Gallery image"),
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
          reviewStatus: "approved",
          reviewedAt: new Date().toISOString(),
          reviewedBy: session.email,
        };
        await upsertUnitConference(uc);
        await incrementConstituencyUnitCount(
          uc.constituency,
          uc.panchayath,
          uc.wardNo,
          uc.unitName,
        );
        await writeAuditLog(session.email, "UPSERT", "unit_conferences", uc.unitName);
        break;
      }

      case "reviewUnitConference": {
        const d = body.data as {
          id?: string;
          decision?: "approved" | "rejected";
          rejectionReason?: string;
        };
        const id = String(d.id || "").trim();
        const decision = d.decision;
        if (!id || (decision !== "approved" && decision !== "rejected")) {
          return NextResponse.json(
            { error: "Valid unit conference id and decision are required." },
            { status: 400 },
          );
        }
        const current = await getCmsSnapshot();
        const existing = current.unitConferences.find((u) => u.id === id);
        if (!existing) {
          return NextResponse.json(
            { error: "Unit conference record not found." },
            { status: 404 },
          );
        }
        const wasApproved = isUnitConferenceApproved(existing);
        const updatedUc: UnitConferenceItem = {
          ...existing,
          reviewStatus: decision,
          reviewedAt: new Date().toISOString(),
          reviewedBy: session.email,
          rejectionReason:
            decision === "rejected"
              ? String(d.rejectionReason || "").trim() || undefined
              : undefined,
        };
        await upsertUnitConference(updatedUc);

        if (!wasApproved && decision === "approved") {
          await incrementConstituencyUnitCount(
            updatedUc.constituency,
            updatedUc.panchayath,
            updatedUc.wardNo,
            updatedUc.unitName,
          );
        } else if (wasApproved && decision === "rejected") {
          await decrementConstituencyUnitCount(
            updatedUc.constituency,
            updatedUc.panchayath,
            updatedUc.wardNo,
            updatedUc.unitName,
          );
        } else {
          invalidateCmsCache();
        }

        await writeAuditLog(
          session.email,
          decision === "approved" ? "APPROVE_UNIT" : "REJECT_UNIT",
          "unit_conferences",
          `${updatedUc.unitName} (${updatedUc.constituency})`,
        );
        revalidatePath("/constituency");
        revalidatePath("/localbodies");
        break;
      }

      case "unitTemplates": {
        const d = body.data as UnitTemplateSettings & {
          posterTemplateDataUrl?: string;
          posterTemplate2DataUrl?: string;
          certificateTemplateDataUrl?: string;
          schedulePosterTemplateDataUrl?: string;
        };
        const templates: UnitTemplateSettings = {
          posterTemplateSrc: d.posterTemplateSrc?.trim() || undefined,
          posterTemplate2Src: d.posterTemplate2Src?.trim() || undefined,
          certificateTemplateSrc: d.certificateTemplateSrc?.trim() || undefined,
          schedulePosterTemplateSrc:
            d.schedulePosterTemplateSrc?.trim() || undefined,
          districtPresidentName:
            String(d.districtPresidentName || "District President").trim(),
          districtSecretaryName:
            String(
              d.districtSecretaryName || "District General Secretary",
            ).trim(),
          posterAccentColor:
            String(d.posterAccentColor || "#056037").trim(),
          certificateAccentColor:
            String(d.certificateAccentColor || "#056037").trim(),
          posterLayout: d.posterLayout || undefined,
          poster2Layout: d.poster2Layout || undefined,
          certificateLayout: d.certificateLayout || undefined,
          schedulePosterLayout: d.schedulePosterLayout || undefined,
        };
        if (d.posterTemplateDataUrl) {
          templates.posterTemplateSrc = await saveCmsImageUpload(
            "templates",
            "poster-tpl",
            d.posterTemplateDataUrl,
          );
        }
        if (d.posterTemplate2DataUrl) {
          templates.posterTemplate2Src = await saveCmsImageUpload(
            "templates",
            "poster2-tpl",
            d.posterTemplate2DataUrl,
          );
        }
        if (d.certificateTemplateDataUrl) {
          templates.certificateTemplateSrc = await saveCmsImageUpload(
            "templates",
            "cert-tpl",
            d.certificateTemplateDataUrl,
          );
        }
        if (d.schedulePosterTemplateDataUrl) {
          templates.schedulePosterTemplateSrc = await saveCmsImageUpload(
            "templates",
            "schedule-poster-tpl",
            d.schedulePosterTemplateDataUrl,
          );
        }
        await updateUnitTemplates(templates);
        await writeAuditLog(
          session.email,
          "UPDATE",
          "unit_templates",
          "Updated poster & affiliation certificate templates",
        );
        break;
      }

      case "feedBulkDelete":
      case "galleryBulkDelete": {
        const ids = Array.isArray(body.data?.ids)
          ? body.data.ids.map((id) => String(id)).filter(Boolean)
          : [];
        if (ids.length === 0) {
          return NextResponse.json(
            { error: "Select at least one item to delete" },
            { status: 400 },
          );
        }
        const isFeed = body.type === "feedBulkDelete";
        const deleted = isFeed
          ? await deleteFeedPosts(ids)
          : await deleteGalleryPhotos(ids);
        await writeAuditLog(
          session.email,
          "BULK_DELETE",
          isFeed ? "district_feed" : "gallery",
          `${deleted} items`,
        );
        break;
      }

      case "generateBulkConstituencyAccounts": {
        const generatedCredentials = await generateBulkConstituencyAccounts();
        await writeAuditLog(
          session.email,
          "GENERATE_CREDENTIALS",
          "org_accounts",
          `Bulk generated ${generatedCredentials.length} constituency login accounts`,
        );
        const [snapshot, orgAccounts] = await Promise.all([
          getCmsSnapshot(),
          listAllOrgAccountsSummary(),
        ]);
        return NextResponse.json({
          ...snapshot,
          orgAccounts,
          generatedCredentials,
        });
      }

      case "resetConstituencyPassword": {
        const d = body.data as {
          accountId?: string;
          constituencyId?: string;
          constituencyName?: string;
        };
        const cred: GeneratedCredentialRow = await resetSingleOrgAccountPassword(
          String(d.accountId || ""),
          d.constituencyId ? String(d.constituencyId) : undefined,
          d.constituencyName ? String(d.constituencyName) : undefined,
        );
        await writeAuditLog(
          session.email,
          "RESET_PASSWORD",
          "org_accounts",
          `Reset login password for ${cred.username} (${cred.panchayathName || cred.constituencyName})`,
        );
        const [snapshot, orgAccounts] = await Promise.all([
          getCmsSnapshot(),
          listAllOrgAccountsSummary(),
        ]);
        return NextResponse.json({
          ...snapshot,
          orgAccounts,
          generatedCredentials: [cred],
        });
      }

      case "clearConstituencyData": {
        const d = body.data as {
          constituencyId?: string;
          constituencyName?: string;
        };
        const constituencyId = String(d.constituencyId || "").trim();
        const constituencyName = String(d.constituencyName || "").trim();
        if (!constituencyId || !constituencyName) {
          return NextResponse.json(
            { error: "constituencyId and constituencyName are required" },
            { status: 400 },
          );
        }
        if (constituencyId !== TEST_CONSTITUENCY_ID) {
          return NextResponse.json(
            { error: "Clear Data is only enabled for the test constituency." },
            { status: 403 },
          );
        }
        await clearConstituencyData(constituencyId, constituencyName);
        await writeAuditLog(
          session.email,
          "CLEAR_CONSTITUENCY_DATA",
          "constituencies",
          `Cleared all data for ${constituencyName} (${constituencyId})`,
        );
        const [snapshot, orgAccounts, unitsWards] = await Promise.all([
          getCmsSnapshot(),
          listAllOrgAccountsSummary(),
          listAllUnitsWards(),
        ]);
        revalidatePath("/");
        revalidatePath("/units");
        revalidatePath("/committee");
        revalidatePath("/campaigns");
        revalidatePath("/constituency");
        revalidatePath("/localbodies");
        return NextResponse.json({
          ...snapshot,
          orgAccounts,
          unitsWards,
        });
      }

      default:
        return NextResponse.json(
          { error: "Unsupported CMS entity type" },
          { status: 400 },
        );
    }

    const [snapshot, orgAccounts, unitsWards] = await Promise.all([
      getCmsSnapshot(),
      listAllOrgAccountsSummary(),
      listAllUnitsWards(),
    ]);
    revalidatePath("/");
    revalidatePath("/events");
    revalidatePath("/campaigns");
    revalidatePath("/gallery");
    revalidatePath("/posters");
    revalidatePath("/units");
    revalidatePath("/committee");
    return NextResponse.json({ ...snapshot, orgAccounts, unitsWards });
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
  else if (type === "circular") await deleteCircular(id);
  else if (type === "galleryFolder") await deleteGalleryFolder(id);
  else if (type === "gallery") await deleteGalleryPhoto(id);
  else if (type === "constituency") await deleteConstituency(id);
  else if (type === "unitConference") await deleteUnitConference(id);
  else if (type === "upcomingEvent") await deleteUpcomingEvent(id);
  else if (type === "campaign") await deleteCampaign(id);
  else {
    return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
  }

  await writeAuditLog(session.email, "DELETE", type, id);
  const snapshot = await getCmsSnapshot();
  revalidatePath("/");
  revalidatePath("/events");
  revalidatePath("/campaigns");
  revalidatePath("/gallery");
  revalidatePath("/units");
  revalidatePath("/committee");
  return NextResponse.json(snapshot);
}
