import { CampaignsClient } from "@/components/campaigns-client";
import { getCampaignsPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function CampaignsPage() {
  const data = await getCampaignsPageData();
  return (
    <CampaignsClient
      initialCampaigns={data.campaigns}
      initialConstituencies={data.constituencies}
      initialPanchayaths={data.panchayaths}
      initialConferences={data.unitConferences}
      initialUpcomingEvents={data.upcomingEvents}
      initialUnitTarget={data.unitCampaignTarget}
    />
  );
}
