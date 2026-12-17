import { NextResponse } from "next/server";
import { Resend } from "resend";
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
  let openFollowUps = 0;
  if (admin) {
    const { count } = await admin
      .from("follow_ups")
      .select("id", { count: "exact", head: true })
      .eq("is_completed", false);
    openFollowUps = count ?? 0;
  }

  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFICATION_EMAIL) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Darshan Wala <onboarding@resend.dev>",
      to: process.env.ADMIN_NOTIFICATION_EMAIL,
      subject: "Daily 8:00 AM IST Staff Follow-Up Digest",
      html: `<p>Good morning Pune team! There are currently <strong>${openFollowUps}</strong> pending lead follow-ups scheduled today.</p>`,
    });
  }

  return NextResponse.json({ ok: true, openFollowUps });
}
