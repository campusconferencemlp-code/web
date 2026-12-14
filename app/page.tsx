import { MsfPortal } from "@/components/msf-portal";
import { getPublicCmsSnapshot } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialCms = await getPublicCmsSnapshot();
  return <MsfPortal initialCms={initialCms} />;
}
