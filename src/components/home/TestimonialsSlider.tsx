"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import type { ReviewData } from "@/types/yatra";

export function TestimonialsSlider({ reviews }: { reviews: ReviewData[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4500, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const videoReviews = reviews.filter((r) => r.videoUrl).slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Slider Controls + Embla */}
      <div>
        <div className="mb-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous pilgrim story"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE6DB] bg-white text-[#6E1423] transition hover:border-[#C9A24B] hover:bg-[#FBF7F0]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next pilgrim story"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE6DB] bg-white text-[#6E1423] transition hover:border-[#C9A24B] hover:bg-[#FBF7F0]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-5 flex">
            {reviews.slice(0, 8).map((review) => (
              <div
                key={review.id}
                className="min-w-0 flex-[0_0_100%] pl-5 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="card-sacred flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-1 text-[#C9A24B]" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-[#6B645C]">
                        {review.dateLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#6E1423]">
                      &ldquo;{review.title}&rdquo;
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">
                      {review.comment}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#EDE6DB] pt-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#C9A24B]/50">
                      <Image
                        src={review.photoUrl}
                        alt={review.authorName}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1E1B18]">
                        {review.authorName}
                      </p>
                      <p className="truncate text-xs text-[#6B645C]">
                        {review.authorCity} · {review.yatraName}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Video Testimonials */}
      {videoReviews.length > 0 && (
        <div>
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
            Video Blessings From Pune &amp; NRI Families
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {videoReviews.map((vr) => (
              <div key={`vid-${vr.id}`} className="card-sacred group overflow-hidden">
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={vr.photoUrl}
                    alt={`${vr.authorName} video story`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 p-4 text-center text-white">
                    <PlayCircle className="h-12 w-12 text-[#E4CB89] drop-shadow-md transition-transform group-hover:scale-110" />
                    <span className="mt-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                      {vr.yatraName} Story
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-serif text-lg font-semibold text-[#1E1B18]">{vr.authorName}</p>
                  <p className="text-xs text-[#6B645C]">{vr.authorCity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
