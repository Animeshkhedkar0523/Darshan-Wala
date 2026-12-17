"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn, ShieldCheck } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode } from "@/lib/demo/config";
import { demoQuickLoginAction, demoSignInAction } from "@/app/actions/demo-auth";
import { DEMO_USERS_KEY } from "@/lib/demo/store";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const initialError =
    searchParams.get("error") === "account_disabled"
      ? "Your account has been deactivated. Please contact Pravin on +91 98906 71071."
      : null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  const demoMode = isDemoMode();

  const handleQuickDemoLogin = async (role: "admin" | "staff" | "customer") => {
    setError(null);
    setLoading(true);
    const res = await demoQuickLoginAction(role);
    if (!res.ok) {
      setError(res.error);
      setLoading(false);
      return;
    }
    const target =
      nextPath && nextPath.startsWith("/") && (role === "admin" || !nextPath.startsWith("/admin"))
        ? nextPath
        : res.redirectTo;
    router.push(target);
    router.refresh();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (demoMode) {
      let localUsers: { email: string; password: string; fullName: string; phone: string }[] = [];
      try {
        const raw = window.localStorage.getItem(DEMO_USERS_KEY);
        if (raw) localUsers = JSON.parse(raw);
      } catch {
        // ignore
      }

      const res = await demoSignInAction({
        email: email.trim(),
        password,
        localUsers,
      });

      if (!res.ok) {
        setError(res.error);
        setLoading(false);
        return;
      }

      const target = nextPath && nextPath.startsWith("/") ? nextPath : res.redirectTo;
      router.push(target);
      router.refresh();
      return;
    }

    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Supabase is not configured.");
        setLoading(false);
        return;
      }
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInErr) {
        setError(signInErr.message);
        setLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role, is_active")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profile?.is_active === false) {
        await supabase.auth.signOut();
        setError("Your account has been deactivated by Admin.");
        setLoading(false);
        return;
      }

      const role = profile?.role ?? "customer";
      if (nextPath && nextPath.startsWith("/")) {
        router.push(nextPath);
      } else if (role === "admin") {
        router.push("/admin");
      } else if (role === "staff") {
        router.push("/staff");
      } else {
        router.push("/account");
      }
      router.refresh();
    } catch {
      setError("Unable to connect to authentication service.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Email Address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Password
          </label>
          <Link href="/forgot-password" className="text-xs font-semibold text-[#E8731A] hover:underline">
            Forgot password?
          </Link>
        </div>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C] disabled:opacity-60"
      >
        <LogIn className="h-4 w-4" />
        <span>{loading ? "Signing In..." : "Sign In to Portal"}</span>
      </button>

      {/* One-Click Demo Login Buttons */}
      <div className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] p-3.5">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6E1423]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#C9A24B]" />{" "}
          {demoMode ? "One-Click Demo Access" : "Demo Role Quick-Fill"}
        </p>
        <div className="grid gap-2">
          {[
            { role: "admin" as const, label: "Demo: Login as Admin", e: "admin@darshanwala.com", p: "Admin@123" },
            { role: "staff" as const, label: "Demo: Login as Staff", e: "staff@darshanwala.com", p: "Staff@123" },
            { role: "customer" as const, label: "Demo: Login as Customer", e: "customer@darshanwala.com", p: "Customer@123" },
          ].map((d) => (
            <button
              key={d.role}
              type="button"
              disabled={loading}
              onClick={() => {
                if (demoMode) {
                  handleQuickDemoLogin(d.role);
                } else {
                  setEmail(d.e);
                  setPassword(d.p);
                }
              }}
              className="flex min-h-[40px] w-full items-center justify-between rounded-xl border border-[#EDE6DB] bg-white px-3.5 text-xs font-semibold text-[#1E1B18] transition hover:border-[#C9A24B] hover:text-[#6E1423]"
            >
              <span>{d.label}</span>
              <span className="text-[11px] font-normal text-[#6B645C]">{d.e}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="pt-2 text-center text-sm text-[#6B645C]">
        New pilgrim family?{" "}
        <Link href="/register" className="font-semibold text-[#6E1423] hover:text-[#E8731A]">
          Create Customer Account
        </Link>
      </p>
    </form>
  );
}

export default function LoginPage() {
  return (
    <AuthSplitLayout
      title="Welcome Back"
      subtitle="Sign in with your email and password. Customers, Staff, and Admin are routed automatically."
    >
      <Suspense fallback={<div className="text-sm text-[#6B645C]">Loading...</div>}>
        <LoginFormInner />
      </Suspense>
    </AuthSplitLayout>
  );
}
