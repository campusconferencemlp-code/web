import { EventsClient } from "@/components/events-client";
import { getEventsPageData, getGalleryPageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function EventsPage() {
  const [events, gallery] = await Promise.all([
    getEventsPageData(),
    getGalleryPageData(),
  ]);
  return (
    <EventsClient initialEvents={events} galleryFolders={gallery.folders} />
  );
}
