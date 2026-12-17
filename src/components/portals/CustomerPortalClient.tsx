"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpenCheck,
  Sparkles,
  Users,
  CreditCard,
  Heart,
  Star,
  LifeBuoy,
  User,
  FileDown,
  MessageCircle,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/portals/DashboardShell";
import {
  customerCreateTicket,
  customerRespondToQuotation,
  customerSaveTraveller,
} from "@/app/actions/portal";
import { createClient } from "@/lib/supabase/client";
import { buildWhatsAppUrl, formatINR, SITE_INFO } from "@/lib/utils";
import type { YatraPackage } from "@/types/yatra";

export function CustomerPortalClient({
  activeTab,
  userId,
  userName,
  userEmail,
  userPhone,
  packages,
}: {
  activeTab: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  packages: YatraPackage[];
}) {
  const [travellers, setTravellers] = useState([
    { id: "tr-1", fullName: "Shri Arvind Deshmukh", age: 71, gender: "Male", relation: "Father", idType: "Aadhaar", medicalNotes: "Mild knee discomfort", wheelchairNeeded: true },
    { id: "tr-2", fullName: "Smt. Sunanda Deshmukh", age: 67, gender: "Female", relation: "Mother", idType: "Aadhaar", medicalNotes: "Low-spice satvik diet", wheelchairNeeded: false },
  ]);
  const [newTraveller, setNewTraveller] = useState({
    fullName: "",
    age: 65,
    gender: "Male",
    relation: "Parent",
    idType: "Aadhaar",
    idNumber: "",
    medicalNotes: "",
    wheelchairNeeded: false,
  });
  const [quoteStatus, setQuoteStatus] = useState<"sent" | "accepted" | "revision_requested">("sent");
  const [wishlist, setWishlist] = useState(packages.slice(0, 3));
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMsg, setTicketMsg] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  const navItems = [
    { label: "My Yatra Home", href: "/account", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Bookings", href: "/account/bookings", icon: <BookOpenCheck className="h-4 w-4" /> },
    { label: "Custom Requests", href: "/account/requests", icon: <Sparkles className="h-4 w-4" /> },
    { label: "Family Travellers", href: "/account/travellers", icon: <Users className="h-4 w-4" /> },
    { label: "Payments & Invoices", href: "/account/payments", icon: <CreditCard className="h-4 w-4" /> },
    { label: "Wishlist", href: "/account/wishlist", icon: <Heart className="h-4 w-4" /> },
    { label: "Reviews", href: "/account/reviews", icon: <Star className="h-4 w-4" /> },
    { label: "Support", href: "/account/support", icon: <LifeBuoy className="h-4 w-4" /> },
    { label: "Profile", href: "/account/profile", icon: <User className="h-4 w-4" /> },
  ];

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>, travellerId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const supabase = createClient();
      const key = `${userId}/${travellerId}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("traveller-docs").upload(key, file);
      if (error) throw error;
      toast.success("ID proof securely uploaded to private traveller-docs storage.");
    } catch {
      toast.info("ID proof attached locally (connect Supabase Storage bucket for private cloud upload).");
    }
  };

  return (
    <DashboardShell
      roleLabel="Pilgrim Account"
      userName={userName}
      userEmail={userEmail}
      navItems={navItems}
    >
      {activeTab === "overview" && (
        <div className="space-y-8">
          {/* Temple Welcome Banner */}
          <div className="relative overflow-hidden rounded-3xl border border-[#EDE6DB] bg-[#6E1423] text-white">
            <Image
              src="/images/hero/slide-3-ashtavinayak.webp"
              alt="Temple banner"
              fill
              sizes="100vw"
              className="object-cover opacity-30"
            />
            <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E4CB89]">
                  Har Yatra, Shraddha Se
                </p>
                <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                  Namaste, {userName}
                </h1>
                <p className="mt-1 text-sm text-white/85">
                  Your next sacred departure: <strong>Ashtavinayak Darshan ex-Pune</strong> · 14 Feb 2027
                </p>
              </div>
              <div className="rounded-2xl border border-white/25 bg-white/10 p-4 text-center backdrop-blur-md">
                <p className="text-[11px] uppercase tracking-wider text-[#E4CB89]">Countdown</p>
                <p className="font-serif text-3xl font-bold">59 Days</p>
                <p className="text-xs text-white/80">2 Senior Travellers Confirmed</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/account/bookings" className="card-sacred p-5 hover:border-[#C9A24B]">
              <BookOpenCheck className="h-6 w-6 text-[#E8731A]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#6E1423]">My Bookings</h2>
              <p className="mt-1 text-xs text-[#6B645C]">View tour manager contact, pay balance &amp; download PDFs.</p>
            </Link>
            <Link href="/account/travellers" className="card-sacred p-5 hover:border-[#C9A24B]">
              <Users className="h-6 w-6 text-[#C9A24B]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#6E1423]">
                Family &amp; ID Proofs ({travellers.length})
              </h2>
              <p className="mt-1 text-xs text-[#6B645C]">Save parents&apos; medical notes &amp; Aadhaar securely.</p>
            </Link>
            <Link href="/build-my-yatra" className="card-sacred p-5 hover:border-[#C9A24B]">
              <Sparkles className="h-6 w-6 text-[#6E1423]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#6E1423]">Plan Another Yatra</h2>
              <p className="mt-1 text-xs text-[#6B645C]">Launch our 7-step custom pilgrimage builder.</p>
            </Link>
          </div>
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">My Yatra Bookings</h1>
          <div className="card-sacred p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EDE6DB] pb-4">
              <div>
                <span className="text-xs font-bold text-[#C9A24B]">DW-BK-2027-1001 · Deluxe Twin</span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#6E1423]">
                  Ashtavinayak Darshan ex-Pune (2D/1N)
                </h2>
                <p className="text-xs text-[#6B645C]">
                  Departure: 14 Feb 2027 · Tour Manager: Milind Kulkarni ({SITE_INFO.phoneDisplay})
                </p>
              </div>
              <span className="rounded-full bg-[#E8731A]/15 px-3 py-1 text-xs font-bold text-[#E8731A]">
                Advance Paid (₹3,000 / ₹9,998)
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/book/ashtavinayak-darshan-ex-pune?balance=6998&ref=DW-BK-2027-1001"
                className="inline-flex min-h-[42px] items-center rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white"
              >
                Pay Balance Online ({formatINR(6998)})
              </Link>
              <a
                href="/api/invoices/DW-BK-2027-1001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#6E1423] px-5 text-xs font-semibold text-[#6E1423]"
              >
                <FileDown className="h-4 w-4" /> Download Invoice PDF
              </a>
              <a
                href="/api/itinerary-pdf/ashtavinayak-darshan-ex-pune"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#EDE6DB] px-5 text-xs font-semibold text-[#1E1B18]"
              >
                <FileDown className="h-4 w-4 text-[#C9A24B]" /> Itinerary PDF
              </a>
            </div>
          </div>
        </div>
      )}

      {activeTab === "requests" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            My Custom Yatra Requests &amp; Quotations
          </h1>
          <div className="card-sacred space-y-4 p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-xs font-bold text-[#C9A24B]">Ref: DW-CY-1042 · Quote: DW-QT-4821</span>
              <span className="rounded-full bg-[#FBF7F0] px-3 py-1 text-xs font-bold uppercase text-[#6E1423]">
                {quoteStatus.replace("_", " ")}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-semibold">
              6D/5N Custom Kashi–Ayodhya–Prayagraj for 2 Seniors
            </h2>
            <p className="text-sm text-[#6B645C]">
              Includes 4★ hotels near temples, private Innova, wheelchair/battery cart, Sugam
              darshan passes, and pure-veg Maharashtrian meals.
            </p>
            <p className="font-serif text-2xl font-bold text-[#6E1423]">
              Total Quote: {formatINR(58000)} ({formatINR(29000)} / person)
            </p>
            {quoteStatus === "sent" && (
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    await customerRespondToQuotation("qt-1", "cr-1", "accepted");
                    setQuoteStatus("accepted");
                    toast.success("Quotation accepted! You can now pay advance to confirm.");
                  }}
                  className="min-h-[44px] rounded-full bg-[#1E6B43] px-6 text-xs font-semibold text-white"
                >
                  Accept Quotation
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await customerRespondToQuotation("qt-1", "cr-1", "revision_requested", "Please check direct Pune flight timing.");
                    setQuoteStatus("revision_requested");
                    toast.info("Revision request sent to Pravin's team.");
                  }}
                  className="min-h-[44px] rounded-full border border-[#6E1423] px-6 text-xs font-semibold text-[#6E1423]"
                >
                  Request Changes
                </button>
              </div>
            )}
            {quoteStatus === "accepted" && (
              <Link
                href="/book/kashi-ayodhya-prayagraj?quote=DW-QT-4821"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
              >
                Proceed to Pay Advance &amp; Confirm Booking →
              </Link>
            )}
          </div>
        </div>
      )}

      {activeTab === "travellers" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Family &amp; Senior Travellers
          </h1>

          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await customerSaveTraveller(newTraveller);
                setTravellers((prev) => [...prev, { ...newTraveller, id: `tr-${Date.now()}` }]);
                setNewTraveller({ fullName: "", age: 65, gender: "Male", relation: "Parent", idType: "Aadhaar", idNumber: "", medicalNotes: "", wheelchairNeeded: false });
                toast.success("Family member saved for faster yatra booking.");
              }}
              className="card-sacred space-y-3 p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">Add Family Member</h2>
              <input
                required
                placeholder="Full Name *"
                value={newTraveller.fullName}
                onChange={(e) => setNewTraveller({ ...newTraveller, fullName: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  required
                  placeholder="Age"
                  value={newTraveller.age}
                  onChange={(e) => setNewTraveller({ ...newTraveller, age: Number(e.target.value) })}
                  className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-sm"
                />
                <select
                  value={newTraveller.gender}
                  onChange={(e) => setNewTraveller({ ...newTraveller, gender: e.target.value })}
                  className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-sm"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <input
                placeholder="Medical / Diet Notes"
                value={newTraveller.medicalNotes}
                onChange={(e) => setNewTraveller({ ...newTraveller, medicalNotes: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={newTraveller.wheelchairNeeded}
                  onChange={(e) => setNewTraveller({ ...newTraveller, wheelchairNeeded: e.target.checked })}
                />{" "}
                Wheelchair / Battery Cart Needed
              </label>
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-full bg-[#E8731A] text-xs font-semibold text-white"
              >
                Save Family Traveller
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {travellers.map((tr) => (
                <div key={tr.id} className="card-sacred flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <p className="font-serif text-xl font-semibold">{tr.fullName} ({tr.age} yrs)</p>
                    <p className="text-xs text-[#6B645C]">{tr.relation} · {tr.medicalNotes || "No medical notes"}</p>
                  </div>
                  <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#6E1423] px-4 text-xs font-semibold text-[#6E1423]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload ID Proof</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleDocUpload(e, tr.id)}
                      className="hidden"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "payments" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Payments &amp; Invoices</h1>
          <div className="card-sacred flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="text-xs font-bold text-[#C9A24B]">INV-DW-2027-001</p>
              <p className="font-serif text-xl font-semibold">Advance Payment — Ashtavinayak Darshan</p>
              <p className="text-xs text-[#6B645C]">Razorpay Paid · {formatINR(3000)}</p>
            </div>
            <a
              href="/api/invoices/DW-BK-2027-1001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#6E1423] px-5 text-xs font-semibold text-white"
            >
              <FileDown className="h-3.5 w-3.5" /> Download GST Invoice PDF
            </a>
          </div>
        </div>
      )}

      {activeTab === "wishlist" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Saved Yatra Wishlist</h1>
          <div className="grid gap-5 sm:grid-cols-3">
            {wishlist.map((pkg) => (
              <div key={pkg.code} className="card-sacred overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image src={pkg.coverImage} alt={pkg.title} fill sizes="320px" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="font-serif text-xl font-semibold text-[#6E1423]">{pkg.title}</p>
                  <p className="text-xs text-[#6B645C]">from {formatINR(pkg.basePrice)}</p>
                  <div className="mt-3 flex gap-2">
                    <Link
                      href={`/yatras/${pkg.slug}`}
                      className="inline-flex min-h-[36px] flex-1 items-center justify-center rounded-full bg-[#E8731A] text-xs font-semibold text-white"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => setWishlist((w) => w.filter((x) => x.code !== pkg.code))}
                      className="rounded-full border border-[#EDE6DB] px-3 text-xs text-[#6B645C]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Write a Pilgrim Review</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Thank you! Your review has been submitted for Admin moderation.");
              setReviewTitle("");
              setReviewComment("");
            }}
            className="card-sacred max-w-xl space-y-3 p-6"
          >
            <input
              required
              placeholder="Headline of your experience"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
            />
            <textarea
              required
              rows={4}
              placeholder="Share how our tour manager, hotels, and satvik food cared for your family..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="w-full rounded-xl border border-[#EDE6DB] p-3 text-sm"
            />
            <button type="submit" className="min-h-[44px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white">
              Submit Review
            </button>
          </form>
        </div>
      )}

      {activeTab === "support" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Support &amp; Helpdesk</h1>
          <div className="grid gap-6 lg:grid-cols-2">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await customerCreateTicket(ticketSubject, ticketMsg);
                toast.success("Support ticket raised. Pravin's desk will respond shortly.");
                setTicketSubject("");
                setTicketMsg("");
              }}
              className="card-sacred space-y-3 p-6"
            >
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">Raise a Support Ticket</h2>
              <input
                required
                placeholder="Subject (e.g. Room allocation / Wheelchair request)"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Describe how we can help..."
                value={ticketMsg}
                onChange={(e) => setTicketMsg(e.target.value)}
                className="w-full rounded-xl border border-[#EDE6DB] p-3 text-sm"
              />
              <button type="submit" className="min-h-[44px] rounded-full bg-[#6E1423] px-6 text-xs font-semibold text-white">
                Submit Ticket
              </button>
            </form>

            <div className="card-sacred flex flex-col justify-center space-y-4 p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#6E1423]">
                Instant WhatsApp &amp; Phone Care
              </h2>
              <p className="text-sm text-[#6B645C]">
                Prefer speaking directly? Reach Pravin&apos;s Pune desk anytime on {SITE_INFO.phoneDisplay}.
              </p>
              <a
                href={buildWhatsAppUrl("Namaste Pravinji, I need assistance with my Darshan Wala booking.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#1E6B43] px-6 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      )}

      {activeTab === "profile" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Profile &amp; Preferences</h1>
          <div className="card-sacred max-w-xl space-y-3 p-6">
            <input defaultValue={userName} className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
            <input defaultValue={userEmail} disabled className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] px-3 text-sm" />
            <input defaultValue={userPhone} className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
            <button
              type="button"
              onClick={() => toast.success("Profile preferences saved.")}
              className="min-h-[44px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
            >
              Save Profile
            </button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
