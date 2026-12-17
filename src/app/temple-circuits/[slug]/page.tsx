import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Compass, MapPin, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { PackageCard } from "@/components/yatras/PackageCard";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { getAllCircuits, getAllPackages } from "@/lib/queries";

export async function generateStaticParams() {
  const circuits = await getAllCircuits();
  return circuits.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const circuits = await getAllCircuits();
  const circuit = circuits.find((c) => c.slug === slug);
  if (!circuit) return { title: "Temple Circuit Not Found" };
  return {
    title: `${circuit.name} Pilgrimage Circuit | Darshan Wala`,
    description: circuit.significance,
  };
}

export default async function CircuitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [circuits, packages] = await Promise.all([getAllCircuits(), getAllPackages()]);
  const circuit = circuits.find((c) => c.slug === slug);
  if (!circuit) notFound();

  const linkedPackages = packages.filter((p) => p.circuitSlug === circuit.slug);
  const slides = [
    {
      id: `${circuit.slug}-1`,
      pageKey: "circuits",
      headline: circuit.name,
      accentWord: circuit.name.split(" ")[0] ?? "",
      subline: circuit.subtitle,
      ctaLabel: "Customise This Circuit",
      ctaHref: `/build-my-yatra?circuit=${circuit.slug}`,
      secondaryCtaLabel: "Browse All Yatras",
      secondaryCtaHref: "/yatras",
      imageUrl: circuit.coverImage,
      imageAlt: circuit.name,
    },
    {
      id: `${circuit.slug}-2`,
      pageKey: "circuits",
      headline: "Unhurried Senior-Friendly Darshan",
      accentWord: "Darshan",
      subline: circuit.howWeCover,
      ctaLabel: "Customise This Circuit",
      ctaHref: `/build-my-yatra?circuit=${circuit.slug}`,
      imageUrl: circuit.temples[0]?.image || circuit.coverImage,
      imageAlt: circuit.temples[0]?.name || circuit.name,
    },
    {
      id: `${circuit.slug}-3`,
      pageKey: "circuits",
      headline: "Pure-Veg Meals & Trusted Pune Escorts",
      accentWord: "Trusted",
      subline: "Travel with verified hotels, family comfort, and 24×7 support.",
      ctaLabel: "Customise This Circuit",
      ctaHref: `/build-my-yatra?circuit=${circuit.slug}`,
      imageUrl: "/images/yatras/senior-couple.webp",
      imageAlt: "Happy senior pilgrims",
    },
  ];

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Spiritual Significance
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
                About the {circuit.name} Circuit
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B645C]">
                {circuit.significance}
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 lg:col-span-4">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 text-[#C9A24B]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Best Time to Visit
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1E1B18]">{circuit.bestTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-5 w-5 text-[#C9A24B]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    How Darshan Wala Covers It
                  </p>
                  <p className="mt-0.5 text-sm text-[#6B645C]">{circuit.howWeCover}</p>
                </div>
              </div>
              <Link
                href={`/build-my-yatra?circuit=${circuit.slug}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-5 text-sm font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" />
                <span>Customise This Circuit</span>
              </Link>
            </div>
          </div>

          <SacredDivider variant="lotus" className="my-14" />

          {/* Temples List */}
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
              Sacred Temples in This Circuit
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {circuit.temples.map((t) => (
                <div key={t.slug} className="card-sacred overflow-hidden">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E8731A]">
                      {t.deity}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#1E1B18]">
                      {t.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#6B645C]">
                      <MapPin className="h-3.5 w-3.5 text-[#C9A24B]" />
                      {t.city}, {t.state}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B645C]">
                      {t.significance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Linked Yatras */}
      {linkedPackages.length > 0 && (
        <section className="bg-[#FBF7F0] py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <h2 className="font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
              Ready Yatra Plans Covering {circuit.name}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {linkedPackages.map((pkg) => (
                <PackageCard key={pkg.code} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
