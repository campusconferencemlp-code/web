import type { Metadata } from "next";
import { PostersClient } from "@/components/posters-client";
import { getPostersPageData } from "@/lib/cms-db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "District Feed Posters — msf Malappuram",
  description:
    "Browse and download official posters and visual announcements from the msf Malappuram District Committee feed.",
};

export default async function PostersPage() {
  const { feedPosts, heroImageSrc } = await getPostersPageData();
  return <PostersClient initialPosts={feedPosts} heroImageSrc={heroImageSrc} />;
}
