import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string, phone = "919890671071"): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const SITE_INFO = {
  name: "Darshan Wala",
  owner: "Pravin",
  phoneDisplay: "+91 98906 71071",
  phoneHref: "tel:+919890671071",
  whatsappNumber: "919890671071",
  email: "info@darshanwala.com",
  address: "Pune, Maharashtra – address to be updated",
  tagline: "Har Yatra, Shraddha Se",
  secondaryTagline: "Your Trusted Pilgrimage Partner from Pune",
  officeHours: "Mon – Sat: 9:30 AM – 7:30 PM | Sun: 10:00 AM – 4:00 PM",
};
