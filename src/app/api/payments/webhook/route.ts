import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (webhookSecret) {
      const expected = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");
      if (signature !== expected) {
        return NextResponse.json({ error: "Invalid Razorpay signature" }, { status: 401 });
      }
    }

    const event = JSON.parse(rawBody);
    if (event.event === "payment.captured" || event.event === "order.paid") {
      const paymentEntity = event.payload?.payment?.entity;
      const bookingRef = paymentEntity?.notes?.bookingRef || event.payload?.order?.entity?.receipt;
      const paidInr = Math.round((paymentEntity?.amount || 0) / 100);

      const admin = createAdminClient();
      if (admin && bookingRef) {
        const { data: booking } = await admin
          .from("bookings")
          .select("id, total_amount, paid_amount, customer_id, departure_id, travellers_count")
          .eq("booking_ref", bookingRef)
          .maybeSingle();

        if (booking) {
          const newPaid = (booking.paid_amount || 0) + paidInr;
          const nextStatus = newPaid >= booking.total_amount ? "CONFIRMED" : "ADVANCE_PAID";

          await admin.from("payments").insert({
            booking_id: booking.id,
            amount: paidInr,
            method: "RAZORPAY",
            status: "PAID",
            razorpay_order_id: paymentEntity?.order_id,
            razorpay_payment_id: paymentEntity?.id,
            paid_at: new Date().toISOString(),
          });

          await admin
            .from("bookings")
            .update({ paid_amount: newPaid, status: nextStatus })
            .eq("id", booking.id);

          if (booking.departure_id) {
            const { data: dep } = await admin
              .from("departures")
              .select("booked_seats, total_seats")
              .eq("id", booking.departure_id)
              .maybeSingle();
            if (dep) {
              const updatedBooked = Math.min(
                dep.total_seats,
                (dep.booked_seats || 0) + (booking.travellers_count || 1)
              );
              await admin
                .from("departures")
                .update({
                  booked_seats: updatedBooked,
                  status: updatedBooked >= dep.total_seats ? "FULL" : updatedBooked >= dep.total_seats - 6 ? "FILLING_FAST" : "OPEN",
                })
                .eq("id", booking.departure_id);
            }
            await admin
              .from("seat_holds")
              .delete()
              .eq("departure_id", booking.departure_id)
              .eq("user_id", booking.customer_id);
          }

          if (process.env.RESEND_API_KEY && paymentEntity?.email) {
            const resend = new Resend(process.env.RESEND_API_KEY);
            await resend.emails.send({
              from: "Darshan Wala <onboarding@resend.dev>",
              to: paymentEntity.email,
              subject: `Payment Receipt & Booking Confirmation (${bookingRef})`,
              html: `<p>Namaste! We received ₹${paidInr.toLocaleString("en-IN")} for booking <strong>${bookingRef}</strong>. Har Yatra, Shraddha Se — Pravin & Darshan Wala Pune.</p>`,
            });
          }
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 400 });
  }
}
