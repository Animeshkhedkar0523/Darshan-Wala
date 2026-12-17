import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { getHeroSlides, getPublicGallery } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Yatra Photo Gallery | Darshan Wala",
  description:
    "Browse real pilgrimage moments captured across Kedarnath, Varanasi, Ashtavinayak, Rameswaram, Somnath, and Pandharpur.",
};

export default async function GalleryPage() {
  const [slides, items] = await Promise.all([
    getHeroSlides("gallery"),
    getPublicGallery(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />
      <GalleryClient items={items} />
    </SiteShell>
  );
}
