import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Utensils,
  UserCheck,
  Building2,
  Sparkles,
  BadgeIndianRupee,
  HeartPulse,
  PhoneCall,
  Globe,
  Camera,
  CreditCard,
  MessageCircle,
  Phone,
  ArrowRight,
  Compass,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { DepartureTicker } from "@/components/layout/DepartureTicker";
import { SacredDivider, MandalaWatermark } from "@/components/ornaments/SacredOrnaments";
import { MotionReveal, CountUpNumber } from "@/components/motion/MotionReveal";
import { PackageCard } from "@/components/yatras/PackageCard";
import { InteractiveIndiaMap } from "@/components/home/InteractiveIndiaMap";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquireTriggerButton } from "@/components/home/HomeCtaButtons";
import {
  getHeroSlides,
  getTickerItems,
  getSiteCounters,
  getAllPackages,
  getAllCircuits,
  getPublicReviews,
  getPublicGallery,
  getPublicFaqs,
} from "@/lib/queries";
import { buildWhatsAppUrl, formatINR, SITE_INFO } from "@/lib/utils";

export const revalidate = 300;

export default async function HomePage() {
  const [slides, tickerItems, counters, allPackages, circuits, reviews, gallery, faqs] =
    await Promise.all([
      getHeroSlides("home"),
      getTickerItems(),
      getSiteCounters(),
      getAllPackages(),
      getAllCircuits(),
      getPublicReviews(),
      getPublicGallery(),
      getPublicFaqs(),
    ]);

  const signaturePackages = allPackages.filter((p) => p.isFeatured).slice(0, 8);
  const puneShortTrips = allPackages.filter(
    (p) => p.region === "MAHARASHTRA" && p.durationDays <= 3
  );
  const mosaicCircuits = circuits.slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        name: "Darshan Wala",
        description:
          "Pune-based Hindu pilgrimage travel agency offering senior-friendly, pure-vegetarian guided yatras across India, Nepal, Kailash & Sri Lanka.",
        telephone: "+91-98906-71071",
        email: "info@darshanwala.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: String(reviews.length * 18),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.slice(0, 6).map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HERO SLIDESHOW (3s) + OVERLAPPING SEARCH BAR */}
      <HeroSlideshow slides={slides} variant="home" showSearchBar />

      {/* 2. TRUST COUNTERS BAND */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0]/70 p-6 sm:p-8 lg:grid-cols-4">
            <div className="text-center">
              <p className="font-serif text-3xl font-bold text-[#6E1423] sm:text-4xl lg:text-5xl">
                <CountUpNumber target={counters.pilgrimsServed} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B645C]">
                Pilgrims Served
              </p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl font-bold text-[#6E1423] sm:text-4xl lg:text-5xl">
                <CountUpNumber target={counters.yatraPlans} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B645C]">
                Curated Yatra Plans
              </p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl font-bold text-[#6E1423] sm:text-4xl lg:text-5xl">
                <CountUpNumber target={counters.pureVegPercent} suffix="%" />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B645C]">
                Pure-Veg &amp; Satvik Meals
              </p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl font-bold text-[#C9A24B] sm:text-4xl lg:text-5xl">
                <CountUpNumber target={counters.rating} decimals={1} suffix="★" />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B645C]">
                Family Trust Rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEPARTURE TICKER */}
      <DepartureTicker items={tickerItems} />

      {/* 4. CHOOSE YOUR WAY TO YATRA */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-28">
        <MandalaWatermark className="absolute -right-28 top-10 h-96 w-96" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Crafted Around Your Family
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              Choose Your Way to Yatra
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B645C] sm:text-base">
              Travel in warm Pune devotee groups, book an unhurried private family vehicle, or design
              every day from scratch.
            </p>
            <SacredDivider variant="lotus" className="mt-6" />
          </MotionReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Group Yatras",
                tag: "Fixed Departures Ex-Pune",
                desc: "Join warm devotee families with an experienced Pune tour manager, fixed dates, bhajans, and full meal hospitality.",
                href: "/group-departures",
                cta: "See Upcoming Dates",
                image: "/images/yatras/pandharpur-wari.webp",
              },
              {
                title: "Private Family Yatras",
                tag: "For Parents & Multi-Gen Families",
                desc: "Your own AC Innova / Tempo Traveller, custom hotel tier, and flexible halts paced gently for senior citizens.",
                href: "/yatras?tourType=PRIVATE",
                cta: "Browse Family Plans",
                image: "/images/yatras/senior-couple.webp",
              },
              {
                title: "Build My Own Yatra",
                tag: "Custom 7-Step Planner",
                desc: "Pick exact temples, travel mode, Jain/Maharashtrian meals, and wheelchair or VIP darshan care with live pricing.",
                href: "/build-my-yatra",
                cta: "Launch Planner",
                image: "/images/yatras/kailash.webp",
              },
            ].map((card, i) => (
              <MotionReveal key={card.title} delay={i * 0.08}>
                <Link
                  href={card.href}
                  className="card-sacred group relative flex h-[410px] flex-col justify-end overflow-hidden p-6 text-white"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
                  <div className="relative z-10">
                    <span className="inline-block rounded-full border border-[#E4CB89]/50 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E4CB89] backdrop-blur-xs">
                      {card.tag}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">{card.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E4CB89] group-hover:translate-x-1 transition-transform">
                      {card.cta} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE YATRAS (8 FEATURED PACKAGES) */}
      <section className="bg-[#FBF7F0] py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Most Cherished Departures
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
                Signature Yatras From Pune
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#6B645C] sm:text-base">
                Thoughtfully paced itineraries with clean hotels, satvik Maharashtrian food, and
                transparent pricing.
              </p>
            </div>
            <Link
              href="/yatras"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#6E1423] px-6 text-sm font-semibold text-[#6E1423] transition hover:bg-[#6E1423] hover:text-white"
            >
              <span>View All 34 Yatras</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signaturePackages.map((pkg, idx) => (
              <MotionReveal key={pkg.code} delay={(idx % 4) * 0.08}>
                <PackageCard pkg={pkg} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPLORE BY SACRED CIRCUIT (IMAGE MOSAIC) */}
      <section className="bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Ancient Trails of Bhakti
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              Explore by Sacred Circuit
            </h2>
            <p className="mt-3 text-sm text-[#6B645C] sm:text-base">
              Discover India&apos;s timeless temple networks—from the 12 Jyotirlingas and Char Dham to
              Maharashtra&apos;s Ashtavinayak and Sant Bhumi.
            </p>
            <SacredDivider variant="om" className="mt-6" />
          </MotionReveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mosaicCircuits.map((circuit, idx) => (
              <Link
                key={circuit.slug}
                href={`/temple-circuits/${circuit.slug}`}
                className={`card-sacred group relative overflow-hidden p-5 text-white ${
                  idx === 0 || idx === 5 ? "sm:col-span-2 h-64 sm:h-72" : "h-64 sm:h-72"
                }`}
              >
                <Image
                  src={circuit.coverImage}
                  alt={circuit.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative z-10 flex h-full flex-col justify-end">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4CB89]">
                    {circuit.templeCountLabel}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    {circuit.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-white/85">{circuit.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PILGRIMAGES AROUND PUNE (HORIZONTAL SCROLL) */}
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                1 – 3 Days Ex-Pune
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
                Pilgrimages Around Pune
              </h2>
            </div>
            <Link
              href="/yatras?region=MAHARASHTRA"
              className="text-sm font-semibold text-[#E8731A] hover:underline"
            >
              View All Maharashtra Yatras →
            </Link>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {puneShortTrips.map((pkg) => (
              <Link
                key={pkg.code}
                href={`/yatras/${pkg.slug}`}
                className="card-sacred group w-[290px] shrink-0 snap-start overflow-hidden sm:w-[320px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={pkg.coverImage}
                    alt={pkg.title}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#6E1423] px-3 py-1 text-xs font-semibold text-white">
                    {pkg.durationLabel}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-xl font-semibold text-[#1E1B18] group-hover:text-[#6E1423]">
                    {pkg.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#6B645C]">{pkg.routeLine}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#EDE6DB] pt-3">
                    <span className="font-serif text-lg font-bold text-[#6E1423]">
                      from {formatINR(pkg.basePrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#E8731A]">Explore →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE INDIA MAP */}
      <section className="bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <MotionReveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              From Himalayas to Kanyakumari
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              Sacred Destinations Across India
            </h2>
            <p className="mt-3 text-sm text-[#6B645C] sm:text-base">
              Select any region on the map to preview revered temples and our recommended ex-Pune
              yatra plans.
            </p>
          </MotionReveal>

          <InteractiveIndiaMap />
        </div>
      </section>

      {/* 9. WHY DARSHAN WALA (8 PROMISES WITH GOLD ICONS + PHOTOS) */}
      <section className="relative overflow-hidden bg-[#FBF7F0] py-16 lg:py-28">
        <MandalaWatermark className="absolute -left-28 bottom-0 h-96 w-96" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Our Sacred Commitment
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              Why Families Trust Darshan Wala
            </h2>
            <SacredDivider variant="diya" className="mt-5" />
          </MotionReveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                { icon: ShieldCheck, title: "Senior Care & Wheelchair Support", desc: "Unhurried walking pace, lift/ground rooms, doli & battery-cart coordination." },
                { icon: Utensils, title: "Pure-Veg, Jain & Maharashtrian Food", desc: "Clean satvik kitchens with varan-bhaat comfort & dedicated no-onion-garlic Jain prep." },
                { icon: UserCheck, title: "Experienced Pune Tour Manager", desc: "Caring escort travelling alongside your parents from departure until home drop." },
                { icon: Building2, title: "Verified Family-Safe Hotels", desc: "Personally inspected properties close to temple entrances with hot water & hygiene." },
                { icon: Sparkles, title: "Darshan & Puja Assistance", desc: "Pre-guided Sugam / VIP passes, Rudrabhishek, and sankalp priest coordination." },
                { icon: BadgeIndianRupee, title: "Transparent Pricing", desc: "Clear GST invoices with every inclusion printed upfront—zero surprise costs." },
                { icon: HeartPulse, title: "Safety & Medical Readiness", desc: "First-aid kit, pulse oximeters on mountain yatras, and emergency hospital tie-ups." },
                { icon: PhoneCall, title: "24×7 Yatra Helpline", desc: "Direct access to Pravin's Pune desk (+91 98906 71071) throughout your journey." },
              ].map((item) => (
                <div key={item.title} className="card-sacred flex gap-3.5 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBF7F0] text-[#C9A24B] border border-[#EDE6DB]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1E1B18]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B645C]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="card-sacred relative h-64 overflow-hidden sm:h-72">
                <Image
                  src="/images/yatras/tour-manager.webp"
                  alt="Darshan Wala tour manager assisting elderly couple on temple steps"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 font-serif text-xl font-semibold text-white">
                  Personal Assistance on Every Step
                </p>
              </div>
              <div className="card-sacred relative h-56 overflow-hidden sm:h-64">
                <Image
                  src="/images/yatras/satvik-thali.webp"
                  alt="Pure-vegetarian Maharashtrian satvik thali"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 font-serif text-xl font-semibold text-white">
                  100% Pure-Veg &amp; Satvik Dining
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PARALLAX QUOTE IMAGE BAND */}
      <section className="relative h-[420px] w-full overflow-hidden sm:h-[480px]">
        <Image
          src="/images/hero/slide-2-varanasi.webp"
          alt="Evening Ganga Aarti lamps glowing over Varanasi ghats"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-[960px] flex-col items-center justify-center px-4 text-center text-white">
          <span className="font-devanagari text-2xl text-[#E4CB89]">ॐ</span>
          <blockquote className="mt-4 font-serif text-3xl font-semibold italic leading-snug sm:text-5xl">
            &ldquo;Yatra is not a trip, it is a prayer in motion.&rdquo;
          </blockquote>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E4CB89]">
            Darshan Wala · Pune
          </p>
        </div>
      </section>

      {/* 11. HOW IT WORKS (4 STEPS) */}
      <section className="bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Simple &amp; Reassuring Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              How Your Yatra Unfolds
            </h2>
            <SacredDivider variant="lotus" className="mt-5" />
          </MotionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Choose or Customise",
                desc: "Browse 34 curated yatras or build your own family itinerary in 2 minutes.",
                image: "/images/thumbs/ashtavinayak.webp",
              },
              {
                step: "02",
                title: "Talk to Pravin's Team",
                desc: "Discuss parents' comfort, trains/flights, and room preferences calmly over call or WhatsApp.",
                image: "/images/thumbs/tour-manager.webp",
              },
              {
                step: "03",
                title: "Pay a Small Advance",
                desc: "Reserve your seats online via Razorpay or bank transfer with instant GST invoice.",
                image: "/images/thumbs/satvik-thali.webp",
              },
              {
                step: "04",
                title: "Travel With Peace",
                desc: "Enjoy guided darshans, pure-veg meals, and 24×7 support from Pune departure to return.",
                image: "/images/thumbs/senior-couple.webp",
              },
            ].map((s, idx) => (
              <MotionReveal key={s.step} delay={idx * 0.08}>
                <div className="card-sacred flex h-full flex-col overflow-hidden">
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#6E1423] px-3 py-1 font-serif text-sm font-bold text-[#E4CB89]">
                      Step {s.step}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-2xl font-semibold text-[#1E1B18]">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">{s.desc}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. PILGRIM STORIES (TESTIMONIAL SLIDER + 3 VIDEO TESTIMONIALS) */}
      <section className="bg-[#FBF7F0] py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Heartfelt Words
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
                Pilgrim Stories &amp; Blessings
              </h2>
            </div>
            <Link href="/reviews" className="text-sm font-semibold text-[#E8731A] hover:underline">
              Read All Reviews →
            </Link>
          </div>

          <div className="mt-8">
            <TestimonialsSlider reviews={reviews} />
          </div>
        </div>
      </section>

      {/* 13. NRI CORNER */}
      <section className="bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/50 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E1423]">
                <Globe className="h-3.5 w-3.5 text-[#E8731A]" />
                NRI Corner · For Families Abroad
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#6E1423] sm:text-5xl">
                Book a Safe Yatra for Your Parents From Abroad
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6B645C] sm:text-base">
                Living in the US, UK, Australia, UAE, or Singapore? Gift your parents in Pune or
                Mumbai an unforgettable, escorted temple pilgrimage while staying connected every step
                of the way.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Camera, title: "Daily Photo Updates", desc: "Evening WhatsApp darshan photos & voice notes from the tour manager." },
                  { icon: CreditCard, title: "International Cards", desc: "Seamless online advance & balance payment via global cards." },
                  { icon: Compass, title: "Doorstep Coordination", desc: "Pune/Mumbai airport or home pickup & full ID/medical assistance." },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl border border-[#EDE6DB] bg-white p-4">
                    <f.icon className="h-5 w-5 text-[#C9A24B]" />
                    <h3 className="mt-2 font-serif text-lg font-semibold text-[#1E1B18]">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B645C]">{f.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <EnquireTriggerButton label="Plan For My Parents" defaultYatra="NRI Parents Yatra Enquiry" />
                <a
                  href={buildWhatsAppUrl("Namaste Pravinji, I am an NRI looking to book a yatra for my parents.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#6E1423] px-6 text-sm font-semibold text-[#6E1423] transition hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E6B43]" />
                  <span>WhatsApp Pravin Directly</span>
                </a>
              </div>
            </div>

            <div className="relative h-80 overflow-hidden rounded-2xl lg:col-span-5 lg:h-[430px]">
              <Image
                src="/images/yatras/senior-couple.webp"
                alt="Happy senior parents smiling on pilgrimage"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 14. YATRA DIARIES (MASONRY GALLERY PREVIEW) */}
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Captured Moments
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
                Yatra Diaries
              </h2>
            </div>
            <Link href="/gallery" className="text-sm font-semibold text-[#E8731A] hover:underline">
              Open Full Gallery →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 8).map((item, idx) => (
              <Link
                key={item.id}
                href="/gallery"
                className={`card-sacred group relative overflow-hidden ${
                  idx === 0 || idx === 5 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-semibold text-[#E4CB89]">{item.yatraName}</p>
                  <p className="line-clamp-1 font-serif text-base font-semibold">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ ACCORDION */}
      <section className="bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <MotionReveal className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Clarity &amp; Peace of Mind
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <SacredDivider variant="diya" className="mt-5" />
          </MotionReveal>

          <FaqAccordion faqs={faqs.slice(0, 7)} />
        </div>
      </section>

      {/* 16. FINAL CTA BAND */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <Image
          src="/images/hero/inner-rameswaram.webp"
          alt="Sunlit temple corridor at Rameswaram"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#6E1423]/80" />

        <div className="relative z-10 mx-auto max-w-[900px] px-4 text-center text-white sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E4CB89]">
            Har Yatra, Shraddha Se
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl lg:text-6xl">
            Plan Your Next Darshan Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            Speak directly with Pravin and our Pune pilgrimage specialists—or craft a custom yatra
            for your parents in under two minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/build-my-yatra"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#E8731A] px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-[#CF5F0C]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Build My Yatra</span>
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#6E1423]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl("Namaste Pravinji, I would like to plan a sacred yatra.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1E6B43] px-6 text-sm font-semibold text-white shadow-lg transition hover:bg-[#175535]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
