import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";
import { EnquiryProvider } from "@/components/layout/EnquiryModal";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://darshanwala.com"),
  title: {
    default: "Darshan Wala | Premium Hindu Pilgrimage Yatras from Pune",
    template: "%s | Darshan Wala",
  },
  description:
    "Har Yatra, Shraddha Se. Trusted Pune-based Hindu pilgrimage travel agency offering 34+ senior-friendly, pure-vegetarian guided yatras across India, Nepal, Kailash & Sri Lanka.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Darshan Wala",
    title: "Darshan Wala | Premium Hindu Pilgrimage Yatras from Pune",
    description:
      "Senior-friendly, pure-vegetarian Hindu pilgrimage tours from Pune across India, Nepal, Kailash & Sri Lanka.",
    images: [{ url: "/images/hero/slide-1-kedarnath.webp", width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable}`}
    >
      <body className="bg-white text-[#1E1B18] antialiased selection:bg-[#E8731A]/20 selection:text-[#6E1423]">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <EnquiryProvider>
            {children}
            <Toaster richColors position="top-right" />
          </EnquiryProvider>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
