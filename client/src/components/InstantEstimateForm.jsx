"use client";

import { useState } from "react";
import { Button } from "./ui/Button";
import { axiosClient } from "@/utils/helper";

const WORK_TYPES = [
  "Kitchen",
  "Wardrobe",
  "Furniture Repair",
  "Interior Wrapping",
  "Office Furniture",
];

/**
 * "Get an Instant Estimate!" panel from the Contact page design.
 * Submits to the Estimate/Contact API — see brief §23 for the required
 * validate → submit → loading/success/error state machine every lead form
 * on the site follows.
 */
export function InstantEstimateForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email") || undefined,
      phone: `+91${form.get("phone")}`,
      message: `Location: ${form.get("location")} | Type of work: ${form.get("workType")} | WhatsApp updates: ${form.get("whatsapp") === "on" ? "yes" : "no"}`,
    };

    try {
      await axiosClient.post(`/api/contact`, payload);
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong sending your request — please try again or call us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-taupe p-8 text-white lg:p-10">
        <h2 className="font-display text-2xl font-bold lg:text-3xl">Request sent!</h2>
        <p className="mt-3 text-sm text-white/80">
          We&apos;ve got your details and will reach out shortly to confirm your estimate.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-taupe p-8 text-white lg:p-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="font-display text-2xl font-bold lg:text-3xl">Get an Instant Estimate!</h2>
          <p className="mt-4 text-sm text-white/80">
            Tell us about your space and the work you need done — we&apos;ll follow up with a
            no-obligation estimate, usually within a business day.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            name="name"
            required
            placeholder="Name"
            className="rounded-md border border-white/20 bg-taupe px-4 py-3 text-sm placeholder:text-white/50 focus:border-white"
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="rounded-md border border-white/20 bg-taupe px-4 py-3 text-sm placeholder:text-white/50 focus:border-white"
          />
          <div className="flex rounded-md border border-white/20">
            <span className="flex items-center px-3 text-sm text-white/70">+91</span>
            <input
              name="phone"
              required
              pattern="[0-9]{10}"
              placeholder="Phone number"
              className="w-full bg-taupe px-2 py-3 text-sm placeholder:text-white/50 focus:outline-hidden"
            />
          </div>
          <input
            name="location"
            required
            placeholder="Location"
            className="rounded-md border border-white/20 bg-taupe px-4 py-3 text-sm placeholder:text-white/50 focus:border-white"
          />
          <select
            name="workType"
            required
            defaultValue=""
            className="rounded-md border border-white/20 bg-taupe px-4 py-3 text-sm text-white/80 focus:border-white"
          >
            <option value="" disabled>
              Type of Work
            </option>
            {WORK_TYPES.map((type) => (
              <option key={type} value={type} className="text-ink">
                {type}
              </option>
            ))}
          </select>

          <label className="mt-1 flex items-center gap-2 text-xs text-white/70">
            <input type="checkbox" name="whatsapp" defaultChecked className="h-4 w-4" />
            Update me on WhatsApp
          </label>
          <p className="text-[11px] text-white/50">
            By proceeding, you are authorizing Madefurni to get in touch with you through calls, sms
            or e-mail.
          </p>

          {error && <p className="text-xs text-red-200">{error}</p>}

          <Button
            type="submit"
            variant="primary"
            className="mt-2 justify-center bg-gold text-ink hover:bg-gold-light"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sending…" : "Send To Us →"}
          </Button>
        </form>
      </div>
    </div>
  );
}
