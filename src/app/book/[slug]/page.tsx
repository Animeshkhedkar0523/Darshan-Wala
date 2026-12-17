import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { BookingCheckoutClient } from "@/components/booking/BookingCheckoutClient";
import { getPackageDetail } from "@/lib/queries";

export default async function BookPackagePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string; sharing?: string; travellers?: string; departure?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const pkg = await getPackageDetail(slug);
  if (!pkg) notFound();

  return (
    <SiteShell>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <BookingCheckoutClient
        pkg={pkg}
        initialTier={sp.tier || "Standard"}
        initialSharing={sp.sharing || "twin"}
        initialTravellers={Number(sp.travellers) || 2}
        departureId={sp.departure || "custom"}
      />
    </SiteShell>
  );
}
