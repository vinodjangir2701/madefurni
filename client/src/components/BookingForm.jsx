"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { VoiceTextarea } from "@/components/ui/VoiceTextarea";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const SERVICE_TYPES = [
  "Modular Kitchen",
  "Wardrobe",
  "Furniture Restoration",
  "Interior Wrapping",
  "Office Furniture",
  "Doorstep Repair",
].map((t) => ({ value: t, label: t }));

export function BookingForm() {
  const [status, setStatus] = useState("idle");
  const { show } = useToast();

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");

    const form = new FormData(event.currentTarget);
    const preferredDate = form.get("preferredDate");

    const payload = {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email") || undefined,
      location: form.get("location") || undefined,
      serviceType: form.get("serviceType"),
      preferredDate: preferredDate ? new Date(preferredDate).toISOString() : undefined,
      preferredTime: form.get("preferredTime") || undefined,
      description: form.get("description") || undefined,
    };

    try {
      await axiosClient.post(`/api/bookings`, payload);
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      show(err instanceof Error ? err.message : "Something went wrong", "error");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-ink/10 bg-white p-8 text-center">
        <CheckCircle2 size={32} className="mx-auto text-success" />
        <h2 className="mt-3 font-display text-2xl font-bold text-ink">Booking request sent!</h2>
        <p className="mt-3 text-sm text-ink/70">
          We&apos;ll confirm your carpenter visit by phone or WhatsApp shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl rounded-lg border border-ink/10 bg-white p-6 shadow-card lg:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="name" required label="Name" />
        <Input name="phone" required label="Phone" />
        <Input name="email" type="email" label="Email (optional)" />
        <Input name="location" label="Location" />
        <div className="md:col-span-2">
          <Select
            name="serviceType"
            required
            placeholder="Select a service"
            label="Service Type"
            options={SERVICE_TYPES}
          />
        </div>
        <Input name="preferredDate" type="date" label="Preferred date (optional)" />
        <Input name="preferredTime" label="Preferred time (optional)" placeholder="e.g. Morning" />
        <div className="md:col-span-2">
          <VoiceTextarea
            name="description"
            rows={3}
            label="Notes (optional)"
            placeholder="Kaam ke baare me likhein ya bolkar batayein"
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="accent"
        className="mt-5 w-full justify-center"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Sending…" : "Book Carpenter →"}
      </Button>
    </form>
  );
}
