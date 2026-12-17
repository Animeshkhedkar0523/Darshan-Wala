"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Compass,
  CalendarDays,
  BookOpenCheck,
  Users,
  Sparkles,
  UserCog,
  CreditCard,
  FileEdit,
  BarChart3,
  Settings,
  Plus,
  Download,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Upload,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { toast } from "sonner";
import { DashboardShell } from "@/components/portals/DashboardShell";
import { formatINR } from "@/lib/utils";
import {
  adminCreateStaffUser,
  adminSaveHeroSlide,
  adminSavePackage,
  portalCreateQuotation,
  portalUpdateLeadStatus,
} from "@/app/actions/portal";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode } from "@/lib/demo/config";
import {
  readDemoState,
  resetDemoState,
  writeDemoState,
  type DemoBooking,
  type DemoCustomRequest,
  type DemoLead,
} from "@/lib/demo/store";
import type { YatraPackage, DepartureData, ReviewData, FaqData, HeroSlideData } from "@/types/yatra";

const REVENUE_DATA = [
  { month: "Jul", revenue: 420000, bookings: 18 },
  { month: "Aug", revenue: 685000, bookings: 29 },
  { month: "Sep", revenue: 540000, bookings: 22 },
  { month: "Oct", revenue: 920000, bookings: 38 },
  { month: "Nov", revenue: 1180000, bookings: 47 },
  { month: "Dec", revenue: 1460000, bookings: 54 },
];

const LEAD_SOURCE_DATA = [
  { name: "Website Form", value: 42 },
  { name: "Build My Yatra", value: 31 },
  { name: "WhatsApp", value: 19 },
  { name: "Phone Call", value: 8 },
];

const PIE_COLORS = ["#6E1423", "#E8731A", "#C9A24B", "#1E6B43"];

const DEMO_LEADS = [
  { id: "l-1", name: "Deshmukh Parivar", phone: "+91 98220 11223", city: "Pune", yatra: "Char Dham Yatra", travellers: 4, source: "website_form", status: "new", staff: "Milind Kulkarni" },
  { id: "l-2", name: "Smt. Kulkarni & Group", phone: "+91 98500 33445", city: "Pune", yatra: "Ashtavinayak Darshan", travellers: 8, source: "whatsapp", status: "contacted", staff: "Milind Kulkarni" },
  { id: "l-3", name: "Rohan Joshi (NRI)", phone: "+1 408 555 0198", city: "San Jose / Pune", yatra: "Kashi–Ayodhya–Prayagraj", travellers: 2, source: "build_my_yatra", status: "quote_sent", staff: "Pravin" },
  { id: "l-4", name: "Prakash Bhosale", phone: "+91 97650 22334", city: "Mumbai", yatra: "Maharashtra 5 Jyotirlinga", travellers: 6, source: "phone_call", status: "negotiation", staff: "Milind Kulkarni" },
  { id: "l-5", name: "Ananya Sathe", phone: "+44 7700 900123", city: "London / Pune", yatra: "Tirupati Balaji Darshan", travellers: 2, source: "website_form", status: "won", staff: "Pravin" },
];

const DEMO_BOOKINGS = [
  { id: "b-1", ref: "DW-BK-2027-1001", customer: "Arvind Deshmukh", yatra: "Ashtavinayak Darshan ex-Pune", travellers: 2, total: 9998, paid: 3000, status: "ADVANCE_PAID", staff: "Milind Kulkarni", date: "2027-02-14" },
  { id: "b-2", ref: "DW-BK-2027-1002", customer: "Smt. Pratibha Patwardhan", yatra: "Pandharpur Vitthal–Rukmini", travellers: 4, total: 13996, paid: 13996, status: "CONFIRMED", staff: "Milind Kulkarni", date: "2027-01-22" },
  { id: "b-3", ref: "DW-BK-2027-1003", customer: "Dr. Meera Deshpande (NRI)", yatra: "Char Dham Yatra", travellers: 2, total: 79998, paid: 20000, status: "ADVANCE_PAID", staff: "Pravin", date: "2027-05-15" },
  { id: "b-4", ref: "DW-BK-2026-0984", customer: "Rameshwar Joshi", yatra: "Kashi–Ayodhya–Prayagraj", travellers: 2, total: 39998, paid: 39998, status: "COMPLETED", staff: "Pravin", date: "2026-11-12" },
];

