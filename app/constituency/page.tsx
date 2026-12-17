import type { Metadata } from "next";
import { ConstituencyPortalClient } from "@/components/constituency-portal-client";

export const metadata: Metadata = {
  title: "Constituency Portal — msf Malappuram",
  description:
    "msf Malappuram Assembly Constituency committee onboarding, local body setup, reports, and credential portal.",
};

export default function ConstituencyPortalPage() {
  return <ConstituencyPortalClient />;
}
