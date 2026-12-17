import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { YatrasCatalogClient } from "@/components/yatras/YatrasCatalogClient";
import { getAllCircuits, getAllPackages, getHeroSlides } from "@/lib/queries";

export const metadata: Metadata = {
  title: "All 34 Sacred Yatra Plans | Darshan Wala Pune",
  description:
    "Browse 34 curated Hindu pilgrimage plans across Maharashtra, North, South, East & West India plus Nepal, Kailash & Sri Lanka.",
};

export const revalidate = 300;

export default async function AllYatrasPage() {
  const [slides, packages, circuits] = await Promise.all([
    getHeroSlides("yatras"),
    getAllPackages(),
    getAllCircuits(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#6B645C]">Loading 34 sacred yatras...</div>}>
        <YatrasCatalogClient
          packages={packages}
          circuits={circuits.map((c) => ({ slug: c.slug, name: c.name }))}
        />
      </Suspense>
    </SiteShell>
  );
}
