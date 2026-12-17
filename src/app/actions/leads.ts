"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { Resend } from "resend";

const LeadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/, "Please enter a valid mobile number"),
  email: z.string().email().optional().or(z.literal("")),
  departureCity: z.string().trim().min(2).default("Pune"),
  yatraInterest: z.string().trim().min(2).default("General Yatra Enquiry"),
  travellersCount: z.coerce.number().int().min(1).max(100).default(2),
  preferredMonth: z.string().trim().optional().default("Flexible"),
  message: z.string().trim().max(1000).optional().default(""),
  source: z
    .enum(["website_form", "build_my_yatra", "whatsapp", "phone_call", "package_enquiry"])
    .default("website_form"),
});

export type LeadInput = z.input<typeof LeadSchema>;

export async function submitEnquiryLead(input: LeadInput) {
  const parsed = LeadSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: parsed.error.issues[0]?.message ?? "Invalid enquiry details.",
    };
  }

  const data = parsed.data;
  const supabase = (await createClient()) ?? createAdminClient();

  if (supabase) {
    const { error } = await supabase.from("leads").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      departure_city: data.departureCity,
      yatra_interest: data.yatraInterest,
      travellers_count: data.travellersCount,
      preferred_month: data.preferredMonth,
      message: data.message || null,
      source: data.source,
      status: "new",
    });

    if (error) {
      console.error("Failed to insert lead:", error.message);
    }
  }

  // Send optional email notification via Resend if configured
  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFICATION_EMAIL) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Darshan Wala <onboarding@resend.dev>",
        to: process.env.ADMIN_NOTIFICATION_EMAIL,
        subject: `New Yatra Enquiry: ${data.yatraInterest} — ${data.name}`,
        html: `
          <div style="font-family:sans-serif;color:#1E1B18;padding:16px;">
            <h2 style="color:#6E1423;">New Yatra Enquiry Received</h2>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Mobile:</strong> ${data.phone}</p>
            <p><strong>Departure City:</strong> ${data.departureCity}</p>
            <p><strong>Yatra of Interest:</strong> ${data.yatraInterest}</p>
            <p><strong>Travellers:</strong> ${data.travellersCount}</p>
            <p><strong>Preferred Month:</strong> ${data.preferredMonth}</p>
            ${data.message ? `<p><strong>Notes:</strong> ${data.message}</p>` : ""}
          </div>
        `,
      });
    } catch (e) {
      console.error("Resend notification skipped:", e);
    }
  }

  return {
    ok: true as const,
    lead: data,
  };
}
