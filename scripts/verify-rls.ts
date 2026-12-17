import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env first.");
  process.exit(1);
}

async function verify() {
  // 1. Anon client: should read published packages, MUST NOT read bookings or site_settings(private)
  const anon = createClient(url!, anonKey!);
  const { data: pubPkgs } = await anon.from("packages").select("code").limit(3);
  const { data: anonBookings } = await anon.from("bookings").select("booking_ref").limit(5);
  console.log("Anon packages visible:", pubPkgs?.length ?? 0);
  console.log("Anon bookings visible (expected 0):", anonBookings?.length ?? 0);

  // 2. Customer client: sees own bookings only, NOT leads or other customers
  const customerClient = createClient(url!, anonKey!);
  await customerClient.auth.signInWithPassword({
    email: "customer@darshanwala.com",
    password: "Customer@123",
  });
  const { data: custLeads } = await customerClient.from("leads").select("id");
  const { data: custBookings } = await customerClient.from("bookings").select("booking_ref");
  console.log("Customer leads visible (expected 0):", custLeads?.length ?? 0);
  console.log("Customer own bookings visible:", custBookings?.length ?? 0);

  // 3. Staff client: sees leads, CANNOT see site_settings private gst_config
  const staffClient = createClient(url!, anonKey!);
  await staffClient.auth.signInWithPassword({
    email: "staff@darshanwala.com",
    password: "Staff@123",
  });
  const { data: staffLeads } = await staffClient.from("leads").select("id");
  const { data: staffPrivateSettings } = await staffClient
    .from("site_settings")
    .select("key")
    .eq("is_public", false);
  console.log("Staff leads visible:", staffLeads?.length ?? 0);
  console.log("Staff private settings visible (expected 0):", staffPrivateSettings?.length ?? 0);

  // 4. Admin client: full access
  const adminClient = createClient(url!, anonKey!);
  await adminClient.auth.signInWithPassword({
    email: "admin@darshanwala.com",
    password: "Admin@123",
  });
  const { data: adminSettings } = await adminClient
    .from("site_settings")
    .select("key")
    .eq("is_public", false);
  console.log("Admin private settings visible (expected >=1):", adminSettings?.length ?? 0);
}

verify().catch((e) => {
  console.error(e);
  process.exit(1);
});
