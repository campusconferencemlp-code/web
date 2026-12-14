import { EventsClient } from "@/components/events-client";
import { getEventsPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function EventsPage() {
  const events = await getEventsPageData();
  return <EventsClient initialEvents={events} />;
}
