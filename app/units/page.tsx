import { UnitsClient } from "@/components/units-client";
import { getUnitsPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function UnitsPage() {
  const data = await getUnitsPageData();
  return (
    <UnitsClient
      initialConstituencies={data.constituencies}
      initialConferences={data.unitConferences}
      initialUpcomingEvents={data.upcomingEvents}
      initialTarget={data.unitCampaignTarget}
      initialTemplates={data.unitTemplates}
    />
  );
}
