import { MsfPortal } from "@/components/msf-portal";
import { getHomePageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function HomePage() {
  const initialCms = await getHomePageData();
  return <MsfPortal initialCms={initialCms} />;
}
