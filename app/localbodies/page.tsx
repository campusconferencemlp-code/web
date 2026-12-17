import type { Metadata } from "next";
import { LocalBodyPortalClient } from "@/components/localbody-portal-client";

export const metadata: Metadata = {
  title: "Local Body Portal — msf Malappuram",
  description:
    "msf Malappuram Panchayath and Municipality committee setup, unit/ward management, and performance portal.",
};

export default function LocalBodiesPortalPage() {
  return <LocalBodyPortalClient />;
}