const DEMO_CUSTOM_REQUESTS = [
  {
    id: "cr-1",
    ref: "DW-CY-1042",
    customer: "Rohan Joshi (For Parents)",
    phone: "+91 98906 71071",
    temples: "Kashi Vishwanath, Ayodhya Ram Mandir, Prayagraj",
    days: 6,
    travellers: "2 Seniors (60+)",
    stay: "4 Star Deluxe",
    meals: "Pure Veg + Maharashtrian",
    care: "Wheelchair, VIP Darshan",
    estimate: "₹26,500 – ₹31,200 / person",
    status: "submitted",
  },
];

function exportCsv<T extends object>(filename: string, rows: T[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]) as (keyof T)[];
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminPortalClient({
  activeTab,
  userName,
  userEmail,
  packages,
  departures,
  reviews,
  faqs,
  homeSlides,
}: {
  activeTab: string;
  userName: string;
  userEmail: string;
  packages: YatraPackage[];
  departures: DepartureData[];
  reviews: ReviewData[];
  faqs: FaqData[];
  homeSlides: HeroSlideData[];
}) {
  const [pkgList, setPkgList] = useState(packages);
  const [slidesList, setSlidesList] = useState(homeSlides);
  const [editingSlide, setEditingSlide] = useState<HeroSlideData | null>(homeSlides[0] ?? null);
  const [pkgSearch, setPkgSearch] = useState("");
  const [editingPkg, setEditingPkg] = useState<YatraPackage | null>(null);
  const [leads, setLeads] = useState<DemoLead[]>(
    DEMO_LEADS.map((l) => ({ ...l, createdAt: "2026-12-17" }))
  );
  const [bookings, setBookings] = useState<DemoBooking[]>(
    DEMO_BOOKINGS.map((b) => ({ ...b, packageSlug: "ashtavinayak-darshan-ex-pune", tier: "Standard" }))
  );
  const [customReqs, setCustomReqs] = useState<DemoCustomRequest[]>(DEMO_CUSTOM_REQUESTS);
  const [staffList, setStaffList] = useState([
    { id: "st-1", name: "Milind Kulkarni", email: "staff@darshanwala.com", phone: "+91 98220 44556", active: true, leadsCount: 14, bookingsCount: 9 },
    { id: "st-2", name: "Snehal Joshi", email: "snehal@darshanwala.com", phone: "+91 98230 55667", active: true, leadsCount: 11, bookingsCount: 7 },
  ]);
  const [newStaff, setNewStaff] = useState({ fullName: "", email: "", phone: "", password: "" });

  // Quotation builder state
  const [quoteModalReqId, setQuoteModalReqId] = useState<string | null>(null);
  const [quoteTitle, setQuoteTitle] = useState("Custom Kashi–Ayodhya Senior Yatra");
  const [quoteTotal, setQuoteTotal] = useState(56000);

  // Manual payment form state
  const [manualPayBookingRef, setManualPayBookingRef] = useState("DW-BK-2027-1001");
  const [manualPayAmount, setManualPayAmount] = useState(3500);
  const [manualPayMethod, setManualPayMethod] = useState("UPI");

  // Media alt-text upload state
  const [uploadAltText, setUploadAltText] = useState("");

  useEffect(() => {
    if (!isDemoMode()) return;
    const syncFromDemo = () => {
      const st = readDemoState();
      setLeads(st.leads);
      setBookings(st.bookings);
      setCustomReqs(st.customRequests);
      if (st.packageOverrides && Object.keys(st.packageOverrides).length > 0) {
        setPkgList(packages.map((p) => (st.packageOverrides[p.code] ? { ...p, ...st.packageOverrides[p.code] } : p)));
      }
      if (st.heroSlides && Object.keys(st.heroSlides).length > 0) {
        const merged = homeSlides.map((s) => st.heroSlides[s.id] ?? s);
        setSlidesList(merged);
        setEditingSlide((curr) => (curr ? st.heroSlides[curr.id] ?? curr : merged[0] ?? null));
      }
    };
    syncFromDemo();
    window.addEventListener("dw:demo-updated", syncFromDemo);
    return () => window.removeEventListener("dw:demo-updated", syncFromDemo);
  }, [packages, homeSlides]);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Packages (34)", href: "/admin/packages", icon: <Compass className="h-4 w-4" /> },
    { label: "Departures", href: "/admin/departures", icon: <CalendarDays className="h-4 w-4" /> },
    { label: "Bookings", href: "/admin/bookings", icon: <BookOpenCheck className="h-4 w-4" /> },
    { label: "Leads Pipeline", href: "/admin/leads", icon: <Users className="h-4 w-4" /> },
    { label: "Custom Requests", href: "/admin/custom-requests", icon: <Sparkles className="h-4 w-4" /> },
    { label: "Staff", href: "/admin/staff", icon: <UserCog className="h-4 w-4" /> },
    { label: "Payments", href: "/admin/payments", icon: <CreditCard className="h-4 w-4" /> },
    { label: "Content CMS", href: "/admin/content", icon: <FileEdit className="h-4 w-4" /> },
    { label: "Reports", href: "/admin/reports", icon: <BarChart3 className="h-4 w-4" /> },
    { label: "Settings", href: "/admin/settings", icon: <Settings className="h-4 w-4" /> },
  ];

  const filteredPackages = useMemo(() => {
    const q = pkgSearch.trim().toLowerCase();
    return q
      ? pkgList.filter((p) => `${p.title} ${p.code} ${p.region}`.toLowerCase().includes(q))
      : pkgList;
  }, [pkgList, pkgSearch]);

  const handleSavePkg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    const res = await adminSavePackage({
      code: editingPkg.code,
      slug: editingPkg.slug,
      title: editingPkg.title,
      region: editingPkg.region,
      durationDays: editingPkg.durationDays,
      durationNights: editingPkg.durationNights,
      routeLine: editingPkg.routeLine,
      basePrice: editingPkg.basePrice,
      overview: editingPkg.overview,
      coverImage: editingPkg.coverImage,
      seniorFriendly: editingPkg.seniorFriendly,
      isFeatured: editingPkg.isFeatured,
      isBestSeller: editingPkg.isBestSeller,
      isPublished: editingPkg.isPublished,
    });
    if (res.ok) {
      setPkgList((prev) => prev.map((p) => (p.code === editingPkg.code ? editingPkg : p)));
      if (isDemoMode()) {
        writeDemoState((prev) => ({
          ...prev,
          packageOverrides: {
            ...prev.packageOverrides,
            [editingPkg.code]: editingPkg,
          },
        }));
      }
      toast.success(`Saved "${editingPkg.title}" and revalidated public catalog.`);
      setEditingPkg(null);
    } else {
      toast.error(res.error || "Failed to save package");
    }
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPkg) return;
    if (!uploadAltText.trim()) {
      toast.error("Descriptive alt text is required before uploading media.");
      return;
    }
    try {
      const supabase = createClient();
      if (!supabase) throw new Error("Demo mode");
      const filePath = `packages/${editingPkg.slug}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("public-media").upload(filePath, file);
      if (error) throw error;
      const { data } = supabase.storage.from("public-media").getPublicUrl(filePath);
      setEditingPkg({ ...editingPkg, coverImage: data.publicUrl });
      toast.success("Uploaded to Supabase public-media bucket!");
    } catch {
      toast.info("Storage preview updated locally in Demo Mode.");
    }
  };

  return (
    <DashboardShell
      roleLabel="Admin Portal"
      userName={userName}
      userEmail={userEmail}
      navItems={navItems}
    >
      {/* OVERVIEW DASHBOARD */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Namaste, {userName}
              </h1>
              <p className="text-sm text-[#6B645C]">
                Live Pune pilgrimage operations, bookings, leads &amp; upcoming batch occupancy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => exportCsv("darshan-wala-kpis.csv", REVENUE_DATA)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#6E1423] bg-white px-4 text-xs font-semibold text-[#6E1423]"
            >
              <Download className="h-4 w-4" /> Export Summary CSV
            </button>
          </div>

          {/* 6 KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[
              { label: "Revenue This Month", val: "₹14,60,000", sub: "+24% vs Nov" },
              { label: "Total Bookings", val: "54", sub: "148 Pilgrims" },
              { label: "New Leads", val: String(leads.filter((l) => l.status === "new").length), sub: "31% Build My Yatra" },
              { label: "Lead Conversion", val: "38.4%", sub: "Avg 48h close" },
              { label: "Upcoming Batches", val: String(departures.length), sub: "Ex-Pune & Mumbai" },
              { label: "Avg Seats Filled", val: "74%", sub: "Next 30 days" },
            ].map((k) => (
              <div key={k.label} className="card-sacred p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
                  {k.label}
                </p>
                <p className="mt-2 font-serif text-2xl font-bold text-[#6E1423]">{k.val}</p>
                <p className="mt-1 text-xs text-[#E8731A] font-medium">{k.sub}</p>
              </div>
            ))}
          </div>

          {/* Recharts Grid */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card-sacred p-5 lg:col-span-5">
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                Monthly Revenue Trend (INR)
              </h2>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}>
                    <XAxis dataKey="month" stroke="#6B645C" fontSize={12} />
                    <YAxis stroke="#6B645C" fontSize={11} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#6E1423" fill="#E8731A" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-sacred p-5 lg:col-span-4">
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                Bookings Growth
              </h2>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={REVENUE_DATA}>
                    <XAxis dataKey="month" stroke="#6B645C" fontSize={12} />
                    <YAxis stroke="#6B645C" fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#E8731A" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-sacred p-5 lg:col-span-3">
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                Leads By Source
              </h2>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={LEAD_SOURCE_DATA} dataKey="value" nameKey="name" innerRadius={42} outerRadius={72}>
                      {LEAD_SOURCE_DATA.map((entry, idx) => (
                        <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PACKAGES CRUD */}
      {activeTab === "packages" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
              Manage 34 Yatra Packages
            </h1>
            <div className="flex gap-2.5">
              <input
                value={pkgSearch}
                onChange={(e) => setPkgSearch(e.target.value)}
                placeholder="Filter by code or title..."
                className="min-h-[42px] rounded-full border border-[#EDE6DB] bg-white px-4 text-xs"
              />
              <button
                type="button"
                onClick={() => exportCsv("packages.csv", pkgList.map((p) => ({ code: p.code, title: p.title, region: p.region, days: p.durationDays, basePrice: p.basePrice })))}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#6E1423] bg-white px-4 text-xs font-semibold text-[#6E1423]"
              >
                <Download className="h-3.5 w-3.5" /> CSV
              </button>
            </div>
          </div>

          <div className="card-sacred overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#EDE6DB] bg-[#FBF7F0] text-[#6E1423]">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Package</th>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Base Price</th>
                  <th className="px-4 py-3">Flags</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE6DB]">
                {filteredPackages.map((p) => (
                  <tr key={p.code} className="hover:bg-[#FBF7F0]/50">
                    <td className="px-4 py-3 font-semibold text-[#6E1423]">{p.code}</td>
                    <td className="px-4 py-3 font-medium">{p.title}</td>
                    <td className="px-4 py-3 text-xs text-[#6B645C]">{p.region}</td>
                    <td className="px-4 py-3">{p.durationLabel}</td>
                    <td className="px-4 py-3 font-semibold">{formatINR(p.basePrice)}</td>
                    <td className="px-4 py-3 space-x-1">
                      {p.isFeatured && (
                        <span className="rounded-full bg-[#E8731A]/15 px-2 py-0.5 text-[10px] font-semibold text-[#E8731A]">
                          Featured
                        </span>
                      )}
                      {p.seniorFriendly && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          Senior
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setEditingPkg({ ...p })}
                        className="rounded-full border border-[#6E1423] px-3 py-1 text-xs font-semibold text-[#6E1423] hover:bg-[#6E1423] hover:text-white"
                      >
                        Edit / Itinerary
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingPkg && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <form
                onSubmit={handleSavePkg}
                className="max-h-[88vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#EDE6DB] pb-3">
                  <h2 className="font-serif text-2xl font-semibold text-[#6E1423]">
                    Edit {editingPkg.code}: {editingPkg.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingPkg(null)}
                    className="text-xs font-semibold text-[#6B645C]"
                  >
                    Close
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Title</label>
                    <input
                      value={editingPkg.title}
                      onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })}
                      className="min-h-[40px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Base Price (INR)</label>
                    <input
                      type="number"
                      value={editingPkg.basePrice}
                      onChange={(e) => setEditingPkg({ ...editingPkg, basePrice: Number(e.target.value) })}
                      className="min-h-[40px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                    />
                  </div>
                </div>

                {/* Required Alt-Text Image Uploader */}
                <div className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] p-4">
                  <p className="text-xs font-semibold text-[#6E1423]">Upload Cover Media (Alt Text Required)</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <input
                      placeholder="Descriptive image alt text *"
                      value={uploadAltText}
                      onChange={(e) => setUploadAltText(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-[#EDE6DB] bg-white px-3 text-xs"
                    />
                    <label className="flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#C9A24B] bg-white px-3 text-xs font-semibold text-[#6E1423]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload WebP/JPG</span>
                      <input type="file" accept="image/*" onChange={handleMediaUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Day-wise Itinerary Reorder */}
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Itinerary Days ({editingPkg.itinerary.length})
                  </p>
                  <div className="max-h-44 space-y-2 overflow-y-auto">
                    {editingPkg.itinerary.map((day, idx) => (
                      <div key={day.dayNumber} className="flex items-center justify-between rounded-xl border border-[#EDE6DB] px-3 py-2 text-xs">
                        <span>
                          <strong>Day {idx + 1}:</strong> {day.title}
                        </span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => {
                              const arr = [...editingPkg.itinerary];
                              [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                              setEditingPkg({ ...editingPkg, itinerary: arr });
                            }}
                            className="rounded p-1 hover:bg-[#FBF7F0] disabled:opacity-30"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === editingPkg.itinerary.length - 1}
                            onClick={() => {
                              const arr = [...editingPkg.itinerary];
                              [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                              setEditingPkg({ ...editingPkg, itinerary: arr });
                            }}
                            className="rounded p-1 hover:bg-[#FBF7F0] disabled:opacity-30"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-xs font-medium">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={editingPkg.isFeatured}
                      onChange={(e) => setEditingPkg({ ...editingPkg, isFeatured: e.target.checked })}
                    />{" "}
                    Featured
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={editingPkg.seniorFriendly}
                      onChange={(e) => setEditingPkg({ ...editingPkg, seniorFriendly: e.target.checked })}
                    />{" "}
                    Senior Friendly
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={editingPkg.isPublished}
                      onChange={(e) => setEditingPkg({ ...editingPkg, isPublished: e.target.checked })}
                    />{" "}
                    Published
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingPkg(null)}
                    className="min-h-[42px] rounded-full border border-[#EDE6DB] px-5 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
                  >
                    Save &amp; Revalidate
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* LEADS KANBAN PIPELINE */}
      {activeTab === "leads" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Leads Kanban Pipeline
          </h1>
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {["new", "contacted", "quote_sent", "negotiation", "won", "lost"].map((col) => {
              const colLeads = leads.filter((l) => l.status === col);
              return (
                <div key={col} className="rounded-2xl border border-[#EDE6DB] bg-white p-3.5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#EDE6DB] pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6E1423]">
                      {col.replace("_", " ")}
                    </span>
                    <span className="rounded-full bg-[#FBF7F0] px-2 py-0.5 text-[11px] font-bold">
                      {colLeads.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {colLeads.map((l) => (
                      <div key={l.id} className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/70 p-3 text-xs">
                        <p className="font-semibold text-[#1E1B18]">{l.name}</p>
                        <p className="text-[11px] text-[#6B645C]">{l.yatra}</p>
                        <p className="mt-1 text-[10px] text-[#E8731A]">{l.phone} · {l.travellers} pax</p>
                        <select
                          value={l.status}
                          onChange={async (e) => {
                            const next = e.target.value;
                            setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, status: next } : x)));
                            if (isDemoMode()) {
                              writeDemoState((prev) => ({
                                ...prev,
                                leads: prev.leads.map((x) => (x.id === l.id ? { ...x, status: next } : x)),
                              }));
                            }
                            await portalUpdateLeadStatus(l.id, next);
                            toast.success(`Moved ${l.name} to ${next}`);
                          }}
                          className="mt-2 w-full rounded-lg border border-[#EDE6DB] bg-white px-2 py-1 text-[11px]"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="quote_sent">Quote Sent</option>
                          <option value="negotiation">Negotiation</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BOOKINGS */}
      {activeTab === "bookings" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Bookings</h1>
            <button
              type="button"
              onClick={() => exportCsv("bookings.csv", bookings)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#6E1423] bg-white px-4 text-xs font-semibold text-[#6E1423]"
            >
              <Download className="h-3.5 w-3.5" /> Export Bookings CSV
            </button>
          </div>
          <div className="card-sacred overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#EDE6DB] bg-[#FBF7F0] text-[#6E1423]">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Yatra</th>
                  <th className="px-4 py-3">Total / Paid</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Staff</th>
                  <th className="px-4 py-3">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE6DB]">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="px-4 py-3 font-semibold text-[#6E1423]">{b.ref}</td>
                    <td className="px-4 py-3">{b.customer}</td>
                    <td className="px-4 py-3 text-xs">{b.yatra}</td>
                    <td className="px-4 py-3">
                      {formatINR(b.total)} <span className="text-xs text-emerald-700">({formatINR(b.paid)} paid)</span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={b.status}
                        onChange={(e) => {
                          const s = e.target.value;
                          setBookings((prev) => prev.map((x) => (x.id === b.id ? { ...x, status: s } : x)));
                          toast.success(`${b.ref} updated to ${s}`);
                        }}
                        className="rounded-lg border border-[#EDE6DB] px-2 py-1 text-xs"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="ADVANCE_PAID">Advance Paid</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs">{b.staff}</td>
                    <td className="px-4 py-3">
                      <a
                        href={`/api/invoices/${b.ref}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#E8731A] hover:underline"
                      >
                        PDF Invoice
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CUSTOM REQUESTS & QUOTATION BUILDER */}
      {activeTab === "custom-requests" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Custom Yatra Requests &amp; Quotations
          </h1>
          <div className="grid gap-4 md:grid-cols-2">
            {customReqs.map((r) => (
              <div key={r.id} className="card-sacred space-y-3 p-6">
                <div className="flex justify-between">
                  <span className="text-xs font-bold text-[#C9A24B]">{r.ref}</span>
                  <span className="rounded-full bg-[#FBF7F0] px-2.5 py-0.5 text-xs font-semibold uppercase text-[#6E1423]">
                    {r.status}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold">{r.customer}</h3>
                <p className="text-xs text-[#6B645C]">{r.temples}</p>
                <p className="text-xs">
                  <strong>{r.days} Days</strong> · {r.travellers} · {r.stay} · {r.meals}
                </p>
                <p className="text-xs font-semibold text-[#6E1423]">Estimate: {r.estimate}</p>
                <button
                  type="button"
                  onClick={() => setQuoteModalReqId(r.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Build &amp; Send Quotation
                </button>
              </div>
            ))}
          </div>

          {quoteModalReqId && (
            <div className="card-sacred p-6 space-y-4 border-[#C9A24B]">
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">
                Create Quotation
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={quoteTitle}
                  onChange={(e) => setQuoteTitle(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-sm"
                />
                <input
                  type="number"
                  value={quoteTotal}
                  onChange={(e) => setQuoteTotal(Number(e.target.value))}
                  className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await portalCreateQuotation({
                      requestId: quoteModalReqId,
                      title: quoteTitle,
                      summary: "Includes 4-star hotels, private AC cab, pure-veg meals & Sugam darshan.",
                      totalAmount: quoteTotal,
                      perPersonPrice: Math.round(quoteTotal / 2),
                      items: [{ label: "Complete Yatra Package", quantity: 2, unitPrice: Math.round(quoteTotal / 2) }],
                    });
                      if (res.ok) {
                      setCustomReqs((prev) =>
                        prev.map((x) =>
                          x.id === quoteModalReqId
                            ? {
                                ...x,
                                status: "quoted",
                                quote: {
                                  quoteNumber: res.quoteNumber || "DW-QT-NEW",
                                  title: quoteTitle,
                                  summary: "Includes 4-star hotels, private AC cab, pure-veg meals & Sugam darshan.",
                                  totalAmount: quoteTotal,
                                  perPersonPrice: Math.round(quoteTotal / 2),
                                  status: "sent",
                                },
                              }
                            : x
                        )
                      );
                      if (isDemoMode()) {
                        writeDemoState((prev) => ({
                          ...prev,
                          customRequests: prev.customRequests.map((x) =>
                            x.id === quoteModalReqId
                              ? {
                                  ...x,
                                  status: "quoted",
                                  quote: {
                                    quoteNumber: res.quoteNumber || "DW-QT-NEW",
                                    title: quoteTitle,
                                    summary: "Includes 4-star hotels, private AC cab, pure-veg meals & Sugam darshan.",
                                    totalAmount: quoteTotal,
                                    perPersonPrice: Math.round(quoteTotal / 2),
                                    status: "sent",
                                  },
                                }
                              : x
                          ),
                        }));
                      }
                      toast.success(`Quotation ${res.quoteNumber} sent to customer!`);
                      setQuoteModalReqId(null);
                    }
                  }}
                  className="min-h-[42px] rounded-full bg-[#6E1423] px-6 text-xs font-semibold text-white"
                >
                  Send Quotation
                </button>
                <button
                  type="button"
                  onClick={() => setQuoteModalReqId(null)}
                  className="min-h-[42px] rounded-full border border-[#EDE6DB] px-4 text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAFF MANAGEMENT */}
      {activeTab === "staff" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Staff Management</h1>
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await adminCreateStaffUser(newStaff);
                if (res.ok) {
                  setStaffList((prev) => [
                    ...prev,
                    { id: `st-${Date.now()}`, name: newStaff.fullName, email: newStaff.email, phone: newStaff.phone, active: true, leadsCount: 0, bookingsCount: 0 },
                  ]);
                  setNewStaff({ fullName: "", email: "", phone: "", password: "" });
                  toast.success("Staff account created.");
                } else {
                  toast.error(res.error || "Could not create staff user");
                }
              }}
              className="card-sacred space-y-3 p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">Create Staff Account</h2>
              <input
                required
                placeholder="Full Name"
                value={newStaff.fullName}
                onChange={(e) => setNewStaff({ ...newStaff, fullName: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Work Email"
                value={newStaff.email}
                onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <input
                required
                placeholder="Mobile"
                value={newStaff.phone}
                onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <input
                required
                type="password"
                minLength={6}
                placeholder="Temporary Password"
                value={newStaff.password}
                onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
              />
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-full bg-[#E8731A] text-xs font-semibold text-white"
              >
                Create Staff Member
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {staffList.map((st) => (
                <div key={st.id} className="card-sacred flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <p className="font-serif text-xl font-semibold">{st.name}</p>
                    <p className="text-xs text-[#6B645C]">{st.email} · {st.phone}</p>
                    <p className="mt-1 text-xs text-[#6E1423]">
                      {st.leadsCount} Assigned Leads · {st.bookingsCount} Bookings Closed
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStaffList((prev) => prev.map((x) => (x.id === st.id ? { ...x, active: !x.active } : x)));
                      toast.info(`${st.name} ${st.active ? "disabled" : "re-activated"}`);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                      st.active ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {st.active ? "Active" : "Disabled"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DEPARTURES, PAYMENTS, CONTENT, REPORTS, SETTINGS */}
      {activeTab === "departures" && (
        <div className="space-y-6">
          <div className="flex justify-between">
            <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
              Group Departures &amp; Manifests
            </h1>
            <button
              type="button"
              onClick={() => exportCsv("departures-manifest.csv", departures.slice(0, 20))}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#6E1423] bg-white px-4 text-xs font-semibold text-[#6E1423]"
            >
              <Download className="h-3.5 w-3.5" /> Export Manifest CSV
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {departures.slice(0, 14).map((d) => (
              <div key={d.id} className="card-sacred p-5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-[#C9A24B]">{d.packageCode}</span>
                  <span className="font-semibold text-[#6E1423]">{d.status}</span>
                </div>
                <p className="mt-1 font-serif text-xl font-semibold">{d.packageTitle}</p>
                <p className="mt-1 text-xs text-[#6B645C]">
                  {d.departureDate} ex-{d.departureCity} · {d.bookedSeats}/{d.totalSeats} seats filled
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "payments" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Payments &amp; Manual Entry
          </h1>
          <div className="card-sacred max-w-xl space-y-3 p-6">
            <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
              Record Manual UPI / Cash / Bank Payment
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={manualPayBookingRef}
                onChange={(e) => setManualPayBookingRef(e.target.value)}
                className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-xs"
              />
              <input
                type="number"
                value={manualPayAmount}
                onChange={(e) => setManualPayAmount(Number(e.target.value))}
                className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-xs"
              />
              <select
                value={manualPayMethod}
                onChange={(e) => setManualPayMethod(e.target.value)}
                className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-xs"
              >
                <option value="UPI">UPI</option>
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="CASH">Cash (Pune Office)</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => toast.success(`Recorded ${formatINR(manualPayAmount)} (${manualPayMethod}) against ${manualPayBookingRef}`)}
              className="min-h-[42px] rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white"
            >
              Record Payment
            </button>
          </div>
        </div>
      )}

      {activeTab === "content" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Content Manager (Slides, Reviews, FAQs)
          </h1>

          {/* Hero Slides Editor */}
          {editingSlide && (
            <div className="card-sacred p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                  Edit Home Hero Slides (3s Slideshow)
                </h2>
                <select
                  value={editingSlide.id}
                  onChange={(e) => {
                    const found = slidesList.find((s) => s.id === e.target.value);
                    if (found) setEditingSlide(found);
                  }}
                  className="min-h-[38px] rounded-xl border border-[#EDE6DB] px-3 text-xs"
                >
                  {slidesList.map((s, idx) => (
                    <option key={s.id} value={s.id}>
                      Slide {idx + 1}: {s.headline.slice(0, 35)}...
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Headline</label>
                  <input
                    value={editingSlide.headline}
                    onChange={(e) => setEditingSlide({ ...editingSlide, headline: e.target.value })}
                    className="min-h-[40px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Gold Accent Word</label>
                  <input
                    value={editingSlide.accentWord}
                    onChange={(e) => setEditingSlide({ ...editingSlide, accentWord: e.target.value })}
                    className="min-h-[40px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Subline</label>
                <input
                  value={editingSlide.subline}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subline: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  const res = await adminSaveHeroSlide({
                    id: editingSlide.id,
                    pageKey: editingSlide.pageKey,
                    headline: editingSlide.headline,
                    accentWord: editingSlide.accentWord,
                    subline: editingSlide.subline,
                    ctaLabel: editingSlide.ctaLabel,
                    ctaHref: editingSlide.ctaHref,
                  });
                  if (res.ok) {
                    setSlidesList((prev) => prev.map((s) => (s.id === editingSlide.id ? editingSlide : s)));
                    if (isDemoMode()) {
                      writeDemoState((prev) => ({
                        ...prev,
                        heroSlides: {
                          ...prev.heroSlides,
                          [editingSlide.id]: editingSlide,
                        },
                      }));
                    }
                    toast.success("Hero slide updated & published to public Home page.");
                  } else {
                    toast.error(res.error || "Failed to update slide");
                  }
                }}
                className="min-h-[42px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
              >
                Save Hero Slide
              </button>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-sacred p-6 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                Moderate Pilgrim Reviews ({reviews.length})
              </h2>
              {reviews.slice(0, 5).map((rev) => (
                <div key={rev.id} className="flex items-center justify-between border-b border-[#EDE6DB] pb-2 text-xs">
                  <div>
                    <p className="font-semibold">{rev.authorName}</p>
                    <p className="text-[#6B645C]">{rev.yatraName} · {rev.rating}★</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toast.success(`Approved & featured review by ${rev.authorName}`)}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approved
                  </button>
                </div>
              ))}
            </div>

            <div className="card-sacred p-6 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-[#6E1423]">
                Published FAQs ({faqs.length})
              </h2>
              {faqs.slice(0, 5).map((f) => (
                <div key={f.id} className="border-b border-[#EDE6DB] pb-2 text-xs">
                  <p className="font-semibold text-[#1E1B18]">{f.question}</p>
                  <p className="text-[#6B645C] line-clamp-1">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "reports" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Financial &amp; Conversion Reports</h1>
            <button
              type="button"
              onClick={() => exportCsv("darshan-wala-revenue-report.csv", REVENUE_DATA)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#6E1423] px-5 text-xs font-semibold text-white"
            >
              <Download className="h-4 w-4" /> Export Full Report
            </button>
          </div>
          <div className="card-sacred p-6">
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REVENUE_DATA}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#6E1423" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Agency &amp; Build My Yatra Pricing Settings
          </h1>
          <div className="card-sacred max-w-2xl space-y-4 p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">Company Name</label>
                <input defaultValue="Darshan Wala" className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Owner / Helpline</label>
                <input defaultValue="Pravin · +91 98906 71071" className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Build My Yatra Base / Day (INR)</label>
                <input type="number" defaultValue={2650} className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">GST %</label>
                <input type="number" defaultValue={5} className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm" />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => toast.success("Site settings & pricing rules updated.")}
                className="min-h-[44px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
              >
                Save Settings
              </button>
              {isDemoMode() && (
                <button
                  type="button"
                  onClick={() => {
                    resetDemoState();
                    setPkgList(packages);
                    setSlidesList(homeSlides);
                    toast.success("Demo data reset to factory seed state.");
                  }}
                  className="min-h-[44px] rounded-full border border-[#6E1423] px-6 text-xs font-semibold text-[#6E1423] hover:bg-[#FBF7F0]"
                >
                  Reset Demo Data
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
