"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn, ShieldCheck } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { createClient } from "@/lib/supabase/client";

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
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
      setError(
        "Supabase Auth is not connected yet in .env. Configure NEXT_PUBLIC_SUPABASE_URL & ANON_KEY to enable live login."
      );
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

      {/* Demo Quick-Fill Helper Pills */}
      <div className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] p-3.5">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6E1423]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#C9A24B]" /> Demo Role Quick-Fill
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Customer", e: "customer@darshanwala.com", p: "Customer@123" },
            { label: "Staff", e: "staff@darshanwala.com", p: "Staff@123" },
            { label: "Admin", e: "admin@darshanwala.com", p: "Admin@123" },
          ].map((d) => (
            <button
              key={d.label}
              type="button"
              onClick={() => {
                setEmail(d.e);
                setPassword(d.p);
              }}
              className="min-h-[34px] rounded-lg border border-[#EDE6DB] bg-white px-2 text-xs font-semibold text-[#1E1B18] transition hover:border-[#C9A24B]"
            >
              {d.label}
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
