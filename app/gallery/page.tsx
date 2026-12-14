import { GalleryClient } from "@/components/gallery-client";
import { getGalleryPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function GalleryPage() {
  const { folders, photos } = await getGalleryPageData();
  return <GalleryClient initialFolders={folders} initialPhotos={photos} />;
}
