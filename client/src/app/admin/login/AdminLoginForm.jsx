"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { axiosClient } from "@/utils/helper";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    try {
      await axiosClient.post(`/api/admin/auth/login`, {
        email: form.get("email"),
        password: form.get("password"),
      });

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-white p-8 shadow-elevated"
      >
        <div className="mb-6 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-red font-display text-base font-bold text-white">
            m
          </span>
          <div>
            <h1 className="font-display text-lg font-bold text-ink">made furni</h1>
            <p className="text-xs text-ink/50">admin panel</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <input
            name="email"
            type="email"
            required
            placeholder="Email address"
            className="rounded-md border border-ink/15 px-4 py-3 text-sm focus:border-brand-red focus:outline-hidden"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="rounded-md border border-ink/15 px-4 py-3 text-sm focus:border-brand-red focus:outline-hidden"
          />
        </div>

        {error && <p className="mt-3 text-sm text-error">{error}</p>}

        <Button
          type="submit"
          variant="accent"
          className="mt-5 w-full justify-center"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign In"}
        </Button>
      </form>
    </div>
  );
}
