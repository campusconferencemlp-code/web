import { UnitsClient } from "@/components/units-client";
import { getPublicCmsSnapshot } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export default async function UnitsPage() {
  const cms = await getPublicCmsSnapshot();
  return (
    <UnitsClient
      initialConstituencies={cms.constituencies}
      initialConferences={cms.unitConferences}
      initialTarget={cms.about.unitCampaignTarget}
    />
  );
}
