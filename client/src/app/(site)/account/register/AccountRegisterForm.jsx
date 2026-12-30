"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { axiosClient } from "@/utils/helper";

export function AccountRegisterForm() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    try {
      await axiosClient.post(`/api/account/register`, {
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        password: form.get("password"),
      });
      router.push("/account");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero title="Create an Account" imageAlt="Made Furni technician repairing a window" />
      <section className="mx-auto max-w-narrow px-4 py-16 lg:px-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-ink/10 bg-white p-6 lg:p-8"
        >
          <div className="flex flex-col gap-3">
            <input
              name="name"
              required
              placeholder="Full name"
              className="rounded-md border border-ink/15 px-4 py-3 text-sm"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="rounded-md border border-ink/15 px-4 py-3 text-sm"
            />
            <input
              name="phone"
              required
              placeholder="Phone number"
              className="rounded-md border border-ink/15 px-4 py-3 text-sm"
            />
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="Password (min. 8 characters)"
              className="rounded-md border border-ink/15 px-4 py-3 text-sm"
            />
          </div>

          {error && <p className="mt-3 text-sm text-error">{error}</p>}

          <Button
            type="submit"
            variant="accent"
            className="mt-5 w-full justify-center"
            disabled={loading}
          >
            {loading ? "Creating account…" : "Create Account"}
          </Button>

          <p className="mt-4 text-center text-sm text-ink/60">
            Already have an account?{" "}
            <a href="/account/login" className="text-brand-red">
              Sign in
            </a>
          </p>
        </form>
      </section>
    </>
  );
}
