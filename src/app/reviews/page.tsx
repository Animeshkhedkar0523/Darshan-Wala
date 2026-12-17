import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { ReviewsClient } from "@/components/reviews/ReviewsClient";
import { getHeroSlides, getPublicBlogPosts, getPublicReviews } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Pilgrim Stories & Reviews | Darshan Wala",
  description:
    "Read 4.8-star verified testimonials from Pune families, senior-citizen groups, and NRI devotees who travelled with Darshan Wala.",
};

export default async function ReviewsPage() {
  const [slides, reviews, posts] = await Promise.all([
    getHeroSlides("reviews"),
    getPublicReviews(),
    getPublicBlogPosts(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />
      <ReviewsClient reviews={reviews} posts={posts} />
    </SiteShell>
  );
}
