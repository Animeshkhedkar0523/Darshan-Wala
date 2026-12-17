"use server";

import { cookies } from "next/headers";
import {
  DEMO_ACCOUNTS,
  DEMO_COOKIE_NAME,
  signDemoSession,
  type DemoRole,
  type DemoSessionUser,
} from "@/lib/demo/session";

async function setSessionCookie(user: DemoSessionUser) {
  const token = await signDemoSession(user);
  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function demoQuickLoginAction(role: DemoRole) {
  const account = DEMO_ACCOUNTS.find((a) => a.role === role);
  if (!account) return { ok: false as const, error: "Invalid demo role" };
  const { password: _, ...user } = account;
  await setSessionCookie(user);
  return {
    ok: true as const,
    role: user.role,
    redirectTo: user.role === "admin" ? "/admin" : user.role === "staff" ? "/staff" : "/account",
  };
}

export async function demoSignInAction(input: {
  email: string;
  password: string;
  localUsers?: { email: string; password: string; fullName: string; phone: string }[];
}) {
  const emailLower = input.email.trim().toLowerCase();
  const seeded = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === emailLower && a.password === input.password
  );

  if (seeded) {
    const { password: _, ...user } = seeded;
    await setSessionCookie(user);
    return {
      ok: true as const,
      role: user.role,
      redirectTo: user.role === "admin" ? "/admin" : user.role === "staff" ? "/staff" : "/account",
    };
  }

  const localFound = (input.localUsers ?? []).find(
    (u) => u.email.toLowerCase() === emailLower && u.password === input.password
  );
  if (localFound) {
    const user: DemoSessionUser = {
      id: `demo-reg-${Date.now()}`,
      email: localFound.email,
      fullName: localFound.fullName,
      phone: localFound.phone,
      role: "customer",
    };
    await setSessionCookie(user);
    return { ok: true as const, role: "customer" as const, redirectTo: "/account" };
  }

  return { ok: false as const, error: "Invalid email or password for demo accounts." };
}

export async function demoRegisterCustomerAction(input: {
  fullName: string;
  phone: string;
  email: string;
}) {
  const user: DemoSessionUser = {
    id: `demo-reg-${Date.now()}`,
    email: input.email.trim(),
    fullName: input.fullName.trim(),
    phone: input.phone.trim(),
    role: "customer",
  };
  await setSessionCookie(user);
  return { ok: true as const, redirectTo: "/account" };
}

export async function demoSignOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_COOKIE_NAME);
  return { ok: true as const };
}
