import React from "react";
import { StaffPortalClient } from "@/components/portals/StaffPortalClient";
import { getPortalUserContext } from "@/lib/auth-helpers";
import { getAllDepartures } from "@/lib/queries";

export default async function StaffPage({
  params,
}: {
  params: Promise<{ tab?: string[] }>;
}) {
  const { tab } = await params;
  const activeTab = tab?.[0] ?? "overview";

  const [user, departures] = await Promise.all([
    getPortalUserContext("staff"),
    getAllDepartures(),
  ]);

  return (
    <StaffPortalClient
      activeTab={activeTab}
      userName={user.fullName}
      userEmail={user.email}
      departures={departures}
    />
  );
}
