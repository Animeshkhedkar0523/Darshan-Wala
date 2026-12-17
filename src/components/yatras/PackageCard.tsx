"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, CalendarDays, MapPin, ShieldCheck, Star } from "lucide-react";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import { isDemoMode } from "@/lib/demo/config";
import { readDemoState } from "@/lib/demo/store";
import type { YatraPackage } from "@/types/yatra";

export function PackageCard({
  pkg: initialPkg,
  layout = "grid",
}: {
  pkg: YatraPackage;
  layout?: "grid" | "list";
}) {
  const [pkg, setPkg] = useState(initialPkg);

  useEffect(() => {
    setPkg(initialPkg);
    if (!isDemoMode()) return;
    const sync = () => {
      const ov = readDemoState().packageOverrides?.[initialPkg.code];
      setPkg(ov ? { ...initialPkg, ...ov } : initialPkg);
    };
    sync();
    window.addEventListener("dw:demo-updated", sync);
    return () => window.removeEventListener("dw:demo-updated", sync);
  }, [initialPkg]);
  const waHref = buildWhatsAppUrl(
    `Namaste Pravinji, please share details & dates for "${pkg.title}" (${pkg.code}).`
  );

  if (layout === "list") {
    return (
      <article className="card-sacred group flex flex-col overflow-hidden sm:flex-row">
        <Link
          href={`/yatras/${pkg.slug}`}
          className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-72"
        >
          <Image
            src={pkg.coverImage}
            alt={pkg.title}
            fill
            sizes="(max-width: 640px) 100vw, 288px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#6E1423] shadow-xs">
            {pkg.code}
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-[#6E1423] px-3 py-1 text-xs font-semibold text-white">
            {pkg.durationLabel}
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {pkg.isBestSeller && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8731A]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#E8731A]">
                  <Star className="h-3 w-3 fill-current" /> Best Seller
                </span>
              )}
              {pkg.seniorFriendly && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF7F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#6E1423] border border-[#C9A24B]/40">
                  <ShieldCheck className="h-3 w-3 text-[#C9A24B]" /> Senior Friendly
                </span>
              )}
              <span className="text-xs font-medium text-[#6B645C]">{pkg.circuitName}</span>
            </div>

            <Link href={`/yatras/${pkg.slug}`}>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1E1B18] transition group-hover:text-[#6E1423]">
                {pkg.title}
              </h3>
            </Link>
            <p className="mt-1 flex items-start gap-1.5 text-xs text-[#6B645C]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A24B]" />
              <span>{pkg.routeLine}</span>
            </p>
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#6B645C]">
              {pkg.overview}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDE6DB] pt-4">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#6B645C]">
                from
              </span>
              <span className="font-serif text-2xl font-bold text-[#6E1423]">
                {formatINR(pkg.basePrice)}
              </span>
              <span className="ml-1 text-xs text-[#6B645C]">/ person</span>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#6E1423]/30 px-4 text-xs font-semibold text-[#6E1423] transition hover:bg-[#FBF7F0]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#1E6B43]" />
                <span>WhatsApp</span>
              </a>
              <Link
                href={`/yatras/${pkg.slug}`}
                className="inline-flex min-h-[42px] items-center rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white transition hover:bg-[#CF5F0C]"
              >
                View Yatra
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-sacred group flex h-full flex-col overflow-hidden">
      <Link href={`/yatras/${pkg.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
        <Image
          src={pkg.coverImage}
          alt={pkg.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#6E1423] shadow-xs">
            {pkg.code}
          </span>
          {pkg.isBestSeller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8731A] px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Star className="h-2.5 w-2.5 fill-current" /> Best Seller
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#6E1423]/95 px-3 py-1 text-xs font-semibold text-white">
            {pkg.durationLabel}
          </span>
          {pkg.seniorFriendly && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF7F0]/95 px-2.5 py-1 text-[11px] font-semibold text-[#6E1423]">
              <ShieldCheck className="h-3 w-3 text-[#C9A24B]" /> Senior Friendly
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link href={`/yatras/${pkg.slug}`}>
            <h3 className="font-serif text-xl font-semibold leading-snug text-[#1E1B18] transition group-hover:text-[#6E1423]">
              {pkg.title}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-2 flex items-start gap-1.5 text-xs leading-relaxed text-[#6B645C]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A24B]" />
            <span>{pkg.routeLine}</span>
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-[#C9A24B]" />
            {pkg.departureMonths.slice(0, 4).map((m) => (
              <span
                key={m}
                className="rounded-md border border-[#EDE6DB] bg-[#FBF7F0] px-2 py-0.5 text-[11px] font-medium text-[#6B645C]"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-[#EDE6DB] pt-4">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#6B645C]">from </span>
              <span className="font-serif text-2xl font-bold text-[#6E1423]">
                {formatINR(pkg.basePrice)}
              </span>
            </div>
            <span className="text-[11px] text-[#6B645C]">ex-{pkg.startCity.split("/")[0].trim()}</span>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <Link
              href={`/yatras/${pkg.slug}`}
              className="flex min-h-[42px] items-center justify-center rounded-full bg-[#E8731A] px-3 text-xs font-semibold text-white transition hover:bg-[#CF5F0C]"
            >
              View Yatra
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#6E1423]/30 px-3 text-xs font-semibold text-[#6E1423] transition hover:bg-[#FBF7F0]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#1E6B43]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
