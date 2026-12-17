import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo/config";
import { DEMO_COOKIE_NAME, verifyDemoSession } from "@/lib/demo/session";

export interface PortalUserContext {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: "admin" | "staff" | "customer";
  isConfigured: boolean;
  isDemo: boolean;
}

export async function getPortalUserContext(
  fallbackRole: "admin" | "staff" | "customer"
): Promise<PortalUserContext> {
  if (isDemoMode()) {
    const cookieStore = await cookies();
    const token = cookieStore.get(DEMO_COOKIE_NAME)?.value;
    const demoUser = await verifyDemoSession(token);
    if (demoUser) {
      return {
        ...demoUser,
        isConfigured: true,
        isDemo: true,
      };
    }
  }

  try {
    const supabase = await createClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, phone, role, email")
          .eq("id", user.id)
          .maybeSingle();

        return {
          id: user.id,
          email: profile?.email || user.email || "",
          fullName: profile?.full_name || "Darshan Wala Member",
          phone: profile?.phone || "+91 98906 71071",
          role: (profile?.role as "admin" | "staff" | "customer") || fallbackRole,
          isConfigured: true,
          isDemo: false,
        };
      }
    }
  } catch {
    // Fallback preview
  }

  const fallbackUsers = {
    admin: {
      id: "demo-admin-001",
      email: "admin@darshanwala.com",
      fullName: "Pravin (Admin)",
      phone: "+91 98906 71071",
      role: "admin" as const,
      isConfigured: false,
      isDemo: isDemoMode(),
    },
    staff: {
      id: "demo-staff-001",
      email: "staff@darshanwala.com",
      fullName: "Milind Kulkarni (Coordinator)",
      phone: "+91 98220 44556",
      role: "staff" as const,
      isConfigured: false,
      isDemo: isDemoMode(),
    },
    customer: {
      id: "demo-customer-001",
      email: "customer@darshanwala.com",
      fullName: "Arvind Deshmukh (Pilgrim)",
      phone: "+91 97650 88990",
      role: "customer" as const,
      isConfigured: false,
      isDemo: isDemoMode(),
    },
  };

  return fallbackUsers[fallbackRole];
}
