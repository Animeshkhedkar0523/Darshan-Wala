import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isDemoMode } from "@/lib/demo/config";

export async function GET(req: Request) {
  if (isDemoMode()) {
    return NextResponse.json({ ok: true, message: "demo mode – skipped" });
  }

  const secret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  let remindersSent = 0;
  if (admin) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    const iso = targetDate.toISOString().slice(0, 10);
    const { data } = await admin
      .from("bookings")
      .select("booking_ref")
      .eq("travel_date", iso)
      .in("status", ["ADVANCE_PAID", "CONFIRMED"]);
    remindersSent = data?.length ?? 0;
  }

  return NextResponse.json({ ok: true, remindersSent });
}
