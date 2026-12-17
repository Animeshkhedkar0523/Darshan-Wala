"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      if (!supabase) {
        router.push("/login");
        return;
      }
      const { error: err } = await supabase.auth.updateUser({ password });
      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }
      router.push("/login");
    } catch {
      setError("Could not update password.");
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Set New Password"
      subtitle="Choose a strong new password for your Darshan Wala account."
    >
      <form onSubmit={handleUpdate} className="space-y-4">
        {error && <div className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>}
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            New Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-[#EDE6DB] px-4 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white"
        >
          <KeyRound className="h-4 w-4" />
          <span>{loading ? "Updating..." : "Save New Password"}</span>
        </button>
      </form>
    </AuthSplitLayout>
  );
}
