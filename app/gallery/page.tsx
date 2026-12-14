import { GalleryClient } from "@/components/gallery-client";
import { getGalleryPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function GalleryPage() {
  const photos = await getGalleryPageData();
  return <GalleryClient initialPhotos={photos} />;
}
