"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const SUPPORTED_LOCALES = ["en", "mr", "hi"] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export async function setAppLocale(locale: string) {
  const safeLocale: AppLocale = SUPPORTED_LOCALES.includes(locale as AppLocale)
    ? (locale as AppLocale)
    : "en";
  const cookieStore = await cookies();
  cookieStore.set("NEXT_LOCALE", safeLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
}
