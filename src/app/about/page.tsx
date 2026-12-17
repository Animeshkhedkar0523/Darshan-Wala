import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  Utensils,
  Bus,
  Award,
  Phone,
  MessageCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { SacredDivider, MandalaWatermark } from "@/components/ornaments/SacredOrnaments";
import { getHeroSlides } from "@/lib/queries";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Darshan Wala | Founded by Pravin in Pune",
  description:
    "Discover Darshan Wala's Pune roots, founder Pravin's vision, senior-care standards, pure-veg satvik meals, and verified pilgrimage hospitality.",
};

export default async function AboutPage() {
  const slides = await getHeroSlides("about");

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />

      {/* Founder Story */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-24">
        <MandalaWatermark className="absolute -right-24 top-10 h-80 w-80" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="card-sacred relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/yatras/tour-manager.webp"
                  alt="Pravin and the Darshan Wala pilgrimage care team assisting elders"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E4CB89]">
                    Founder &amp; Lead Yatra Director
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold">Pravin · Pune</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Our Story · Pune Roots
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
                Built So Your Parents Travel With Dignity &amp; Devotion
              </h2>
              <SacredDivider variant="lotus" className="my-6 justify-start" />
              <div className="space-y-4 text-sm leading-relaxed text-[#6B645C] sm:text-base">
                <p>
                  Darshan Wala began in Pune with a deeply personal observation by founder{" "}
                  <strong className="text-[#1E1B18]">Pravin</strong>: while commercial holiday
                  operators treated temple circuits like rushed sightseeing checklists, elderly
                  parents returning from pilgrimages often felt exhausted by late dinners, long
                  hotel stairs, and confusing darshan queues.
                </p>
                <p>
                  We set out to restore calm, reverence, and family-like care to Sanatan
                  pilgrimage. Whether it is a 2-day Ashtavinayak parikrama from Kothrud or a
                  12-day Char Dham expedition in the Garhwal Himalayas, every Darshan Wala journey
                  is built around elder comfort, clean pure-vegetarian Maharashtrian &amp; satvik
                  meals, and an attentive tour manager who treats every senior traveller as their
                  own parent.
                </p>
                <p>
                  Today, over 10,000 devotees across Maharashtra and NRI families worldwide trust
                  Darshan Wala with their most sacred journeys—guided by one simple vow:{" "}
                  <em className="font-semibold text-[#6E1423]">Har Yatra, Shraddha Se</em>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Guiding Dharma
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
              Mission &amp; Core Values
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: "Seva Before Speed",
                desc: "We never pack too many temples into one exhausting day. Early morning darshans are balanced with afternoon rest for elders.",
              },
              {
                icon: ShieldCheck,
                title: "Complete Transparency",
                desc: "Every rupee is accounted for upfront—clear hotel names, meal inclusions, GST invoices, and zero hidden local upsells.",
              },
              {
                icon: Sparkles,
                title: "Authentic Bhakti",
                desc: "Knowledgeable tour directors share sthalapurana stories, coordinate sankalp pujas, and keep the coach atmosphere serene.",
              },
            ].map((v) => (
              <div key={v.title} className="card-sacred p-7">
                <v.icon className="h-8 w-8 text-[#C9A24B]" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1E1B18]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
              Our Journey
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
              Milestones of Faith
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { year: "2018", title: "Pune Beginnings", desc: "Started Ashtavinayak & Pandharpur weekend departures for senior groups in Pune." },
              { year: "2021", title: "Pan-India Circuits", desc: "Expanded to Kashi, Char Dham, Tirupati, Rameswaram, and 12 Jyotirlinga trails." },
              { year: "2024", title: "NRI Family Desk", desc: "Launched daily WhatsApp photo updates & international booking desk for NRIs." },
              { year: "2026+", title: "10,000+ Pilgrims", desc: "34 curated plans plus custom Build My Yatra digital planning from Pune." },
            ].map((m) => (
              <div key={m.year} className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0]/70 p-6">
                <span className="font-serif text-3xl font-bold text-[#E8731A]">{m.year}</span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#6E1423]">{m.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B645C]">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Care Photo Grid + Food Promise */}
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Elder Comfort Standards
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
                How We Care for Senior Pilgrims
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-[#1E1B18]">
                {[
                  "Ground-floor or lift-equipped hotels verified personally by our team",
                  "Pre-booked battery carts, wheelchairs, doli/palki, and helicopter options",
                  "Gentle morning departures with unhurried darshan & evening rest",
                  "First-aid medical kit, oximeters on mountain yatras, and 24×7 helpline",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8731A]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-[#EDE6DB] bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#6E1423]">
                  <Utensils className="h-5 w-5 text-[#C9A24B]" />
                  <h3 className="font-serif text-2xl font-semibold">Our Satvik Food Promise</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">
                  100% pure-vegetarian kitchens serving warm, light Maharashtrian comfort food
                  (varan-bhaat, phulka, seasonal bhaji, upvas sabudana on Ekadashi) plus strict
                  no-onion, no-garlic Jain thalis prepared separately on request.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="card-sacred relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/yatras/senior-couple.webp"
                  alt="Smiling elderly pilgrims holding marigold garlands"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="card-sacred relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/yatras/satvik-thali.webp"
                  alt="Authentic pure-vegetarian Maharashtrian brass thali"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="card-sacred relative col-span-2 aspect-[16/9] overflow-hidden">
                <Image
                  src="/images/yatras/tour-manager.webp"
                  alt="Tour manager helping seniors up temple stairs"
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team, Fleet Standards & Registrations */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="card-sacred p-6">
              <Bus className="h-7 w-7 text-[#C9A24B]" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#6E1423]">
                Verified Transport &amp; Stays
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">
                Late-model AC Tempo Travellers, luxury push-back coaches, and Innova Crysta fleets
                driven by seasoned hill-and-highway chauffeurs, paired with clean 3★–4★ hotels.
              </p>
            </div>

            <div className="card-sacred p-6">
              <Award className="h-7 w-7 text-[#C9A24B]" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#6E1423]">
                Registrations &amp; Compliance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">
                Registered Pune pilgrimage agency with GST invoicing, Char Dham Devasthanam &amp;
                shrine board registration support, and verified Razorpay digital collections.
              </p>
            </div>

            <div className="card-sacred flex flex-col justify-between bg-[#FBF7F0] p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
                  Speak With Us
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#6E1423]">
                  Ready to Plan a Yatra?
                </h3>
                <p className="mt-2 text-sm text-[#6B645C]">
                  Call Pravin directly or customise your family itinerary online.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white"
                >
                  <Phone className="h-3.5 w-3.5" /> {SITE_INFO.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl("Namaste Pravinji, I read about Darshan Wala and want to plan a yatra.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#6E1423] px-4 text-xs font-semibold text-[#6E1423]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/yatras"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#6E1423] px-8 text-sm font-semibold text-white transition hover:bg-[#4F0D18]"
            >
              Browse All 34 Sacred Yatra Plans →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
