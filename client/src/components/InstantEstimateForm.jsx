"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Checkbox } from "./ui/Checkbox";
import { VoiceTextarea } from "./ui/VoiceTextarea";
import { axiosClient } from "@/utils/helper";

const WORK_TYPES = [
  "Kitchen",
  "Wardrobe",
  "Furniture Repair",
  "Bedroom Furniture",
  "Office Furniture",
  "Window & Doors",
  "Interior Wrapping",
].map((type) => ({ value: type, label: type }));

/** Contact page ka estimate form: POST /api/contact */
export function InstantEstimateForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("loading");

    const details = form.get("details").trim();
    const message = [
      `Location: ${form.get("location")} | Type of work: ${form.get("workType")} | WhatsApp updates: ${form.get("whatsapp") === "on" ? "yes" : "no"}`,
      details,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await axiosClient.post("/api/contact", {
        name: form.get("name"),
        email: form.get("email") || undefined,
        phone: `+91${form.get("phone")}`,
        message,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid overflow-hidden rounded-lg border border-ink/10 bg-white shadow-elevated lg:grid-cols-[1fr_1.4fr]">
      <div className="bg-taupe p-6 text-white lg:p-10">
        <h2 className="text-section font-semibold">Get an Instant Estimate</h2>
        <p className="mt-4 text-base text-white/80 lg:text-lg">
          Tell us about your space and the work you need. We will contact you to confirm the details.
        </p>
        <ol className="mt-8 space-y-4">
          {["Fill the form or speak your message", "We call or WhatsApp you", "You get an estimate"].map((step, i) => (
            <li key={step} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold font-semibold text-ink">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      {status === "success" ? (
        <div role="status" className="flex flex-col items-center justify-center gap-3 p-10 text-center">
          <CircleCheck size={48} className="text-success" />
          <h3 className="text-h2">Request sent!</h3>
          <p className="text-muted">We have your details and will reach out to you.</p>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-2">
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4 p-6 sm:grid-cols-2 lg:p-10">
          <Input name="name" label="Name" required autoComplete="name" />
          <Input
            name="phone"
            type="tel"
            label="Phone number"
            required
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            placeholder="10 digit number"
            title="10 digit mobile number"
          />
          <Input name="email" type="email" label="Email (optional)" autoComplete="email" />
          <Input name="location" label="Location" required placeholder="Area, city" />
          <div className="sm:col-span-2">
            <Select name="workType" label="Type of work" required placeholder="Select work type" options={WORK_TYPES} />
          </div>
          <div className="sm:col-span-2">
            <VoiceTextarea
              name="details"
              rows={4}
              maxLength={1500}
              label="Message (optional)"
              placeholder="Kaam ke baare me likhein ya bolkar batayein"
            />
          </div>
          <div className="sm:col-span-2">
            <Checkbox name="whatsapp" label="Update me on WhatsApp" defaultChecked />
            <p className="mt-2 text-xs text-muted">
              By proceeding, you are authorizing MadeFurni to get in touch with you through calls, SMS or e-mail.
            </p>
          </div>
          {status === "error" && (
            <p role="alert" className="text-sm text-error sm:col-span-2">
              Request could not be sent. Please try again or call us directly.
            </p>
          )}
          <button type="submit" disabled={status === "loading"} className="btn btn-primary disabled:opacity-60 sm:col-span-2">
            {status === "loading" ? "Sending…" : "Send To Us"} <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
