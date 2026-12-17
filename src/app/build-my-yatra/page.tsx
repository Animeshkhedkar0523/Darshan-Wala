import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { BuildMyYatraClient } from "@/components/build-yatra/BuildMyYatraClient";
import { getAllCircuits, getHeroSlides } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Build My Yatra | Custom Pilgrimage Planner | Darshan Wala",
  description:
    "Design your custom Hindu pilgrimage in 7 easy steps with live budget estimates, senior care options, and pure-veg Maharashtrian or Jain meals.",
};

export default async function BuildMyYatraPage() {
  const [slides, circuits] = await Promise.all([
    getHeroSlides("build"),
    getAllCircuits(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#6B645C]">Loading planner...</div>}>
        <BuildMyYatraClient circuits={circuits} />
      </Suspense>
    </SiteShell>
  );
}
