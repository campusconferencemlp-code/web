import { MsfPortal } from "@/components/msf-portal";
import { getGalleryPageData, getHomePageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function HomePage() {
  const [initialCms, gallery] = await Promise.all([
    getHomePageData(),
    getGalleryPageData(),
  ]);
  return (
    <MsfPortal
      initialCms={{
        ...initialCms,
        galleryFolders: gallery.folders,
        galleryPhotos: gallery.photos,
      }}
    />
  );
}
