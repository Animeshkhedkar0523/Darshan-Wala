"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  UserCircle2,
  Compass,
  Sparkles,
} from "lucide-react";
import { TempleShikharLogo } from "@/components/ornaments/SacredOrnaments";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";
import { useEnquiry } from "@/components/layout/EnquiryModal";

const MEGA_REGIONS = [
  { label: "Maharashtra & Around Pune", href: "/yatras?region=MAHARASHTRA", count: "9 Yatras" },
  { label: "North India & Himalayas", href: "/yatras?region=NORTH", count: "10 Yatras" },
  { label: "South India Temples", href: "/yatras?region=SOUTH", count: "6 Yatras" },
  { label: "West & Central India", href: "/yatras?region=WEST", count: "3 Yatras" },
  { label: "East India Sacred Trails", href: "/yatras?region=EAST", count: "3 Yatras" },
  { label: "Nepal, Kailash & Sri Lanka", href: "/yatras?region=INTERNATIONAL", count: "3 Yatras" },
];

const MEGA_CIRCUITS = [
  {
    name: "12 Jyotirlinga",
    href: "/temple-circuits/12-jyotirlinga",
    image: "/images/thumbs/kedarnath.webp",
    sub: "Somnath to Kedarnath",
  },
  {
    name: "Char Dham Yatra",
    href: "/temple-circuits/char-dham",
    image: "/images/thumbs/badrinath.webp",
    sub: "Yamunotri · Gangotri · Kedarnath · Badrinath",
  },
  {
    name: "Ashtavinayak",
    href: "/temple-circuits/ashtavinayak",
    image: "/images/thumbs/ashtavinayak.webp",
    sub: "8 Ganesh Temples ex-Pune",
  },
  {
    name: "Kashi · Ayodhya",
    href: "/temple-circuits/kashi-ayodhya",
    image: "/images/thumbs/varanasi.webp",
    sub: "Ganga Aarti & Ram Mandir",
  },
];

