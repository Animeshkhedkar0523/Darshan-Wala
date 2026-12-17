import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { getHeroSlides, getPublicFaqs } from "@/lib/queries";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Darshan Wala Pune | +91 98906 71071",
  description:
    "Reach Pravin and the Darshan Wala pilgrimage team in Pune via phone, WhatsApp, email, or enquiry form.",
};

export default async function ContactPage() {
  const [slides, faqs] = await Promise.all([getHeroSlides("contact"), getPublicFaqs()]);

  return (
    <SiteShell>
      <HeroSlideshow slides={slides} variant="inner" />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          {/* Contact Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={SITE_INFO.phoneHref}
              className="card-sacred flex flex-col justify-between p-6"
            >
              <Phone className="h-7 w-7 text-[#E8731A]" />
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Call Pravin Directly
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-[#6E1423]">
                  {SITE_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl("Namaste Pravinji, I would like to speak regarding a yatra.")}
              target="_blank"
              rel="noopener noreferrer"
              className="card-sacred flex flex-col justify-between p-6"
            >
              <MessageCircle className="h-7 w-7 text-[#1E6B43]" />
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  WhatsApp Desk
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-[#6E1423]">
                  Instant Yatra Support
                </p>
              </div>
            </a>

            <a href={`mailto:${SITE_INFO.email}`} className="card-sacred flex flex-col justify-between p-6">
              <Mail className="h-7 w-7 text-[#C9A24B]" />
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Email Enquiries
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-[#6E1423] break-all">
                  {SITE_INFO.email}
                </p>
              </div>
            </a>

            <div className="card-sacred flex flex-col justify-between p-6">
              <MapPin className="h-7 w-7 text-[#6E1423]" />
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Pune Office
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1E1B18]">{SITE_INFO.address}</p>
              </div>
            </div>
          </div>

          {/* Enquiry Form + Pune Map & Office Hours */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="card-sacred overflow-hidden">
                <iframe
                  title="Pune Office Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=73.80%2C18.48%2C73.92%2C18.56&layer=mapnik"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#6E1423]">
                    <Clock className="h-4 w-4 text-[#C9A24B]" />
                    <span>Office Hours</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#6B645C]">{SITE_INFO.officeHours}</p>
                </div>
              </div>

              <div className="card-sacred relative h-52 overflow-hidden">
                <Image
                  src="/images/yatras/senior-couple.webp"
                  alt="Senior pilgrims cared for by Darshan Wala"
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50 p-6 flex flex-col justify-end text-white">
                  <p className="font-serif text-2xl font-semibold">
                    24×7 Emergency Helpline During All Active Yatras
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <h2 className="mb-8 text-center font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
            Common Questions Before Booking
          </h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </SiteShell>
  );
}
