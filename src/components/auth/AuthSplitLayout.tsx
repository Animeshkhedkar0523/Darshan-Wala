"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TempleShikharLogo } from "@/components/ornaments/SacredOrnaments";

const AUTH_SLIDES = [
  {
    src: "/images/hero/slide-1-kedarnath.webp",
    alt: "Kedarnath Temple at sunrise",
    quote: "The Yatra You Can Trust With Your Parents",
    place: "Kedarnath Dham · Uttarakhand",
  },
  {
    src: "/images/hero/slide-2-varanasi.webp",
    alt: "Evening Ganga Aarti in Varanasi",
    quote: "Har Yatra, Shraddha Se",
    place: "Dashashwamedh Ghat · Kashi",
  },
  {
    src: "/images/hero/slide-3-ashtavinayak.webp",
    alt: "Ashtavinayak stone Ganesh temple",
    quote: "Your Trusted Pilgrimage Partner From Pune",
    place: "Ashtavinayak · Maharashtra",
  },
];

export function AuthSplitLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((p) => (p + 1) % AUTH_SLIDES.length), 3000);
    return () => clearInterval(timer);
  }, []);

  const current = AUTH_SLIDES[idx];

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-12">
      {/* Left 3-Second Temple Slideshow */}
      <div className="relative hidden overflow-hidden bg-[#1E1B18] lg:col-span-6 lg:block">
        {AUTH_SLIDES.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25" />
          </div>
        ))}

        <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white">
          <Link href="/" className="inline-flex items-center gap-3 w-fit">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1">
              <TempleShikharLogo className="h-full w-full" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold">Darshan Wala</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#E4CB89]">Pune</p>
            </div>
          </Link>

          <div className="max-w-md rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E4CB89]">
              {current.place}
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold leading-snug">
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="mt-4 flex gap-2">
              {AUTH_SLIDES.map((s, i) => (
                <span
                  key={s.src}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i === idx ? "bg-[#E4CB89]" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right White Form Column */}
      <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:col-span-6 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-2.5 lg:hidden">
            <TempleShikharLogo className="h-8 w-8" />
            <span className="font-serif text-2xl font-bold text-[#6E1423]">Darshan Wala</span>
          </Link>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Har Yatra, Shraddha Se
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#6B645C]">{subtitle}</p>

          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
