"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { axiosClient } from "@/utils/helper";

const input =
  "w-full rounded-md border border-white/60 bg-transparent px-4 py-3 text-sm placeholder:text-white/80";

export function GuidanceForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    try {
      await axiosClient.post("/api/bookings", {
        name: form.get("name"),
        phone: `+91${form.get("phone")}`,
        email: form.get("email") || undefined,
        location: `Pincode ${form.get("pincode")}`,
        serviceType: "Free site visit",
        description: `WhatsApp updates: ${form.get("whatsapp") ? "yes" : "no"}`,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-8 rounded-lg bg-taupe p-6 text-white lg:grid-cols-[1fr_1.6fr] lg:p-10 -mt-10 sm:mt-0 py-12">
      <div>
        <h2 className="text-3xl font-semibold leading-tight">
          Looking For Expert Guidance To Design Your Dream Home ?
        </h2>
        <p className="mt-4">See the transformation we deliver</p>
      </div>

      {status === "success" ? (
        <p role="status" className="self-center text-xl">
          Thank you! We will call you to confirm your site visit.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="grid content-start gap-4 sm:grid-cols-2">
          <input
            name="name"
            required
            placeholder="Enter your name"
            aria-label="Name"
            className={input}
          />
          <div className="flex items-center rounded-md border border-white/60 pl-4 text-sm">
            +91
            <input
              name="phone"
              required
              inputMode="numeric"
              pattern="[0-9]{10}"
              title="10 digit mobile number"
              aria-label="Mobile number"
              className="w-full bg-transparent px-3 py-3"
            />
          </div>
          <input
            name="pincode"
            required
            inputMode="numeric"
            pattern="[0-9]{6}"
            title="6 digit pincode"
            placeholder="Enter your Pincode"
            aria-label="Pincode"
            className={input}
          />
          <input
            name="email"
            type="email"
            placeholder="Enter your Email"
            aria-label="Email"
            className={input}
          />
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              name="whatsapp"
              defaultChecked
              className="size-4 accent-success"
            />
            Update me on WhatsApp
          </label>
          <p className="text-xs text-white/80 sm:col-span-2">
            By proceeding, you are authorizing Madefurni to get in touch with you through calls, sms
            or e-mail.
          </p>
          {status === "error" && (
            <p role="alert" className="text-sm text-gold-light sm:col-span-2">
              Request could not be sent. Please try again.
            </p>
          )}
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex items-center justify-center gap-2 justify-self-center rounded-md bg-gold px-8 py-3 font-semibold text-ink hover:bg-gold-light disabled:opacity-60 sm:col-span-2 mt-6 sm:mt-0"
          >
            {status === "loading" ? "Sending…" : "Book a free site visit"} <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
