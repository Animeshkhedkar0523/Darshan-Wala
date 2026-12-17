import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPackageBySlug } from "@/data/packages";

const OrderBodySchema = z.object({
  packageSlug: z.string().min(1),
  departureId: z.string().optional(),
  tierName: z.string().default("Standard"),
  sharingType: z.string().default("Twin"),
  travellersCount: z.number().int().min(1).max(30),
  paymentMode: z.enum(["advance", "full", "balance"]).default("advance"),
  couponCode: z.string().optional(),
  customerName: z.string().min(2),
  customerPhone: z.string().min(8),
  customerEmail: z.string().email().optional().or(z.literal("")),
  travellers: z
    .array(
      z.object({
        fullName: z.string().min(2),
        age: z.number().int().min(0).max(120),
        gender: z.string(),
        medicalNotes: z.string().optional(),
        wheelchairNeeded: z.boolean().optional(),
      })
    )
    .default([]),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = OrderBodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid booking payload" },
        { status: 400 }
      );
    }

    const body = parsed.data;
    const pkg = getPackageBySlug(body.packageSlug);
    if (!pkg) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }

    const tier = pkg.tiers.find((t) => t.name === body.tierName) ?? pkg.tiers[0];
    const perPerson =
      body.sharingType.toLowerCase() === "triple"
        ? tier.triplePrice
        : body.sharingType.toLowerCase() === "quad"
          ? tier.quadPrice
          : tier.twinPrice;

    let discount = 0;
    if (body.couponCode?.toUpperCase() === "SHRADDHA500") discount = 500;
    if (body.couponCode?.toUpperCase() === "PARIVAR1500" && body.travellersCount >= 4) {
      discount = 1500;
    }

    const totalAmount = Math.max(0, perPerson * body.travellersCount - discount);
    const advanceAmount = pkg.advanceAmount * body.travellersCount;
    const payableAmount = body.paymentMode === "full" ? totalAmount : advanceAmount;

    const bookingRef = `DW-BK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      return NextResponse.json({
        orderId: `order_demo_${Date.now()}`,
        amount: payableAmount * 100,
        currency: "INR",
        bookingRef,
        holdId: `hold_demo_${Date.now()}`,
        mode: "demo_simulation",
      });
    }

    // Hold seats atomically when Supabase is configured
    const supabase = await createClient();
    const admin = createAdminClient();
    let holdId: string | null = null;

    if (supabase && admin) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (body.departureId && body.departureId !== "custom" && user) {
        const { data: held } = await admin.rpc("check_and_hold_seats", {
          p_departure_id: body.departureId,
          p_user_id: user.id,
          p_seats: body.travellersCount,
        });
        holdId = held as string | null;
      }

      if (user) {
        const { data: dbPkg } = await admin
          .from("packages")
          .select("id")
          .eq("slug", pkg.slug)
          .maybeSingle();

        if (dbPkg) {
          const { data: booking } = await admin
            .from("bookings")
            .insert({
              booking_ref: bookingRef,
              customer_id: user.id,
              package_id: dbPkg.id,
              tier_name: body.tierName,
              sharing_type: body.sharingType,
              travellers_count: body.travellersCount,
              total_amount: totalAmount,
              discount_amount: discount,
              advance_amount: advanceAmount,
              paid_amount: 0,
              status: "PENDING",
            })
            .select("id")
            .single();

          if (booking && body.travellers.length > 0) {
            await admin.from("booking_travellers").insert(
              body.travellers.map((t) => ({
                booking_id: booking.id,
                full_name: t.fullName,
                age: t.age,
                gender: t.gender,
                medical_notes: t.medicalNotes || null,
                wheelchair_needed: t.wheelchairNeeded || false,
              }))
            );
          }
        }
      }
    }

    // Create Razorpay Order if real test/live keys are configured
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret && !keyId.includes("placeholder")) {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const order = await razorpay.orders.create({
        amount: payableAmount * 100,
        currency: "INR",
        receipt: bookingRef,
        notes: { packageSlug: pkg.slug, bookingRef },
      });
      return NextResponse.json({
        orderId: order.id,
        amount: payableAmount * 100,
        currency: "INR",
        bookingRef,
        holdId,
        mode: "razorpay",
      });
    }

    return NextResponse.json({
      orderId: `order_demo_${Date.now()}`,
      amount: payableAmount * 100,
      currency: "INR",
      bookingRef,
      holdId,
      mode: "test_simulation",
    });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json({ error: "Could not initialize booking order." }, { status: 500 });
  }
}
