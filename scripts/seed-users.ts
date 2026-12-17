import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env first.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const DEMO_USERS = [
  {
    email: "admin@darshanwala.com",
    password: "Admin@123",
    fullName: "Pravin (Admin)",
    phone: "+91 98906 71071",
    role: "admin" as const,
  },
  {
    email: "staff@darshanwala.com",
    password: "Staff@123",
    fullName: "Milind Kulkarni (Yatra Coordinator)",
    phone: "+91 98220 44556",
    role: "staff" as const,
  },
  {
    email: "customer@darshanwala.com",
    password: "Customer@123",
    fullName: "Arvind Deshmukh (Pilgrim)",
    phone: "+91 97650 88990",
    role: "customer" as const,
  },
];

async function run() {
  for (const u of DEMO_USERS) {
    const { data: existing } = await supabase.auth.admin.listUsers();
    const found = existing?.users?.find((x) => x.email === u.email);

    let userId = found?.id;
    if (!userId) {
      const { data: created, error } = await supabase.auth.admin.createUser({
        email: u.email,
        password: u.password,
        email_confirm: true,
        user_metadata: { full_name: u.fullName, phone: u.phone },
      });
      if (error) {
        console.error(`Failed creating ${u.email}:`, error.message);
        continue;
      }
      userId = created.user.id;
    }

    await supabase
      .from("profiles")
      .upsert({
        id: userId,
        full_name: u.fullName,
        email: u.email,
        phone: u.phone,
        role: u.role,
        is_active: true,
      });

    if (u.role === "staff") {
      await supabase
        .from("staff_permissions")
        .upsert({ user_id: userId }, { onConflict: "user_id" });
    }

    console.log(`Seeded ${u.role}: ${u.email} (${userId})`);
  }

  // Link sample booking and custom request to demo customer
  const { data: cust } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", "customer@darshanwala.com")
    .maybeSingle();
  const { data: staff } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", "staff@darshanwala.com")
    .maybeSingle();
  const { data: pkg } = await supabase
    .from("packages")
    .select("id, base_price, advance_amount")
    .eq("slug", "ashtavinayak-darshan-ex-pune")
    .maybeSingle();

  if (cust && pkg) {
    await supabase.from("bookings").upsert(
      {
        booking_ref: "DW-BK-2027-1001",
        customer_id: cust.id,
        package_id: pkg.id,
        assigned_staff_id: staff?.id ?? null,
        tier_name: "Deluxe",
        sharing_type: "Twin",
        travellers_count: 2,
        total_amount: pkg.base_price * 2,
        advance_amount: pkg.advance_amount * 2,
        paid_amount: pkg.advance_amount * 2,
        status: "ADVANCE_PAID",
        travel_date: "2027-02-14",
      },
      { onConflict: "booking_ref" }
    );
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
