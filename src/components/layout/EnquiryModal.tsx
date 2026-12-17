"use client";

import React, { createContext, useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, CheckCircle2, MessageCircle, Phone, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";
import { submitEnquiryLead } from "@/app/actions/leads";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { isDemoMode } from "@/lib/demo/config";
import { writeDemoState } from "@/lib/demo/store";

const EnquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/, "Please enter a valid 10-digit mobile number"),
  departureCity: z.string().trim().min(2, "Please select departure city"),
  yatraInterest: z.string().trim().min(2, "Please select a yatra"),
  travellersCount: z.coerce.number().int().min(1).max(60),
  preferredMonth: z.string().trim().min(2),
});

type EnquiryFormValues = z.infer<typeof EnquiryFormSchema>;

interface EnquiryContextValue {
  openEnquiry: (defaultYatra?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue>({
  openEnquiry: () => {},
});

export function useEnquiry() {
  return useContext(EnquiryContext);
}

const DEPARTURE_CITIES = [
  "Pune",
  "Mumbai",
  "Thane",
  "Nashik",
  "Nagpur",
  "Chh. Sambhajinagar",
  "Kolhapur",
  "Solapur",
  "NRI / International",
  "Other City",
];

const MONTHS = [
  "Flexible",
  "January 2027",
  "February 2027",
  "March 2027",
  "April 2027",
  "May 2027 (Char Dham)",
  "June 2027",
  "Shravan (Aug 2027)",
  "Oct–Dec 2027",
];

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<EnquiryFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(EnquiryFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      departureCity: "Pune",
      yatraInterest: "Ashtavinayak Darshan ex-Pune",
      travellersCount: 2,
      preferredMonth: "Flexible",
    },
  });

  const openEnquiry = (defaultYatra?: string) => {
    setSubmittedLead(null);
    setSubmitError(null);
    if (defaultYatra) {
      setValue("yatraInterest", defaultYatra);
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitError(null);
    const res = await submitEnquiryLead({
      ...values,
      source: "website_form",
    });
    if (!res.ok) {
      setSubmitError(res.error);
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
              city: values.departureCity,
              yatra: values.yatraInterest,
              travellers: values.travellersCount,
              preferredMonth: values.preferredMonth,
              source: "website_form",
              status: "new",
              staff: "Pravin",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...prev.leads,
          ],
        }),
        "New Yatra Enquiry Received",
        `${values.name} enquired about ${values.yatraInterest}`
      );
    }
    setSubmittedLead(values);
    reset({
      name: "",
      phone: "",
      departureCity: "Pune",
      yatraInterest: values.yatraInterest,
      travellersCount: 2,
      preferredMonth: "Flexible",
    });
  };

  const whatsappText = submittedLead
    ? `Namaste Pravinji, I just submitted an enquiry on Darshan Wala.\nName: ${submittedLead.name}\nMobile: ${submittedLead.phone}\nYatra: ${submittedLead.yatraInterest}\nDeparture City: ${submittedLead.departureCity}\nTravellers: ${submittedLead.travellersCount}\nPreferred Month: ${submittedLead.preferredMonth}`
    : "Namaste Pravinji, I would like to enquire about a pilgrimage yatra with Darshan Wala.";

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#EDE6DB] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#6E1423] px-6 py-5 text-white">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close enquiry dialog"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E4CB89]">
                Har Yatra, Shraddha Se
              </p>
              <h2 id="enquiry-modal-title" className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">
                Speak With Pravin&apos;s Yatra Team
              </h2>
              <p className="mt-1 text-sm text-white/85">
                Share your sacred journey wishes and receive a calm, transparent plan.
              </p>
            </div>

            <div className="max-h-[78vh] overflow-y-auto p-6">
              {submittedLead ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FBF7F0] text-[#E8731A]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1E1B18]">
                    Shubham Bhavatu — Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-[#6B645C]">
                    Thank you, <span className="font-semibold text-[#1E1B18]">{submittedLead.name}</span>.
                    Pravin&apos;s team in Pune will call you shortly on{" "}
                    <span className="font-semibold text-[#1E1B18]">{submittedLead.phone}</span>.
                  </p>
                  <SacredDivider variant="diya" className="my-5" />
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#E8731A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continue on WhatsApp
                    </a>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#6E1423] px-5 py-3 text-sm font-semibold text-[#6E1423] transition hover:bg-[#FBF7F0]"
                    >
                      <Phone className="h-4 w-4" />
                      Call {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                        Full Name *
                      </label>
                      <input
                        {...register("name")}
                        placeholder="e.g. Deshmukh Family"
                        className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3.5 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        {...register("phone")}
                        placeholder="+91 98906 71071"
                        className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3.5 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                      Yatra or Temple of Interest *
                    </label>
                    <input
                      {...register("yatraInterest")}
                      placeholder="e.g. Char Dham, Kashi–Ayodhya, Ashtavinayak"
                      className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3.5 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                    />
                    {errors.yatraInterest && (
                      <p className="mt-1 text-xs text-red-600">{errors.yatraInterest.message}</p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                        Departure City
                      </label>
                      <select
                        {...register("departureCity")}
                        className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                      >
                        {DEPARTURE_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                        Travellers
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        {...register("travellersCount")}
                        className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3.5 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                        Preferred Month
                      </label>
                      <select
                        {...register("preferredMonth")}
                        className="w-full min-h-[44px] rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-3 text-sm text-[#1E1B18] outline-none transition focus:border-[#C9A24B] focus:bg-white"
                      >
                        {MONTHS.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#CF5F0C] disabled:opacity-60"
                  >
                    <Sparkles className="h-4 w-4" />
                    {isSubmitting ? "Submitting Enquiry..." : "Request Yatra Plan & Callback"}
                  </button>
                  <p className="text-center text-xs text-[#6B645C]">
                    100% pure-veg, senior-friendly departures from Pune &amp; across India.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
