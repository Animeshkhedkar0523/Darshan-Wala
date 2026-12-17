"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, ShieldCheck, CheckCircle2, CreditCard, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import { isDemoMode } from "@/lib/demo/config";
import { writeDemoState } from "@/lib/demo/store";
import type { YatraPackage } from "@/types/yatra";

export function BookingCheckoutClient({
  pkg,
  initialTier,
  initialSharing,
  initialTravellers,
  departureId,
}: {
  pkg: YatraPackage;
  initialTier: string;
  initialSharing: string;
  initialTravellers: number;
  departureId: string;
}) {
  const [tierName, setTierName] = useState(initialTier || "Standard");
  const [sharing, setSharing] = useState(initialSharing || "twin");
  const [count, setCount] = useState(Math.max(1, initialTravellers || 2));
  const [paymentMode, setPaymentMode] = useState<"advance" | "full">("advance");
  const [coupon, setCoupon] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const tier = pkg.tiers.find((t) => t.name === tierName) ?? pkg.tiers[0];
  const perPerson =
    sharing.toLowerCase() === "triple"
      ? tier.triplePrice
      : sharing.toLowerCase() === "quad"
        ? tier.quadPrice
        : tier.twinPrice;

  let discount = 0;
  if (coupon.trim().toUpperCase() === "SHRADDHA500") discount = 500;
  if (coupon.trim().toUpperCase() === "PARIVAR1500" && count >= 4) discount = 1500;

  const totalAmount = Math.max(0, perPerson * count - discount);
  const advanceAmount = pkg.advanceAmount * count;
  const payableNow = paymentMode === "full" ? totalAmount : advanceAmount;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageSlug: pkg.slug,
          departureId,
          tierName,
          sharingType: sharing,
          travellersCount: count,
          paymentMode,
          couponCode: coupon,
          customerName,
          customerPhone,
          customerEmail,
          travellers: Array.from({ length: count }).map((_, i) => ({
            fullName: i === 0 ? customerName : `Pilgrim ${i + 1}`,
            age: 60,
            gender: "Other",
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Could not create order");
        setSubmitting(false);
        return;
      }

      if (data.mode === "razorpay" && typeof window !== "undefined") {
        const RazorpayCtor = (window as unknown as { Razorpay?: new (opts: Record<string, unknown>) => { open: () => void } }).Razorpay;
        if (RazorpayCtor) {
          const rzp = new RazorpayCtor({
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            amount: data.amount,
            currency: data.currency,
            name: "Darshan Wala",
            description: `${pkg.title} (${data.bookingRef})`,
            order_id: data.orderId,
            handler: () => setConfirmedRef(data.bookingRef),
            prefill: { name: customerName, email: customerEmail, contact: customerPhone },
            theme: { color: "#6E1423" },
          });
          rzp.open();
          setSubmitting(false);
          return;
        }
      }

      // Demo / Test mode payment completion
      if (isDemoMode()) {
        writeDemoState(
          (prev) => ({
            ...prev,
            bookings: [
              {
                id: `b-${Date.now()}`,
                ref: data.bookingRef,
                customer: customerName,
                phone: customerPhone,
                packageSlug: pkg.slug,
                yatra: pkg.title,
                tier: tierName,
                travellers: count,
                total: totalAmount,
                paid: payableNow,
                status: paymentMode === "full" ? "CONFIRMED" : "ADVANCE_PAID",
                staff: "Pravin",
                date: new Date().toISOString().slice(0, 10),
                departureId,
              },
              ...prev.bookings,
            ],
            departureSeatDeltas:
              departureId && departureId !== "custom"
                ? {
                    ...prev.departureSeatDeltas,
                    [departureId]: (prev.departureSeatDeltas?.[departureId] || 0) + count,
                  }
                : prev.departureSeatDeltas,
          }),
          "New Demo Booking Confirmed",
          `${customerName} booked ${pkg.title} (${data.bookingRef})`
        );
      }

      toast.success(
        isDemoMode()
          ? `Demo payment captured (no money charged) for ${data.bookingRef}`
          : `Test Payment Captured for ${data.bookingRef}`
      );
      setConfirmedRef(data.bookingRef);
    } catch {
      toast.error("Payment error. Please try again or call +91 98906 71071.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div className="mx-auto max-w-[720px] px-4 py-14 sm:px-6">
        <div className="card-sacred p-8 text-center sm:p-10">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#1E6B43]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Booking Confirmed · {confirmedRef}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
            Shubh Yatra! Your Seats Are Reserved
          </h1>
          <p className="mt-3 text-sm text-[#6B645C]">
            We received {formatINR(payableNow)} toward <strong>{pkg.title}</strong>. Your GST
            invoice and itinerary PDF are ready below.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={`/api/invoices/${confirmedRef}?title=${encodeURIComponent(pkg.title)}&total=${totalAmount}&paid=${payableNow}&customer=${encodeURIComponent(customerName)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center rounded-full bg-[#6E1423] px-6 text-xs font-semibold text-white"
            >
              Download GST Invoice PDF
            </a>
            <a
              href={`/api/itinerary-pdf/${pkg.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center rounded-full border border-[#6E1423] px-6 text-xs font-semibold text-[#6E1423]"
            >
              Download Itinerary PDF
            </a>
            <a
              href={buildWhatsAppUrl(`Namaste Pravinji, I just completed booking ${confirmedRef} for ${pkg.title}!`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[#1E6B43] px-6 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" /> Share on WhatsApp
            </a>
            <Link
              href="/account/bookings"
              className="inline-flex min-h-[46px] items-center rounded-full border border-[#EDE6DB] px-6 text-xs font-semibold text-[#1E1B18]"
            >
              Go to My Bookings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C9A24B]/40 bg-[#FBF7F0] px-5 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6E1423]">
            Seat Hold Active
          </p>
          <p className="text-xs text-[#6B645C]">
            Your seats for {pkg.title} are held for 15 minutes during checkout.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#E8731A] border border-[#EDE6DB]">
          <Clock className="h-4 w-4" />
          <span>{mins}:{secs}</span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleCheckout} className="card-sacred space-y-5 p-6 sm:p-8 lg:col-span-7">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Pilgrim Checkout &amp; Advance Payment
          </h1>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Lead Pilgrim Name *
              </label>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Arvind Deshmukh"
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Mobile / WhatsApp *
              </label>
              <input
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98906 71071"
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Email (For Receipt)
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Comfort Tier
              </label>
              <select
                value={tierName}
                onChange={(e) => setTierName(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              >
                {pkg.tiers.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Travellers
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={count}
                onChange={(e) => setCount(Math.max(1, Number(e.target.value)))}
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Room Sharing
              </label>
              <select
                value={sharing}
                onChange={(e) => setSharing(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              >
                <option value="twin">Twin Sharing</option>
                <option value="triple">Triple Sharing</option>
                <option value="quad">Quad Sharing</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Coupon Code (Try SHRADDHA500)
              </label>
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Optional coupon code"
                className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm uppercase"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMode("advance")}
              className={`rounded-xl border p-4 text-left ${
                paymentMode === "advance" ? "border-[#E8731A] bg-[#FBF7F0]" : "border-[#EDE6DB]"
              }`}
            >
              <p className="text-xs font-semibold text-[#6B645C]">Pay Advance Now</p>
              <p className="font-serif text-2xl font-bold text-[#6E1423]">{formatINR(advanceAmount)}</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMode("full")}
              className={`rounded-xl border p-4 text-left ${
                paymentMode === "full" ? "border-[#E8731A] bg-[#FBF7F0]" : "border-[#EDE6DB]"
              }`}
            >
              <p className="text-xs font-semibold text-[#6B645C]">Pay Full Amount</p>
              <p className="font-serif text-2xl font-bold text-[#6E1423]">{formatINR(totalAmount)}</p>
            </button>
          </div>

          {isDemoMode() && (
            <div className="rounded-xl border border-[#C9A24B] bg-[#FBF7F0] px-4 py-3 text-xs font-semibold text-[#6E1423]">
              Demo payment – no money charged. Clicking Pay below simulates instant confirmation and
              generates a downloadable PDF invoice.
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
          >
            <CreditCard className="h-4 w-4" />
            <span>
              {submitting
                ? "Preparing Secure Checkout..."
                : isDemoMode()
                  ? `Confirm Demo Payment (${formatINR(payableNow)})`
                  : `Pay ${formatINR(payableNow)} via Razorpay`}
            </span>
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="card-sacred space-y-4 p-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A24B]">
              {pkg.code} · {pkg.durationLabel}
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#6E1423]">{pkg.title}</h2>
            <p className="text-xs text-[#6B645C]">{pkg.routeLine}</p>

            <div className="space-y-2 border-t border-[#EDE6DB] pt-4 text-sm">
              <div className="flex justify-between">
                <span>Package ({count} × {formatINR(perPerson)})</span>
                <span>{formatINR(perPerson * count)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#EDE6DB] pt-2 font-bold text-[#6E1423]">
                <span>Total Package Value</span>
                <span>{formatINR(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#E8731A]">
                <span>Payable Today</span>
                <span>{formatINR(payableNow)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#FBF7F0] p-3 text-xs text-[#6B645C]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1E6B43]" />
              <span>Razorpay verified test-mode checkout · GST invoice issued immediately.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
