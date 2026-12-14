import { CommitteeClient } from "@/components/committee-client";
import { getCommitteePageData } from "@/lib/cms-db";

export const revalidate = 60;

export default async function CommitteePage() {
  const members = await getCommitteePageData();
  return <CommitteeClient initialMembers={members} />;
}
