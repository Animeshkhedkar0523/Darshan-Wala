"use client";

import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Sparkles,
  BookOpenCheck,
  CalendarDays,
  CheckSquare,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/portals/DashboardShell";
import { portalCreateQuotation, portalUpdateLeadStatus } from "@/app/actions/portal";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import { isDemoMode } from "@/lib/demo/config";
import { readDemoState, writeDemoState } from "@/lib/demo/store";
import type { DepartureData } from "@/types/yatra";

export function StaffPortalClient({
  activeTab,
  userName,
  userEmail,
  departures,
}: {
  activeTab: string;
  userName: string;
  userEmail: string;
  departures: DepartureData[];
}) {
  const [leads, setLeads] = useState([
    { id: "sl-1", name: "Deshmukh Parivar", phone: "+91 98220 11223", yatra: "Char Dham Yatra", status: "new", note: "4 elders, prefers helicopter option at Kedarnath", followUp: "Today, 5:00 PM" },
    { id: "sl-2", name: "Smt. Kulkarni & Group", phone: "+91 98500 33445", yatra: "Ashtavinayak Darshan", status: "contacted", note: "8 senior ladies from Kothrud, Pune", followUp: "Tomorrow, 11:00 AM" },
  ]);
  const [noteInput, setNoteInput] = useState<Record<string, string>>({});
  const [manifest, setManifest] = useState([
    { id: "m-1", name: "Shri Arvind Deshmukh", age: 71, room: "Room 104 (Ground Floor)", idVerified: true, medical: "Mild knee pain — battery cart requested" },
    { id: "m-2", name: "Smt. Sunanda Deshmukh", age: 67, room: "Room 104 (Ground Floor)", idVerified: false, medical: "Low-spice satvik meal" },
  ]);
  const [tasks, setTasks] = useState([
    { id: "t-1", title: "Call Deshmukh Parivar with Char Dham helicopter availability", done: false },
    { id: "t-2", title: "Verify Aadhaar ID for Smt. Sunanda Deshmukh before Feb 14 batch", done: false },
    { id: "t-3", title: "Confirm ground-floor rooms at Junnar hotel for Ashtavinayak batch", done: true },
  ]);

  useEffect(() => {
    if (!isDemoMode()) return;
    const sync = () => {
      const st = readDemoState();
      if (st.leads.length > 0) {
        setLeads(
          st.leads.slice(0, 8).map((l) => ({
            id: l.id,
            name: l.name,
            phone: l.phone,
            yatra: l.yatra,
            status: l.status,
            note: l.message || `${l.travellers} travellers from ${l.city}`,
            followUp: "Scheduled today",
          }))
        );
      }
      if (st.travellers.length > 0) {
        setManifest(
          st.travellers.map((t, i) => ({
            id: t.id,
            name: t.fullName,
            age: t.age,
            room: `Room 10${i + 4} (Ground Floor)`,
            idVerified: Boolean(t.docFileName),
            medical: t.medicalNotes || "Standard pure-veg meal",
          }))
        );
      }
    };
    sync();
    window.addEventListener("dw:demo-updated", sync);
    return () => window.removeEventListener("dw:demo-updated", sync);
  }, []);

  const navItems = [
    { label: "My Desk", href: "/staff", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Assigned Leads", href: "/staff/leads", icon: <Users className="h-4 w-4" /> },
    { label: "Quotations", href: "/staff/quotations", icon: <Sparkles className="h-4 w-4" /> },
    { label: "Bookings", href: "/staff/bookings", icon: <BookOpenCheck className="h-4 w-4" /> },
    { label: "Manifest & IDs", href: "/staff/departures", icon: <CalendarDays className="h-4 w-4" /> },
    { label: "Tasks & Notes", href: "/staff/tasks", icon: <CheckSquare className="h-4 w-4" /> },
  ];

  return (
    <DashboardShell
      roleLabel="Staff Portal"
      userName={userName}
      userEmail={userEmail}
      navItems={navItems}
    >
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
              Coordinator Desk · {userName}
            </h1>
            <p className="text-sm text-[#6B645C]">
              Manage your assigned Pune devotee leads, custom quotations, and departure manifests.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card-sacred p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                My Assigned Leads
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-[#6E1423]">{leads.length}</p>
            </div>
            <div className="card-sacred p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Pending Follow-Ups
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-[#E8731A]">
                {tasks.filter((t) => !t.done).length}
              </p>
            </div>
            <div className="card-sacred p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                Departures I Manage
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-[#6E1423]">4</p>
            </div>
          </div>

          <div className="card-sacred p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#6E1423]">
              Today&apos;s Follow-Ups
            </h2>
            <div className="mt-4 space-y-3">
              {leads.map((l) => (
                <div key={l.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 p-4">
                  <div>
                    <p className="font-semibold text-[#1E1B18]">{l.name} — {l.yatra}</p>
                    <p className="text-xs text-[#6B645C]">{l.note} · Due: {l.followUp}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${l.phone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#6E1423] px-3.5 text-xs font-semibold text-[#6E1423]"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <a
                      href={buildWhatsAppUrl(`Namaste ${l.name}, following up from Darshan Wala Pune regarding ${l.yatra}.`, l.phone.replace(/[^\d]/g, ""))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#1E6B43] px-3.5 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "leads" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">My Assigned Leads</h1>
          {leads.map((l) => (
            <div key={l.id} className="card-sacred space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold">{l.name}</h3>
                  <p className="text-xs text-[#6B645C]">{l.phone} · {l.yatra}</p>
                </div>
                <select
                  value={l.status}
                  onChange={async (e) => {
                    const s = e.target.value;
                    setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, status: s } : x)));
                    if (isDemoMode()) {
                      writeDemoState((prev) => ({
                        ...prev,
                        leads: prev.leads.map((x) => (x.id === l.id ? { ...x, status: s } : x)),
                      }));
                    }
                    await portalUpdateLeadStatus(l.id, s);
                    toast.success("Lead status updated.");
                  }}
                  className="min-h-[38px] rounded-xl border border-[#EDE6DB] px-3 text-xs font-semibold"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="quote_sent">Quote Sent</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="won">Won</option>
                </select>
              </div>
              <p className="text-xs text-[#1E1B18] bg-[#FBF7F0] p-3 rounded-xl">{l.note}</p>
              <div className="flex gap-2">
                <input
                  value={noteInput[l.id] || ""}
                  onChange={(e) => setNoteInput({ ...noteInput, [l.id]: e.target.value })}
                  placeholder="Add call note..."
                  className="min-h-[38px] flex-1 rounded-xl border border-[#EDE6DB] px-3 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    const txt = noteInput[l.id];
                    if (!txt?.trim()) return;
                    setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, note: txt } : x)));
                    setNoteInput({ ...noteInput, [l.id]: "" });
                    toast.success("Call note saved.");
                  }}
                  className="min-h-[38px] rounded-full bg-[#6E1423] px-4 text-xs font-semibold text-white"
                >
                  Save Note
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "quotations" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Create Custom Quote</h1>
          <div className="card-sacred max-w-xl space-y-3 p-6">
            <p className="text-xs text-[#6B645C]">
              Prepare a quotation for Custom Request <strong>DW-CY-1042</strong> (2 Seniors · Kashi–Ayodhya).
            </p>
            <button
              type="button"
              onClick={async () => {
                const res = await portalCreateQuotation({
                  requestId: "cr-1",
                  title: "Kashi–Ayodhya Senior Comfort Package",
                  summary: "Includes flight, wheelchair/battery cart & pure-veg Maharashtrian meals.",
                  totalAmount: 58000,
                  perPersonPrice: 29000,
                  items: [{ label: "6D/5N 4-Star Comfort Yatra", quantity: 2, unitPrice: 29000 }],
                });
                if (res.ok) toast.success(`Quotation ${res.quoteNumber} created.`);
              }}
              className="min-h-[44px] rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
            >
              Generate &amp; Send Quote (₹58,000)
            </button>
          </div>
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Assigned Bookings (View &amp; Payment Collection)
          </h1>
          <div className="card-sacred p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#C9A24B]">DW-BK-2027-1001</p>
                <p className="font-serif text-xl font-semibold">Arvind Deshmukh · Ashtavinayak Darshan</p>
                <p className="text-xs text-[#6B645C]">Total: {formatINR(9998)} · Paid: {formatINR(3000)}</p>
              </div>
              <button
                type="button"
                onClick={() => toast.success("Recorded balance UPI payment of ₹6,998")}
                className="min-h-[40px] rounded-full bg-[#E8731A] px-4 text-xs font-semibold text-white"
              >
                Record Balance UPI Payment
              </button>
            </div>
            <p className="text-[11px] text-[#6B645C]">
              Note: Refunds and record deletions are restricted to Admin.
            </p>
          </div>
        </div>
      )}

      {activeTab === "departures" && (
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">
            Departure Manifest, Room Allocation &amp; ID Verification
          </h1>
          <p className="text-xs text-[#6B645C]">
            Active batch: {departures[0]?.packageTitle} ({departures[0]?.departureDate} ex-Pune)
          </p>
          <div className="space-y-3">
            {manifest.map((m) => (
              <div key={m.id} className="card-sacred flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-serif text-xl font-semibold">{m.name} ({m.age} yrs)</p>
                  <p className="text-xs text-[#6E1423] font-medium">{m.room}</p>
                  <p className="text-xs text-[#6B645C]">Medical / Diet: {m.medical}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setManifest((prev) =>
                      prev.map((x) => (x.id === m.id ? { ...x, idVerified: !x.idVerified } : x))
                    );
                    toast.success(`ID verification updated for ${m.name}`);
                  }}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold ${
                    m.idVerified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {m.idVerified ? "ID Verified" : "Verify Aadhaar / ID"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "tasks" && (
        <div className="space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#6E1423]">Staff Tasks &amp; Notes</h1>
          <div className="space-y-2.5">
            {tasks.map((t) => (
              <label key={t.id} className="card-sacred flex cursor-pointer items-center gap-3 p-4">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() =>
                    setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))
                  }
                  className="h-4 w-4 accent-[#E8731A]"
                />
                <span className={`text-sm ${t.done ? "line-through text-[#6B645C]" : "font-medium"}`}>
                  {t.title}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
