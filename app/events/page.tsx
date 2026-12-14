import { EventsClient } from "@/components/events-client";
import { getPublicCmsSnapshot } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const cms = await getPublicCmsSnapshot();
  return <EventsClient initialEvents={cms.events} />;
}
