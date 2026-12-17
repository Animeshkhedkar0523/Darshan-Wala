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
  if (!admin) return NextResponse.json({ released: 0, mode: "unconfigured" });

  const { data } = await admin.rpc("release_expired_seat_holds");
  return NextResponse.json({ released: data ?? 0 });
}
