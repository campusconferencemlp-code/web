import { GalleryClient } from "@/components/gallery-client";
import { getPublicCmsSnapshot } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const cms = await getPublicCmsSnapshot();
  return <GalleryClient initialPhotos={cms.gallery} />;
}
