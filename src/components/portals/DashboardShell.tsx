"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  Search,
  X,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { TempleShikharLogo } from "@/components/ornaments/SacredOrnaments";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode } from "@/lib/demo/config";
import { demoSignOutAction } from "@/app/actions/demo-auth";
import { DEMO_CHANNEL_NAME, DEMO_STORE_KEY } from "@/lib/demo/store";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export function DashboardShell({
  roleLabel,
  userName,
  userEmail,
  navItems,
  children,
}: {
  roleLabel: "Admin Portal" | "Staff Portal" | "Pilgrim Account";
  userName: string;
  userEmail: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState(2);

  // Subscribe to Demo BroadcastChannel/Storage OR Supabase Realtime
  useEffect(() => {
    if (isDemoMode()) {
      let bc: BroadcastChannel | null = null;
      try {
        bc = new BroadcastChannel(DEMO_CHANNEL_NAME);
        bc.onmessage = (ev) => {
          if (roleLabel !== "Pilgrim Account" && ev.data?.title) {
            setUnreadCount((c) => c + 1);
            toast.success(ev.data.title, { description: ev.data.body });
          }
        };
      } catch {
        // BroadcastChannel unsupported
      }

      const onStorage = (ev: StorageEvent) => {
        if (ev.key === DEMO_STORE_KEY && ev.newValue && roleLabel !== "Pilgrim Account") {
          try {
            const parsed = JSON.parse(ev.newValue);
            if (parsed?.lastEvent?.title) {
              setUnreadCount((c) => c + 1);
              toast.success(parsed.lastEvent.title, { description: parsed.lastEvent.body });
            }
          } catch {
            // ignore
          }
        }
      };

      window.addEventListener("storage", onStorage);
      return () => {
        bc?.close();
        window.removeEventListener("storage", onStorage);
      };
    }

    try {
      const supabase = createClient();
      if (!supabase) return;
      const channel = supabase
        .channel("portal-realtime")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "leads" },
          (payload) => {
            if (roleLabel !== "Pilgrim Account") {
              setUnreadCount((c) => c + 1);
              toast.success("New Yatra Enquiry Received", {
                description: `${payload.new?.name || "A pilgrim"} enquired about ${payload.new?.yatra_interest || "a yatra"}.`,
              });
            }
          }
        )
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "notifications" },
          () => {
            setUnreadCount((c) => c + 1);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch {
      // Realtime skipped if env not yet configured
    }
  }, [roleLabel]);

  const handleSignOut = async () => {
    if (isDemoMode()) {
      await demoSignOutAction();
    } else {
      try {
        const supabase = createClient();
        await supabase?.auth.signOut();
      } catch {
        // Ignore
      }
    }
    router.push("/login");
    router.refresh();
  };

  const SidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#EDE6DB]">
      <div>
        <div className="flex items-center justify-between border-b border-[#EDE6DB] px-4 py-4">
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            <TempleShikharLogo className="h-8 w-8 shrink-0" />
            {(!collapsed || isMobile) && (
              <div className="min-w-0">
                <p className="truncate font-serif text-lg font-bold text-[#6E1423]">Darshan Wala</p>
                <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#C9A24B]">
                  {roleLabel}
                </p>
              </div>
            )}
          </Link>

          {!isMobile ? (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[#EDE6DB] text-[#6B645C] hover:text-[#6E1423] lg:flex"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close drawer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE6DB]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="space-y-1 p-3">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#6E1423] text-white shadow-xs"
                    : "text-[#1E1B18] hover:bg-[#FBF7F0] hover:text-[#6E1423]"
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[#EDE6DB] p-3">
        <Link
          href="/"
          className="flex min-h-[40px] items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-[#6B645C] hover:bg-[#FBF7F0] hover:text-[#6E1423]"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Public Website</span>}
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex min-h-[40px] w-full items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FBF7F0] text-[#1E1B18]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">{SidebarContent(false)}</div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col pb-16 lg:pb-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#EDE6DB] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open portal navigation"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EDE6DB] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Quick search bookings, leads, yatras..."
                className="min-h-[38px] w-64 rounded-full border border-[#EDE6DB] bg-[#FBF7F0]/60 pl-9 pr-4 text-xs outline-none focus:border-[#C9A24B]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isDemoMode() && (
              <span className="hidden rounded-full border border-[#C9A24B]/60 bg-[#FBF7F0] px-3 py-1 text-[11px] font-semibold text-[#6E1423] sm:inline-flex">
                Demo Preview
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setUnreadCount(0);
                toast.info("All portal notifications marked read.");
              }}
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE6DB] bg-white text-[#6E1423]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E8731A] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 rounded-full border border-[#EDE6DB] bg-[#FBF7F0] py-1 pl-1.5 pr-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6E1423] font-serif text-sm font-bold text-[#E4CB89]">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-[#1E1B18]">{userName}</p>
                <p className="text-[10px] text-[#6B645C]">{userEmail}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="h-full w-72" onClick={(e) => e.stopPropagation()}>
            {SidebarContent(true)}
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#EDE6DB] bg-white px-2 py-1.5 lg:hidden">
        {navItems.slice(0, 4).map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-lg px-2 text-[10px] font-semibold ${
                active ? "text-[#6E1423]" : "text-[#6B645C]"
              }`}
            >
              {item.icon}
              <span className="max-w-[68px] truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
