import React from "react";
import { AdminPortalClient } from "@/components/portals/AdminPortalClient";
import { getPortalUserContext } from "@/lib/auth-helpers";
import { getAllDepartures, getAllPackages, getPublicFaqs, getPublicReviews } from "@/lib/queries";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ tab?: string[] }>;
}) {
  const { tab } = await params;
  const activeTab = tab?.[0] ?? "overview";

  const [user, packages, departures, reviews, faqs] = await Promise.all([
    getPortalUserContext("admin"),
    getAllPackages(),
    getAllDepartures(),
    getPublicReviews(),
    getPublicFaqs(),
  ]);

  return (
    <AdminPortalClient
      activeTab={activeTab}
      userName={user.fullName}
      userEmail={user.email}
      packages={packages}
      departures={departures}
      reviews={reviews}
      faqs={faqs}
    />
  );
}
