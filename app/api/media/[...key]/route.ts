import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getFromR2, isR2Configured } from "@/lib/cloudflare-r2";

const ALLOWED_PREFIXES = new Set([
  "committee",
  "events",
  "feed",
  "circulars",
  "gallery",
  "units",
  "hero",
  "templates",
]);

function inferContentType(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".doc") return "application/msword";
  if (ext === ".docx") {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  if (ext === ".xls") return "application/vnd.ms-excel";
  if (ext === ".xlsx") {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  }
  if (ext === ".txt") return "text/plain";
  return "image/jpeg";
}

interface CachedMedia {
  body: Uint8Array;
  contentType: string;
  etag?: string;
}

const MEDIA_CACHE = new Map<string, CachedMedia>();
const MAX_MEDIA_CACHE_ENTRIES = 60;

function setMediaCache(key: string, entry: CachedMedia): void {
  if (MEDIA_CACHE.size >= MAX_MEDIA_CACHE_ENTRIES) {
    const oldestKey = MEDIA_CACHE.keys().next().value;
    if (oldestKey) MEDIA_CACHE.delete(oldestKey);
  }
  MEDIA_CACHE.set(key, entry);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> },
) {
  const { key: segments } = await context.params;
  if (
    !segments ||
    segments.length < 2 ||
    !ALLOWED_PREFIXES.has(segments[0]) ||
    segments.some((s) => !s || s === "." || s === ".." || s.includes("\\"))
  ) {
    return NextResponse.json({ error: "Invalid media key" }, { status: 400 });
  }

  const objectKey = segments.join("/");

  const cached = MEDIA_CACHE.get(objectKey);
  if (cached) {
    return new NextResponse(Buffer.from(cached.body), {
      status: 200,
      headers: {
        "Content-Type": cached.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        ...(cached.etag ? { ETag: cached.etag } : {}),
      },
    });
  }

  if (isR2Configured()) {
    try {
      const obj = await getFromR2(objectKey);
      if (obj) {
        setMediaCache(objectKey, obj);
        return new NextResponse(Buffer.from(obj.body), {
          status: 200,
          headers: {
            "Content-Type": obj.contentType,
            "Cache-Control": "public, max-age=31536000, immutable",
            ...(obj.etag ? { ETag: obj.etag } : {}),
          },
        });
      }
    } catch {
      return NextResponse.json(
        { error: "Unable to read media object from R2" },
        { status: 502 },
      );
    }
  }

  // Optional fallback to local disk uploads if present
  const localPath = path.join(
    process.cwd(),
    "public",
    "uploads",
    ...segments,
  );
  try {
    const fileBuf = await fs.readFile(localPath);
    return new NextResponse(fileBuf, {
      status: 200,
      headers: {
        "Content-Type": inferContentType(segments[segments.length - 1]),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }
}
