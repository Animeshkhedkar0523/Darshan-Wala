import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { DeparturesClient } from "@/components/departures/DeparturesClient";
import { getAllDepartures, getHeroSlides } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Upcoming Group Departures Ex-Pune | Darshan Wala",
  description:
    "View fixed group yatra departure dates from Pune and Mumbai with live seat availability and tour manager details.",
};

export const revalidate = 300;

export default async function GroupDeparturesPage() {
  const [slides, departures] = await Promise.all([
    getHeroSlides("departures"),
    getAllDepartures(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />
      <DeparturesClient departures={departures} />
    </SiteShell>
  );
}
