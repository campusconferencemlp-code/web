import { NextResponse } from "next/server";
import { INSTAGRAM_POSTS, type InstagramPost } from "@/data/msf-data";

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
}

function formatIgDate(iso?: string): string {
  if (!iso) return "Recent";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recent";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json({
      source: "curated",
      posts: INSTAGRAM_POSTS,
    });
  }

  try {
    const endpoint =
      "https://graph.instagram.com/me/media" +
      "?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp" +
      `&limit=12&access_token=${encodeURIComponent(token)}`;

    const res = await fetch(endpoint, { next: { revalidate: 300 } });
    if (!res.ok) {
      return NextResponse.json({
        source: "curated",
        posts: INSTAGRAM_POSTS,
      });
    }

    const payload = (await res.json()) as { data?: GraphMediaItem[] };
    const mapped: InstagramPost[] = (payload.data ?? [])
      .filter((item) => item.media_url || item.thumbnail_url)
      .map((item) => ({
        id: item.id,
        handle: "@msf_malappuram_dc_official",
        timestamp: formatIgDate(item.timestamp),
        caption: item.caption || "msf Malappuram District Committee update",
        location: "Malappuram",
        likes: "",
        imageSrc:
          item.media_type === "VIDEO"
            ? item.thumbnail_url || item.media_url || "/images/hero-auditorium.jpg"
            : item.media_url || "/images/hero-auditorium.jpg",
        imageAlt: item.caption
          ? item.caption.slice(0, 110)
          : "msf Malappuram Instagram post",
        url:
          item.permalink ||
          "https://www.instagram.com/msf_malappuram_dc_official/",
      }));

    if (mapped.length === 0) {
      return NextResponse.json({
        source: "curated",
        posts: INSTAGRAM_POSTS,
      });
    }

    return NextResponse.json({
      source: "instagram-graph",
      posts: mapped,
    });
  } catch {
    return NextResponse.json({
      source: "curated",
      posts: INSTAGRAM_POSTS,
    });
  }
}
