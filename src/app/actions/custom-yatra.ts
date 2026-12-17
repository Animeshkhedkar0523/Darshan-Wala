"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { Resend } from "resend";

const CustomYatraSchema = z.object({
  contactName: z.string().trim().min(2, "Please enter your name"),
  contactPhone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/, "Please enter a valid mobile number"),
  contactEmail: z.string().email().optional().or(z.literal("")),
  selectedCircuits: z.array(z.string()).default([]),
  selectedTemples: z.array(z.string()).default([]),
  durationDays: z.coerce.number().int().min(1).max(30),
  budgetPerPerson: z.coerce.number().int().min(1500).max(500000),
  budgetFlexible: z.boolean().default(true),
  adultsCount: z.coerce.number().int().min(1).max(100),
  seniorsCount: z.coerce.number().int().min(0).max(100),
  childrenCount: z.coerce.number().int().min(0).max(100),
  departureCity: z.string().trim().min(2),
  travelMode: z.string().trim().min(2),
  startDate: z.string().optional().default(""),
  dateFlexible: z.boolean().default(true),
  stayTier: z.string().trim().min(2),
  mealPreference: z.string().trim().min(2),
  mealPlan: z.string().trim().min(2),
  specialCare: z.array(z.string()).default([]),
  notes: z.string().max(1500).optional().default(""),
  estimatedMin: z.coerce.number().int().min(0),
  estimatedMax: z.coerce.number().int().min(0),
});

export type CustomYatraInput = z.infer<typeof CustomYatraSchema>;

export async function submitCustomYatraRequest(input: CustomYatraInput) {
  const parsed = CustomYatraSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: parsed.error.issues[0]?.message ?? "Please complete all required fields.",
    };
  }

  const d = parsed.data;
  const referenceNumber = `DW-CY-${Math.floor(1000 + Math.random() * 9000)}`;
  const supabase = (await createClient()) ?? createAdminClient();

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));

    const interestLabel =
      d.selectedCircuits.length > 0
        ? d.selectedCircuits.join(", ")
        : d.selectedTemples.slice(0, 3).join(", ") || "Custom Pilgrimage";

    const totalTravellers = d.adultsCount + d.seniorsCount + d.childrenCount;

    const { data: leadRow } = await supabase
      .from("leads")
      .insert({
        name: d.contactName,
        phone: d.contactPhone,
        email: d.contactEmail || null,
        departure_city: d.departureCity,
        yatra_interest: `Custom (${d.durationDays}D): ${interestLabel}`,
        travellers_count: totalTravellers,
        preferred_month: d.startDate || "Flexible",
        message: d.notes || `Special care: ${d.specialCare.join(", ") || "None"}`,
        source: "build_my_yatra",
        status: "new",
      })
      .select("id")
      .maybeSingle();

    await supabase.from("custom_yatra_requests").insert({
      reference_number: referenceNumber,
      user_id: user?.id ?? null,
      lead_id: leadRow?.id ?? null,
      contact_name: d.contactName,
      contact_phone: d.contactPhone,
      contact_email: d.contactEmail || null,
      selected_circuits: d.selectedCircuits,
      selected_temples: d.selectedTemples,
      duration_days: d.durationDays,
      budget_per_person: d.budgetPerPerson,
      budget_flexible: d.budgetFlexible,
      adults_count: d.adultsCount,
      seniors_count: d.seniorsCount,
      children_count: d.childrenCount,
      departure_city: d.departureCity,
      travel_mode: d.travelMode,
      start_date: d.startDate || null,
      date_flexible: d.dateFlexible,
      stay_tier: d.stayTier,
      meal_preference: d.mealPreference,
      meal_plan: d.mealPlan,
      special_care: d.specialCare,
      notes: d.notes || null,
      estimated_min: d.estimatedMin,
      estimated_max: d.estimatedMax,
      status: "submitted",
    });
  }

  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFICATION_EMAIL) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Darshan Wala <onboarding@resend.dev>",
        to: process.env.ADMIN_NOTIFICATION_EMAIL,
        subject: `New Custom Yatra Request ${referenceNumber} — ${d.contactName}`,
        html: `
          <div style="font-family:sans-serif;padding:16px;color:#1E1B18;">
            <h2 style="color:#6E1423;">Build My Yatra Request (${referenceNumber})</h2>
            <p><strong>Customer:</strong> ${d.contactName} (${d.contactPhone})</p>
            <p><strong>Circuits:</strong> ${d.selectedCircuits.join(", ") || "Custom Temples"}</p>
            <p><strong>Temples:</strong> ${d.selectedTemples.join(", ") || "Circuit Defaults"}</p>
            <p><strong>Duration:</strong> ${d.durationDays} Days · <strong>Departure:</strong> ${d.departureCity} (${d.travelMode})</p>
            <p><strong>Travellers:</strong> ${d.adultsCount} Adults, ${d.seniorsCount} Seniors 60+, ${d.childrenCount} Children</p>
            <p><strong>Stay &amp; Food:</strong> ${d.stayTier} · ${d.mealPreference} (${d.mealPlan})</p>
            <p><strong>Live Estimate:</strong> ₹${d.estimatedMin.toLocaleString("en-IN")} – ₹${d.estimatedMax.toLocaleString("en-IN")} per person</p>
          </div>
        `,
      });
    } catch (e) {
      console.error("Resend custom yatra notification skipped:", e);
    }
  }

  return { ok: true as const, referenceNumber };
}
