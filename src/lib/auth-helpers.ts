import { createClient } from "@/lib/supabase/server";

export interface PortalUserContext {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: "admin" | "staff" | "customer";
  isConfigured: boolean;
}

export async function getPortalUserContext(
  fallbackRole: "admin" | "staff" | "customer"
): Promise<PortalUserContext> {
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
        };
      }
    }
  } catch {
    // Fallback preview if env not configured yet
  }

  const fallbackUsers = {
    admin: {
      id: "demo-admin",
      email: "admin@darshanwala.com",
      fullName: "Pravin (Admin)",
      phone: "+91 98906 71071",
      role: "admin" as const,
      isConfigured: false,
    },
    staff: {
      id: "demo-staff",
      email: "staff@darshanwala.com",
      fullName: "Milind Kulkarni (Coordinator)",
      phone: "+91 98220 44556",
      role: "staff" as const,
      isConfigured: false,
    },
    customer: {
      id: "demo-customer",
      email: "customer@darshanwala.com",
      fullName: "Arvind Deshmukh (Pilgrim)",
      phone: "+91 97650 88990",
      role: "customer" as const,
      isConfigured: false,
    },
  };

  return fallbackUsers[fallbackRole];
}
