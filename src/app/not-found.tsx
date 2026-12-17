import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="bg-[#FBF7F0] py-20 lg:py-28">
        <div className="mx-auto max-w-[720px] px-4 text-center sm:px-6">
          <div className="relative mx-auto h-52 w-full max-w-md overflow-hidden rounded-2xl border border-[#EDE6DB] shadow-md">
            <Image
              src="/images/yatras/kedarnath.webp"
              alt="Sacred Kedarnath Temple"
              fill
              sizes="448px"
              className="object-cover"
            />
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            404 · Path Not Found
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#6E1423] sm:text-5xl">
            This Sacred Trail Has Moved
          </h1>
          <SacredDivider variant="lotus" className="my-5" />
          <p className="text-sm text-[#6B645C] sm:text-base">
            Let us guide you back to our 34 pilgrimage packages or build a custom yatra for your
            family.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white"
            >
              Return Home
            </Link>
            <Link
              href="/yatras"
              className="inline-flex min-h-[46px] items-center rounded-full border border-[#6E1423] px-6 text-sm font-semibold text-[#6E1423]"
            >
              Explore All Yatras
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
