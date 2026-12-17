"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  Check,
} from "lucide-react";
import { TempleShikharLogo } from "@/components/ornaments/SacredOrnaments";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#6E1423] pb-20 text-white md:pb-0">
      <div className="h-1 w-full bg-gradient-to-r from-[#6E1423] via-[#C9A24B] to-[#6E1423]" />

      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
                <TempleShikharLogo className="h-full w-full" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold tracking-tight text-white">
                  Darshan Wala
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E4CB89]">
                  {SITE_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
              Your trusted pilgrimage partner from Pune. Carefully paced, 100% pure-vegetarian,
              senior-friendly yatras across Maharashtra, India, Nepal, Kailash &amp; Sri Lanka—led
              with warmth, transparency, and devotion.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleNewsletter} className="mt-6">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-semibold uppercase tracking-wider text-[#E4CB89]"
              >
                Seasonal Yatra Alerts &amp; Shubh Muhurat Dates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="min-h-[44px] flex-1 rounded-full border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-white/60 focus:border-[#E4CB89] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] rounded-full bg-[#E8731A] px-5 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : "Join"}
                </button>
              </div>
              {subscribed && (
                <p className="mt-1.5 text-xs text-[#E4CB89]">
                  Thank you! You will receive upcoming group departure dates.
                </p>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[#E4CB89]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {[
                { label: "Home", href: "/" },
                { label: "All 34 Yatras", href: "/yatras" },
                { label: "Build My Yatra", href: "/build-my-yatra" },
                { label: "Group Departures", href: "/group-departures" },
                { label: "Gallery", href: "/gallery" },
                { label: "Pilgrim Stories", href: "/reviews" },
                { label: "About Pravin & Team", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-[#E4CB89]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Yatras & Circuits */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#E4CB89]">
              Signature Yatras &amp; Circuits
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {[
                { label: "Ashtavinayak Darshan ex-Pune", href: "/yatras/ashtavinayak-darshan-ex-pune" },
                { label: "Char Dham Yatra (12D/11N)", href: "/yatras/char-dham-yatra" },
                { label: "Kashi · Ayodhya · Prayagraj", href: "/yatras/kashi-ayodhya-prayagraj" },
                { label: "Complete 12 Jyotirlinga", href: "/yatras/complete-12-jyotirlinga-yatra" },
                { label: "Tirupati Balaji Darshan", href: "/yatras/tirupati-balaji-darshan" },
                { label: "Pandharpur Vitthal–Rukmini", href: "/yatras/pandharpur-vitthal-rukmini-darshan" },
                { label: "12 Jyotirlinga Circuit", href: "/temple-circuits/12-jyotirlinga" },
                { label: "Char Dham Circuit", href: "/temple-circuits/char-dham" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-[#E4CB89]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Block */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#E4CB89]">Pune Office &amp; Support</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E4CB89]" />
                <div>
                  <a href={SITE_INFO.phoneHref} className="font-semibold text-white hover:text-[#E4CB89]">
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-white/70">Speak directly with {SITE_INFO.owner}</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E4CB89]" />
                <a
                  href={buildWhatsAppUrl("Namaste Pravinji, I would like to plan a pilgrimage.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4CB89]"
                >
                  WhatsApp Support (24×7 During Yatra)
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E4CB89]" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#E4CB89]">
                  {SITE_INFO.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E4CB89]" />
                <span>{SITE_INFO.address}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E4CB89]" />
                <span className="text-xs leading-relaxed text-white/80">{SITE_INFO.officeHours}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] text-white/80">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E4CB89]" />
                Razorpay Verified
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1">
                UPI · Cards · NetBanking
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row">
          <p>© {new Date().getFullYear()} Darshan Wala, Pune. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="hover:text-[#E4CB89]">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-[#E4CB89]">
              Privacy Policy
            </Link>
            <Link href="/cancellation-policy" className="hover:text-[#E4CB89]">
              Cancellation &amp; Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
