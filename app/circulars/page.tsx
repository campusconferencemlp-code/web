import { CircularsClient } from "@/components/circulars-client";
import { getCircularsPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function CircularsPage() {
  const circulars = await getCircularsPageData();
  return <CircularsClient initialCirculars={circulars} />;
}
