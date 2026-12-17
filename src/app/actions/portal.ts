"use server";

import { cookies } from "next/headers";
import { revalidateTag, revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isDemoMode } from "@/lib/demo/config";
import { DEMO_COOKIE_NAME, verifyDemoSession } from "@/lib/demo/session";

async function requireRole(allowed: ("admin" | "staff" | "customer")[]) {
  if (isDemoMode()) {
    const cookieStore = await cookies();
    const demoUser = await verifyDemoSession(cookieStore.get(DEMO_COOKIE_NAME)?.value);
    if (!demoUser || !allowed.includes(demoUser.role)) {
      throw new Error("Forbidden");
    }
    return { supabase: null, userId: demoUser.id, role: demoUser.role };
  }

  const supabase = await createClient();
  if (!supabase) return { supabase: null, userId: null, role: null };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .maybeSingle();
  const role = (profile?.role || "customer") as "admin" | "staff" | "customer";
  if (profile?.is_active === false || !allowed.includes(role)) {
    throw new Error("Forbidden");
  }
  return { supabase, userId: user.id, role };
}

export async function adminSavePackage(payload: {
  id?: string;
  code: string;
  slug: string;
  title: string;
  region: string;
  durationDays: number;
  durationNights: number;
  routeLine: string;
  basePrice: number;
  overview: string;
  coverImage: string;
  seniorFriendly: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isPublished: boolean;
}) {
  await requireRole(["admin"]);
  const admin = createAdminClient();
  if (!admin) return { ok: true, mode: "preview" };

  const durationLabel =
    payload.durationNights > 0
      ? `${payload.durationDays}D/${payload.durationNights}N`
      : `${payload.durationDays} Day`;

  const record = {
    code: payload.code,
    slug: payload.slug,
    title: payload.title,
    region: payload.region,
    duration_days: payload.durationDays,
    duration_nights: payload.durationNights,
    duration_label: durationLabel,
    route_line: payload.routeLine,
    base_price: payload.basePrice,
    overview: payload.overview,
    best_season: "Oct – Mar",
    cover_image: payload.coverImage,
    senior_friendly: payload.seniorFriendly,
    is_featured: payload.isFeatured,
    is_best_seller: payload.isBestSeller,
    is_published: payload.isPublished,
  };

  if (payload.id && /^[0-9a-f-]{36}$/i.test(payload.id)) {
    const { error } = await admin.from("packages").update(record).eq("id", payload.id);
    if (error) return { ok: false, error: error.message };
  } else {
    const { data: existing } = await admin
      .from("packages")
      .select("id")
      .eq("code", payload.code)
      .maybeSingle();
    if (existing) {
      const { error } = await admin.from("packages").update(record).eq("id", existing.id);
      if (error) return { ok: false, error: error.message };
    } else {
      const { error } = await admin.from("packages").insert(record);
      if (error) return { ok: false, error: error.message };
    }
  }

  revalidateTag("packages");
  revalidatePath("/yatras");
  revalidatePath(`/yatras/${payload.slug}`);
  revalidatePath("/");
  return { ok: true };
}

