"use client";

import type { HeroSlideData, YatraPackage } from "@/types/yatra";

export const DEMO_STORE_KEY = "dw_demo_state_v1";
export const DEMO_USERS_KEY = "dw_demo_registered_users_v1";
export const DEMO_CHANNEL_NAME = "darshan-wala-demo";

export interface DemoLead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  yatra: string;
  travellers: number;
  preferredMonth?: string;
  message?: string;
  source: string;
  status: string;
  staff: string;
  createdAt: string;
}

export interface DemoBooking {
  id: string;
  ref: string;
  customer: string;
  phone?: string;
  packageSlug: string;
  yatra: string;
  tier: string;
  travellers: number;
  total: number;
  paid: number;
  status: string;
  staff: string;
  date: string;
  departureId?: string;
}

export interface DemoCustomRequest {
  id: string;
  ref: string;
  customer: string;
  phone: string;
  temples: string;
  days: number;
  travellers: string;
  stay: string;
  meals: string;
  care: string;
  estimate: string;
  status: string;
  quote?: {
    quoteNumber: string;
    title: string;
    summary: string;
    totalAmount: number;
    perPersonPrice: number;
    status: "sent" | "accepted" | "revision_requested";
    customerNotes?: string;
  };
}

export interface DemoTraveller {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  relation: string;
  idType: string;
  medicalNotes: string;
  wheelchairNeeded: boolean;
  docFileName?: string;
}

export interface DemoState {
  heroSlides: Record<string, HeroSlideData>;
  packageOverrides: Record<string, Partial<YatraPackage>>;
  leads: DemoLead[];
  bookings: DemoBooking[];
  customRequests: DemoCustomRequest[];
  travellers: DemoTraveller[];
  departureSeatDeltas: Record<string, number>;
  lastEvent?: { type: string; title: string; body: string; ts: number };
}

export const INITIAL_DEMO_LEADS: DemoLead[] = [
  { id: "l-1", name: "Deshmukh Parivar", phone: "+91 98220 11223", city: "Pune", yatra: "Char Dham Yatra", travellers: 4, source: "website_form", status: "new", staff: "Milind Kulkarni", createdAt: "2026-12-17" },
  { id: "l-2", name: "Smt. Kulkarni & Group", phone: "+91 98500 33445", city: "Pune", yatra: "Ashtavinayak Darshan", travellers: 8, source: "whatsapp", status: "contacted", staff: "Milind Kulkarni", createdAt: "2026-12-16" },
  { id: "l-3", name: "Rohan Joshi (NRI)", phone: "+1 408 555 0198", city: "San Jose / Pune", yatra: "Kashi–Ayodhya–Prayagraj", travellers: 2, source: "build_my_yatra", status: "quote_sent", staff: "Pravin", createdAt: "2026-12-15" },
  { id: "l-4", name: "Prakash Bhosale", phone: "+91 97650 22334", city: "Mumbai", yatra: "Maharashtra 5 Jyotirlinga", travellers: 6, source: "phone_call", status: "negotiation", staff: "Milind Kulkarni", createdAt: "2026-12-14" },
  { id: "l-5", name: "Ananya Sathe", phone: "+44 7700 900123", city: "London / Pune", yatra: "Tirupati Balaji Darshan", travellers: 2, source: "website_form", status: "won", staff: "Pravin", createdAt: "2026-12-12" },
];

