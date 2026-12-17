import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { getAllCircuits, getHeroSlides } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Temple Circuits & Sacred Destinations | Darshan Wala",
  description:
    "Explore 12 Jyotirlinga, Char Dham, Ashtavinayak, Sade Teen Shakti Peeth, Divya Desam, Pancha Bhoota Sthalam, Pandharpur & Datta circuits.",
};

export default async function TempleCircuitsPage() {
  const [slides, circuits] = await Promise.all([
    getHeroSlides("circuits"),
    getAllCircuits(),
  ]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Sanatan Dharma Pathways
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              11 Revered Temple Circuits
            </h2>
            <p className="mt-3 text-sm text-[#6B645C] sm:text-base">
              Select any sacred circuit to discover its spiritual significance, temples covered, best
              season to visit, and ready or customisable yatras from Pune.
            </p>
            <SacredDivider variant="om" className="mt-6" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {circuits.map((circuit) => (
              <Link
                key={circuit.slug}
                href={`/temple-circuits/${circuit.slug}`}
                className="card-sacred group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={circuit.coverImage}
                    alt={circuit.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#6E1423] px-3 py-1 text-xs font-semibold text-[#E4CB89]">
                    {circuit.templeCountLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1E1B18] group-hover:text-[#6E1423]">
                      {circuit.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#E8731A]">{circuit.subtitle}</p>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#6B645C]">
                      {circuit.significance}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EDE6DB] pt-4 text-xs font-semibold text-[#6E1423]">
                    <span>Best Time: {circuit.bestTime.split("(")[0].trim()}</span>
                    <span className="inline-flex items-center gap-1 text-[#E8731A]">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-8 sm:flex-row">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423] sm:text-3xl">
                Want to Combine Multiple Temple Circuits?
              </h3>
              <p className="mt-1 text-sm text-[#6B645C]">
                Select temples across states in our 7-step planner for a custom family itinerary.
              </p>
            </div>
            <Link
              href="/build-my-yatra"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#E8731A] px-7 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4" />
              <span>Build My Yatra</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