export async function adminSaveHeroSlide(payload: {
  id?: string;
  pageKey: string;
  headline: string;
  accentWord: string;
  subline: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  await requireRole(["admin"]);
  const admin = createAdminClient();
  if (!admin) return { ok: true, mode: "preview" };

  if (payload.id && /^[0-9a-f-]{36}$/i.test(payload.id)) {
    const { error } = await admin
      .from("hero_slides")
      .update({
        headline: payload.headline,
        accent_word: payload.accentWord,
        subline: payload.subline,
        cta_label: payload.ctaLabel,
        cta_href: payload.ctaHref,
      })
      .eq("id", payload.id);
    if (error) return { ok: false, error: error.message };
  } else {
    const { data: firstSlide } = await admin
      .from("hero_slides")
      .select("id")
      .eq("page_key", payload.pageKey)
      .order("sort_order", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (firstSlide) {
      const { error } = await admin
        .from("hero_slides")
        .update({
          headline: payload.headline,
          accent_word: payload.accentWord,
          subline: payload.subline,
          cta_label: payload.ctaLabel,
          cta_href: payload.ctaHref,
        })
        .eq("id", firstSlide.id);
      if (error) return { ok: false, error: error.message };
    }
  }

  revalidatePath("/");
  revalidatePath("/yatras");
  return { ok: true };
}

export async function adminCreateStaffUser(input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}) {
  await requireRole(["admin"]);
  const admin = createAdminClient();
  if (!admin) return { ok: true, mode: "preview" };

  const { data, error } = await admin.auth.admin.createUser({
    email: input.email.trim(),
    password: input.password,
    email_confirm: true,
    user_metadata: { full_name: input.fullName, phone: input.phone },
  });
  if (error) return { ok: false, error: error.message };

  await admin.from("profiles").upsert({
    id: data.user.id,
    full_name: input.fullName,
    email: input.email.trim(),
    phone: input.phone,
    role: "staff",
    is_active: true,
  });

  await admin.from("staff_permissions").upsert({ user_id: data.user.id });
  revalidatePath("/admin");
  return { ok: true, userId: data.user.id };
}

export async function portalUpdateLeadStatus(leadId: string, status: string) {
  const { supabase } = await requireRole(["admin", "staff"]);
  if (!supabase) return { ok: true };
  const { error } = await supabase.from("leads").update({ status }).eq("id", leadId);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin");
  revalidatePath("/staff");
  return { ok: true };
}

export async function portalCreateQuotation(input: {
  requestId: string;
  title: string;
  summary: string;
  totalAmount: number;
  perPersonPrice: number;
  items: { label: string; quantity: number; unitPrice: number }[];
}) {
  const { supabase, userId } = await requireRole(["admin", "staff"]);
  if (!supabase) return { ok: true, quoteNumber: `DW-QT-${Math.floor(1000 + Math.random() * 9000)}` };

  const quoteNumber = `DW-QT-${Math.floor(1000 + Math.random() * 9000)}`;
  const { data: quote, error } = await supabase
    .from("quotations")
    .insert({
      quote_number: quoteNumber,
      request_id: input.requestId,
      title: input.title,
      summary: input.summary,
      total_amount: input.totalAmount,
      per_person_price: input.perPersonPrice,
      status: "sent",
      approved_by_admin: true,
      created_by: userId,
    })
    .select("id")
    .single();

  if (error) return { ok: false, error: error.message };

  if (input.items.length > 0) {
    await supabase.from("quotation_items").insert(
      input.items.map((item) => ({
        quotation_id: quote.id,
        label: item.label,
        quantity: item.quantity,
        unit_price: item.unitPrice,
        total_price: item.quantity * item.unitPrice,
      }))
    );
  }

  await supabase
    .from("custom_yatra_requests")
    .update({ status: "quoted" })
    .eq("id", input.requestId);

  revalidatePath("/admin");
  revalidatePath("/staff");
  revalidatePath("/account");
  return { ok: true, quoteNumber };
}

export async function customerRespondToQuotation(
  quotationId: string,
  requestId: string,
  action: "accepted" | "revision_requested",
  notes?: string
) {
  const { supabase } = await requireRole(["customer", "admin"]);
  if (!supabase) return { ok: true };

  await supabase
    .from("quotations")
    .update({ status: action, customer_notes: notes || null })
    .eq("id", quotationId);

  await supabase
    .from("custom_yatra_requests")
    .update({ status: action === "accepted" ? "accepted" : "changes_requested" })
    .eq("id", requestId);

  revalidatePath("/account");
  revalidatePath("/admin");
  return { ok: true };
}

export async function customerSaveTraveller(input: {
  fullName: string;
  age: number;
  gender: string;
  relation: string;
  idType: string;
  idNumber: string;
  medicalNotes: string;
  wheelchairNeeded: boolean;
}) {
  const { supabase, userId } = await requireRole(["customer", "admin"]);
  if (!supabase || !userId) return { ok: true };

  const { error } = await supabase.from("travellers").insert({
    user_id: userId,
    full_name: input.fullName,
    age: input.age,
    gender: input.gender,
    relation: input.relation,
    id_type: input.idType,
    id_number: input.idNumber,
    medical_notes: input.medicalNotes,
    wheelchair_needed: input.wheelchairNeeded,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/account");
  return { ok: true };
}

export async function customerCreateTicket(subject: string, message: string) {
  const { supabase, userId } = await requireRole(["customer", "admin"]);
  if (!supabase || !userId) return { ok: true };
  const { error } = await supabase
    .from("support_tickets")
    .insert({ user_id: userId, subject, message });
  if (error) return { ok: false, error: error.message };
  revalidatePath("/account");
  return { ok: true };
}
