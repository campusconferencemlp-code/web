import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getFromR2, isR2Configured } from "@/lib/cloudflare-r2";

const ALLOWED_PREFIXES = new Set([
  "committee",
  "events",
  "feed",
  "gallery",
  "units",
  "hero",
]);

function inferContentType(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return "image/jpeg";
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

  if (isR2Configured()) {
    try {
      const obj = await getFromR2(objectKey);
      if (obj) {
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
