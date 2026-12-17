"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, PenLine, PlayCircle } from "lucide-react";
import type { ReviewData, BlogPostData } from "@/types/yatra";

export function ReviewsClient({
  reviews,
  posts,
}: {
  reviews: ReviewData[];
  posts: BlogPostData[];
}) {
  const [yatraFilter, setYatraFilter] = useState("ALL");
  const [activePost, setActivePost] = useState<BlogPostData | null>(null);

  const yatraNames = useMemo(
    () => ["ALL", ...Array.from(new Set(reviews.map((r) => r.yatraName)))],
    [reviews]
  );

  const filtered = useMemo(
    () =>
      reviews.filter((r) => (yatraFilter === "ALL" ? true : r.yatraName === yatraFilter)),
    [reviews, yatraFilter]
  );

  const videoReviews = reviews.filter((r) => r.videoUrl).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Rating Summary Card */}
      <div className="grid gap-8 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
            Verified Pilgrim Rating
          </p>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-serif text-6xl font-bold text-[#6E1423]">4.8</span>
            <div>
              <div className="flex gap-1 text-[#C9A24B]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs text-[#6B645C]">Based on 420+ family yatras</p>
            </div>
          </div>
          <Link
            href="/account"
            className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>Write a Review (Logged-in Pilgrims)</span>
          </Link>
        </div>

        <div className="space-y-2.5 lg:col-span-8">
          {[
            { stars: "5 Stars", pct: 88 },
            { stars: "4 Stars", pct: 10 },
            { stars: "3 Stars", pct: 2 },
            { stars: "2 Stars", pct: 0 },
            { stars: "1 Star", pct: 0 },
          ].map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-14 font-semibold text-[#1E1B18]">{row.stars}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#C9A24B]"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-10 text-right text-[#6B645C]">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Video Testimonials */}
      {videoReviews.length > 0 && (
        <div className="mt-12">
          <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Video Testimonials
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {videoReviews.map((vr) => (
              <div key={vr.id} className="card-sacred overflow-hidden">
                <div className="relative aspect-video">
                  <Image src={vr.photoUrl} alt={vr.authorName} fill sizes="33vw" className="object-cover" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white">
                    <PlayCircle className="h-12 w-12 text-[#E4CB89]" />
                    <span className="mt-1 text-xs font-semibold">{vr.yatraName}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-serif text-lg font-semibold">{vr.authorName}</p>
                  <p className="text-xs text-[#6B645C]">{vr.authorCity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Reviews Grid */}
      <div className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
            All Pilgrim Reviews
          </h2>
          <select
            value={yatraFilter}
            onChange={(e) => setYatraFilter(e.target.value)}
            aria-label="Filter reviews by yatra"
            className="min-h-[42px] rounded-full border border-[#EDE6DB] bg-[#FBF7F0] px-4 text-xs font-semibold"
          >
            {yatraNames.map((y) => (
              <option key={y} value={y}>
                {y === "ALL" ? "Filter by Yatra (All)" : y}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <article key={r.id} className="card-sacred flex flex-col justify-between p-6">
              <div>
                <div className="flex justify-between">
                  <div className="flex gap-1 text-[#C9A24B]">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#6B645C]">{r.dateLabel}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#6E1423]">
                  &ldquo;{r.title}&rdquo;
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">{r.comment}</p>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-[#EDE6DB] pt-4">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                  <Image src={r.photoUrl} alt={r.authorName} fill sizes="44px" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1E1B18]">{r.authorName}</p>
                  <p className="text-xs text-[#6B645C]">
                    {r.authorCity} · {r.yatraName}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Yatra Guide / Blog Teasers */}
      <div className="mt-16 border-t border-[#EDE6DB] pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
          Helpful Guidance
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-[#6E1423]">
          Yatra Guides &amp; Senior Packing Tips
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="card-sacred flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src={post.coverImage} alt={post.title} fill sizes="33vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E8731A]">
                    {post.category} · {post.readTime}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#1E1B18]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B645C]">{post.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-4 text-left text-xs font-semibold text-[#6E1423] hover:text-[#E8731A]"
                >
                  Read Full Guide →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E8731A]">
              {activePost.category} · {activePost.dateLabel}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423]">
              {activePost.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#1E1B18]">{activePost.content}</p>
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="mt-6 min-h-[42px] rounded-full bg-[#6E1423] px-6 text-xs font-semibold text-white"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
