"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { submitEnquiryLead } from "@/app/actions/leads";
import { buildWhatsAppUrl } from "@/lib/utils";
import { isDemoMode } from "@/lib/demo/config";
import { writeDemoState } from "@/lib/demo/store";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().regex(/^[+\d\s-]{8,16}$/, "Please enter a valid mobile number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  departureCity: z.string().trim().min(2),
  yatraInterest: z.string().trim().min(2),
  travellersCount: z.coerce.number().int().min(1).max(100),
  preferredMonth: z.string().trim(),
  message: z.string().trim().max(1000),
});

type ContactValues = z.infer<typeof ContactSchema>;

export function ContactFormClient() {
  const [done, setDone] = useState<ContactValues | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      departureCity: "Pune",
      yatraInterest: "General Pilgrimage Enquiry",
      travellersCount: 2,
      preferredMonth: "Flexible",
      message: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setErr(null);
    const res = await submitEnquiryLead({ ...values, source: "website_form" });
    if (!res.ok) {
      setErr(res.error);
      return;
    }
    if (isDemoMode()) {
      writeDemoState(
        (prev) => ({
          ...prev,
          leads: [
            {
              id: `l-${Date.now()}`,
              name: values.name,
              phone: values.phone,
              email: values.email || undefined,
              city: values.departureCity,
              yatra: values.yatraInterest,
              travellers: values.travellersCount,
              preferredMonth: values.preferredMonth,
              message: values.message,
              source: "website_form",
              status: "new",
              staff: "Pravin",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...prev.leads,
          ],
        }),
        "New Contact Enquiry",
        `${values.name} sent a message about ${values.yatraInterest}`
      );
    }
    setDone(values);
  };

  if (done) {
    return (
      <div className="card-sacred p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#E8731A]" />
        <h3 className="mt-4 font-serif text-3xl font-semibold text-[#6E1423]">
          Thank You, {done.name}
        </h3>
        <p className="mt-2 text-sm text-[#6B645C]">
          Your message has been logged for Pravin&apos;s Pune desk. We will reach out shortly on{" "}
          <strong>{done.phone}</strong>.
        </p>
        <a
          href={buildWhatsAppUrl(
            `Namaste Pravinji, I sent a contact enquiry on Darshan Wala for ${done.yatraInterest}. Name: ${done.name}, Travellers: ${done.travellersCount}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1E6B43] px-6 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-sacred space-y-4 p-6 sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-[#6E1423] sm:text-3xl">
        Send Us a Message
      </h3>
      {err && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Full Name *
          </label>
          <input
            {...register("name")}
            placeholder="Your full name"
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Mobile / WhatsApp *
          </label>
          <input
            {...register("phone")}
            placeholder="+91 98906 71071"
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Email (Optional)
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="you@example.com"
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Departure City
          </label>
          <input
            {...register("departureCity")}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Yatra / Temple of Interest
          </label>
          <input
            {...register("yatraInterest")}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Travellers
          </label>
          <input
            type="number"
            min={1}
            {...register("travellersCount")}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Preferred Month &amp; Special Care Notes
        </label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="Tell us if elders need wheelchair/ground rooms, Jain meals, or specific dates..."
          className="w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 p-3.5 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{isSubmitting ? "Sending..." : "Submit Enquiry"}</span>
      </button>
    </form>
  );
}
