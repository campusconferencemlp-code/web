"use client";

import * as React from "react";
import { Download, FileImage, Search } from "lucide-react";
import type { InstagramPost } from "@/data/msf-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import { PhotoLightbox, type LightboxItem } from "@/components/photo-lightbox";
import { EditorialPageHero } from "@/components/editorial-page-hero";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function PostersClient({
  initialPosts,
  heroImageSrc,
}: {
  initialPosts: InstagramPost[];
  heroImageSrc?: string;
}) {
  const [posts, setPosts] = React.useState(initialPosts);
  const [query, setQuery] = React.useState("");
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    setPosts(initialPosts);
  }, [initialPosts]);

  const filteredPosts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.caption.toLowerCase().includes(q) ||
        p.timestamp.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q),
    );
  }, [posts, query]);

  const lightboxItems: LightboxItem[] = React.useMemo(
    () =>
      filteredPosts.map((p) => ({
        id: p.id,
        src: p.imageSrc,
        alt: p.imageAlt || p.caption || "msf Malappuram District Feed Poster",
        title: `${p.handle} · ${p.timestamp}`,
        caption: p.caption,
      })),
    [filteredPosts],
  );

  return (
    <div className="min-h-dvh bg-[#ffffff] text-[#111827]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      <EditorialPageHero
        title="District Feed Posters"
        subtitle="Official posters, bulletins, and campaign visuals published by the msf Malappuram District Committee."
        heroImageSrc={heroImageSrc || initialPosts[0]?.imageSrc}
        heroImageAlt="msf Malappuram District Feed Posters"
        anchorLabel="Browse Posters"
        anchorHref="#posters-grid"
      />

      <main
        id="posters-grid"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge className="bg-[#e8f4ee] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#056037] hover:bg-[#e8f4ee]">
              District Feed
            </Badge>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              All Posters ({filteredPosts.length})
            </h2>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posters, date, topic..."
              aria-label="Search posters"
              className="h-auto rounded-full border-slate-300 bg-white py-2.5 pr-4 pl-10 text-xs"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <Card className="items-center justify-center gap-2 rounded-3xl border-dashed border-slate-300 bg-slate-50/70 py-16 text-center shadow-none">
            <FileImage className="h-8 w-8 text-slate-400" />
            <p className="font-display text-base font-bold text-[#111827]">
              No posters match your search
            </p>
            <p className="text-xs text-slate-500">
              District Feed posters uploaded by the admin will appear here.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
            {filteredPosts.map((post, idx) => (
              <Card
                key={post.id}
                className="group overflow-hidden rounded-[24px] border border-slate-200/85 bg-white p-2.5 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(15,23,42,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056037]"
                >
                  <img
                    src={post.imageSrc}
                    alt={post.caption || "District Feed Poster"}
                    loading={idx < 8 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-xs">
                    {post.timestamp}
                  </span>
                </button>

                <div className="flex items-start justify-between gap-2 px-1.5 pt-2.5 pb-1">
                  <p className="line-clamp-2 text-xs leading-snug font-medium text-slate-700">
                    {post.caption}
                  </p>
                  <a
                    href={post.imageSrc}
                    download={`msf-poster-${post.id}.jpg`}
                    aria-label="Download poster"
                    title="Download Poster"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#056037] hover:bg-emerald-50 hover:text-[#056037]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />

      <PhotoLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />

      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}
