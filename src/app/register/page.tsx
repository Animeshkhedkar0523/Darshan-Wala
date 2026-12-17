"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, CheckCircle2 } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode } from "@/lib/demo/config";
import { demoRegisterCustomerAction } from "@/app/actions/demo-auth";
import { DEMO_USERS_KEY } from "@/lib/demo/store";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (isDemoMode()) {
      try {
        const raw = window.localStorage.getItem(DEMO_USERS_KEY);
        const list: { email: string; password: string; fullName: string; phone: string }[] = raw
          ? JSON.parse(raw)
          : [];
        const updated = [
          ...list.filter((u) => u.email.toLowerCase() !== email.trim().toLowerCase()),
          {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            password,
          },
        ];
        window.localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage quota
      }

      const res = await demoRegisterCustomerAction({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
      });
      if (res.ok) {
        router.push(res.redirectTo);
        router.refresh();
        return;
      }
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Supabase Auth is not configured.");
        setLoading(false);
        return;
      }
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error: signUpErr } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim(), phone: phone.trim() },
          emailRedirectTo: `${baseUrl}/auth/callback?next=/account`,
        },
      });
      if (signUpErr) {
        setError(signUpErr.message);
        setLoading(false);
        return;
      }
      setSuccess(true);
    } catch {
      setError("Could not register right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Create Pilgrim Account"
      subtitle="Track your family bookings, custom yatra quotations, and saved senior traveller profiles."
    >
      {success ? (
        <div className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#1E6B43]" />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#6E1423]">
            Verify Your Email
          </h2>
          <p className="mt-2 text-sm text-[#6B645C]">
            We sent a confirmation link to <strong>{email}</strong>. Once confirmed, sign in to
            view your Customer Portal.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white"
          >
            Go to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleRegister} className="space-y-4">
          {error && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
              Full Name *
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Sunanda Kulkarni"
              className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
              Mobile / WhatsApp *
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98906 71071"
              className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
              Password (Min 6 characters) *
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm outline-none focus:border-[#C9A24B]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white hover:bg-[#CF5F0C]"
          >
            <UserPlus className="h-4 w-4" />
            <span>{loading ? "Creating Account..." : "Create Customer Account"}</span>
          </button>

          <p className="pt-2 text-center text-sm text-[#6B645C]">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#6E1423] hover:text-[#E8731A]">
              Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthSplitLayout>
  );
}
