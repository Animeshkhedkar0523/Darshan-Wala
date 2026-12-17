"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2 } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      if (!supabase) {
        setSent(true);
        return;
      }
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${baseUrl}/auth/callback?next=/reset-password`,
      });
      if (resetErr) setError(resetErr.message);
      else setSent(true);
    } catch {
      setError("Supabase Auth is not configured in .env yet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Reset Your Password"
      subtitle="Enter your registered email and we will send a secure password reset link."
    >
      {sent ? (
        <div className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#1E6B43]" />
          <p className="mt-3 text-sm text-[#1E1B18]">
            Password reset link sent to <strong>{email}</strong>.
          </p>
          <Link href="/login" className="mt-4 inline-block text-sm font-semibold text-[#6E1423]">
            Return to Sign In →
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
              Registered Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/50 px-4 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white"
          >
            <Mail className="h-4 w-4" />
            <span>{loading ? "Sending..." : "Send Reset Link"}</span>
          </button>
          <p className="text-center text-sm">
            <Link href="/login" className="font-semibold text-[#6E1423]">
              Back to Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthSplitLayout>
  );
}
