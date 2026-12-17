import React from "react";
import { CustomerPortalClient } from "@/components/portals/CustomerPortalClient";
import { getPortalUserContext } from "@/lib/auth-helpers";
import { getAllPackages } from "@/lib/queries";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ tab?: string[] }>;
}) {
  const { tab } = await params;
  const activeTab = tab?.[0] ?? "overview";

  const [user, packages] = await Promise.all([
    getPortalUserContext("customer"),
    getAllPackages(),
  ]);

  return (
    <CustomerPortalClient
      activeTab={activeTab}
      userId={user.id}
      userName={user.fullName}
      userEmail={user.email}
      userPhone={user.phone}
      packages={packages}
    />
  );
}