export function Header() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const navLinkClass = (href: string) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      pathname === href
        ? "text-[#6E1423] font-semibold"
        : "text-[#1E1B18] hover:text-[#E8731A]"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/97 backdrop-blur-md transition-all duration-300 border-b ${
        scrolled
          ? "border-[#EDE6DB] py-2.5 shadow-[0_8px_30px_rgba(30,27,24,0.08)]"
          : "border-[#EDE6DB]/60 py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        {/* Wordmark Logo */}
        <Link
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5"
          aria-label="Darshan Wala Home"
        >
          <TempleShikharLogo className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9" />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-[#6E1423] sm:text-2xl">
              Darshan Wala
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.14em] text-[#C9A24B] sm:text-[10px] sm:tracking-[0.22em]">
              Har Yatra, Shraddha Se
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-3.5 xl:gap-6 lg:flex" aria-label="Main navigation">
          <Link href="/" className={navLinkClass("/")}>
            {t("home")}
          </Link>

          {/* Yatras Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href="/yatras"
              className={`inline-flex items-center gap-1 py-2 ${navLinkClass("/yatras")}`}
              aria-expanded={megaOpen}
            >
              <span>{t("yatras")}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#E8731A]" : ""
                }`}
              />
            </Link>

            {megaOpen && (
              <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-2">
                <div className="grid grid-cols-12 gap-6 rounded-2xl border border-[#EDE6DB] bg-white p-6 shadow-2xl">
                  <div className="col-span-5 border-r border-[#EDE6DB] pr-5">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A24B]">
                      Browse By Region
                    </p>
                    <ul className="space-y-1.5">
                      {MEGA_REGIONS.map((region) => (
                        <li key={region.href}>
                          <Link
                            href={region.href}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#1E1B18] transition hover:bg-[#FBF7F0] hover:text-[#6E1423]"
                          >
                            <span className="font-medium">{region.label}</span>
                            <span className="text-xs text-[#6B645C]">{region.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/yatras"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8731A] hover:underline"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      View All 34 Sacred Yatra Plans →
                    </Link>
                  </div>

                  <div className="col-span-7">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A24B]">
                      Sacred Circuits
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {MEGA_CIRCUITS.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="group flex items-center gap-3 rounded-xl border border-[#EDE6DB]/80 p-2 transition hover:border-[#C9A24B] hover:bg-[#FBF7F0]"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={c.image}
                              alt={c.name}
                              fill
                              sizes="56px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#1E1B18] group-hover:text-[#6E1423]">
                              {c.name}
                            </p>
                            <p className="line-clamp-1 text-xs text-[#6B645C]">{c.sub}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/temple-circuits" className={navLinkClass("/temple-circuits")}>
            <span className="hidden xl:inline">{t("circuits")}</span>
            <span className="xl:hidden">Circuits</span>
          </Link>
          <Link href="/group-departures" className={navLinkClass("/group-departures")}>
            <span className="hidden xl:inline">{t("departures")}</span>
            <span className="xl:hidden">Departures</span>
          </Link>
          <Link href="/gallery" className={navLinkClass("/gallery")}>
            {t("gallery")}
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            {t("about")}
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            {t("contact")}
          </Link>
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Link
            href="/build-my-yatra"
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E8731A] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#CF5F0C] xl:min-h-[42px] xl:px-5 xl:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{t("buildMyYatra")}</span>
          </Link>

          <Link
            href="/login"
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#6E1423] px-3.5 py-2 text-xs font-semibold text-[#6E1423] transition hover:bg-[#6E1423] hover:text-white xl:min-h-[42px] xl:px-4 xl:text-sm"
          >
            <UserCircle2 className="h-4 w-4 shrink-0" />
            <span>{t("login")}</span>
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden sm:gap-2">
          <Link
            href="/build-my-yatra"
            className="inline-flex min-h-[38px] items-center whitespace-nowrap rounded-full bg-[#E8731A] px-3 py-1.5 text-[11px] font-semibold text-white sm:min-h-[40px] sm:px-3.5 sm:text-sm"
          >
            Build Yatra
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE6DB] text-[#1E1B18] transition hover:border-[#C9A24B] sm:h-11 sm:w-11"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full-Screen White Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#EDE6DB] px-5 py-4">
            <div className="flex items-center gap-2.5">
              <TempleShikharLogo className="h-8 w-8" />
              <span className="font-serif text-xl font-bold text-[#6E1423]">Darshan Wala</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE6DB] text-[#1E1B18]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav className="flex flex-col gap-1.5">
              {[
                { label: t("home"), href: "/" },
                { label: "All 34 Yatras", href: "/yatras" },
                { label: t("circuits"), href: "/temple-circuits" },
                { label: t("departures"), href: "/group-departures" },
                { label: t("gallery"), href: "/gallery" },
                { label: "Pilgrim Stories & Reviews", href: "/reviews" },
                { label: t("about"), href: "/about" },
                { label: t("contact"), href: "/contact" },
                { label: "Portal Login (Customer / Staff / Admin)", href: "/login" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition ${
                    pathname === item.href
                      ? "bg-[#FBF7F0] font-semibold text-[#6E1423]"
                      : "text-[#1E1B18] hover:bg-[#FBF7F0]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[#C9A24B]">→</span>
                </Link>
              ))}
            </nav>

            <div className="mt-6 space-y-3 border-t border-[#EDE6DB] pt-6">
              <Link
                href="/build-my-yatra"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" />
                {t("buildMyYatra")}
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openEnquiry();
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#6E1423] px-6 text-sm font-semibold text-[#6E1423]"
              >
                Request Callback from Pravin&apos;s Team
              </button>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] text-sm font-semibold text-[#1E1B18]"
                >
                  <Phone className="h-4 w-4 text-[#6E1423]" />
                  Call Pravin
                </a>
                <a
                  href={buildWhatsAppUrl("Namaste Pravinji, I would like to enquire about a yatra.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] text-sm font-semibold text-[#1E1B18]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8731A]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