export const INITIAL_DEMO_BOOKINGS: DemoBooking[] = [
  { id: "b-1", ref: "DW-BK-2027-1001", customer: "Arvind Deshmukh", packageSlug: "ashtavinayak-darshan-ex-pune", yatra: "Ashtavinayak Darshan ex-Pune", tier: "Deluxe", travellers: 2, total: 9998, paid: 3000, status: "ADVANCE_PAID", staff: "Milind Kulkarni", date: "2027-02-14" },
  { id: "b-2", ref: "DW-BK-2027-1002", customer: "Smt. Pratibha Patwardhan", packageSlug: "pandharpur-vitthal-rukmini-darshan", yatra: "Pandharpur Vitthal–Rukmini", tier: "Standard", travellers: 4, total: 13996, paid: 13996, status: "CONFIRMED", staff: "Milind Kulkarni", date: "2027-01-22" },
  { id: "b-3", ref: "DW-BK-2027-1003", customer: "Dr. Meera Deshpande (NRI)", packageSlug: "char-dham-yatra", yatra: "Char Dham Yatra", tier: "Deluxe", travellers: 2, total: 79998, paid: 20000, status: "ADVANCE_PAID", staff: "Pravin", date: "2027-05-15" },
  { id: "b-4", ref: "DW-BK-2026-0984", customer: "Rameshwar Joshi", packageSlug: "kashi-ayodhya-prayagraj", yatra: "Kashi–Ayodhya–Prayagraj", tier: "Standard", travellers: 2, total: 39998, paid: 39998, status: "COMPLETED", staff: "Pravin", date: "2026-11-12" },
];

export const INITIAL_DEMO_CUSTOM_REQUESTS: DemoCustomRequest[] = [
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
    status: "quoted",
    quote: {
      quoteNumber: "DW-QT-4821",
      title: "6D/5N Custom Kashi–Ayodhya–Prayagraj for 2 Seniors",
      summary: "Includes 4★ hotels near temples, private Innova, wheelchair/battery cart, Sugam darshan passes, and pure-veg Maharashtrian meals.",
      totalAmount: 58000,
      perPersonPrice: 29000,
      status: "sent",
    },
  },
];

export const INITIAL_DEMO_TRAVELLERS: DemoTraveller[] = [
  { id: "tr-1", fullName: "Shri Arvind Deshmukh", age: 71, gender: "Male", relation: "Father", idType: "Aadhaar", medicalNotes: "Mild knee discomfort", wheelchairNeeded: true },
  { id: "tr-2", fullName: "Smt. Sunanda Deshmukh", age: 67, gender: "Female", relation: "Mother", idType: "Aadhaar", medicalNotes: "Low-spice satvik diet", wheelchairNeeded: false },
];

export function getDefaultDemoState(): DemoState {
  return {
    heroSlides: {},
    packageOverrides: {},
    leads: INITIAL_DEMO_LEADS,
    bookings: INITIAL_DEMO_BOOKINGS,
    customRequests: INITIAL_DEMO_CUSTOM_REQUESTS,
    travellers: INITIAL_DEMO_TRAVELLERS,
    departureSeatDeltas: {},
  };
}

export function readDemoState(): DemoState {
  if (typeof window === "undefined") return getDefaultDemoState();
  try {
    const raw = window.localStorage.getItem(DEMO_STORE_KEY);
    if (!raw) return getDefaultDemoState();
    const parsed = JSON.parse(raw) as Partial<DemoState>;
    return {
      ...getDefaultDemoState(),
      ...parsed,
    };
  } catch {
    return getDefaultDemoState();
  }
}

export function writeDemoState(updater: (prev: DemoState) => DemoState, broadcastTitle?: string, broadcastBody?: string) {
  if (typeof window === "undefined") return;
  const current = readDemoState();
  const next = updater(current);
  if (broadcastTitle && broadcastBody) {
    next.lastEvent = { type: "NEW_ACTIVITY", title: broadcastTitle, body: broadcastBody, ts: Date.now() };
  }
  window.localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("dw:demo-updated", { detail: next }));
  try {
    const bc = new BroadcastChannel(DEMO_CHANNEL_NAME);
    bc.postMessage({ type: "STATE_UPDATED", title: broadcastTitle, body: broadcastBody });
    bc.close();
  } catch {
    // BroadcastChannel optional
  }
}

export function resetDemoState() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(DEMO_STORE_KEY);
  window.localStorage.removeItem(DEMO_USERS_KEY);
  const fresh = getDefaultDemoState();
  window.dispatchEvent(new CustomEvent("dw:demo-updated", { detail: fresh }));
}
