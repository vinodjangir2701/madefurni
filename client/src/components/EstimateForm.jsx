"use client";

import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { FALLBACK_CONFIGURATIONS } from "@/utils/estimator-data";
import { formatInr } from "@/utils/format";
import { axiosClient } from "@/utils/helper";
import { User, Phone, Mail, MapPin } from "lucide-react";

export function EstimateForm({ configurations = FALLBACK_CONFIGURATIONS }) {
  const spaceTypes = useMemo(
    () => Array.from(new Set(configurations.map((c) => c.spaceType))),
    [configurations],
  );
  const [spaceType, setSpaceType] = useState(spaceTypes[0] ?? "");
  const sizesForSpace = useMemo(
    () => configurations.filter((c) => c.spaceType === spaceType).map((c) => c.size),
    [configurations, spaceType],
  );
  const [size, setSize] = useState(sizesForSpace[0] ?? "");
  const [status, setStatus] = useState("idle");
  const { show } = useToast();

  const range = configurations.find((c) => c.spaceType === spaceType && c.size === size);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");

    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email") || undefined,
      location: form.get("location") || undefined,
      spaceType,
      size,
    };

    try {
      await axiosClient.post(`/api/estimates`, payload);
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      show(err instanceof Error ? err.message : "Something went wrong", "error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-ink/10 bg-white p-8 text-center">
        <CheckCircle2 size={32} className="mx-auto text-success" />
        <h2 className="mt-3 font-display text-2xl font-bold text-ink">Request received!</h2>
        <p className="mt-3 text-sm text-ink/70">
          We&apos;ve logged your estimate request and will follow up shortly to confirm details and
          schedule a site visit if needed.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-2xl shadow-ink/10">
        <h2 className="font-display text-lg font-bold text-ink">1. Your space</h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Select
            label="Space Type"
            value={spaceType}
            onChange={(e) => {
              setSpaceType(e.target.value);
              const nextSizes = configurations
                .filter((c) => c.spaceType === e.target.value)
                .map((c) => c.size);
              setSize(nextSizes[0] ?? "");
            }}
            options={spaceTypes.map((t) => ({ value: t, label: t }))}
          />
          <Select
            label="Size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            options={sizesForSpace.map((s) => ({ value: s, label: s }))}
          />
        </div>

        {range && (
          <div className="mt-6 rounded-md bg-surface-cream p-4">
            <p className="text-xs text-ink/50">Estimated Project Cost</p>
            <p className="mt-1 font-display text-2xl font-bold text-brand-red">
              {formatInr(range.min)} - {formatInr(range.max)}
            </p>
            <p className="mt-1 text-xs text-ink/40">
              This is an approximate range — final pricing depends on an on-site survey.
            </p>
          </div>
        )}
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-2xl shadow-ink/10">
        <h2 className="font-display text-lg font-bold text-ink">
          2. Your details
        </h2>

        <div className="mt-4 flex flex-col gap-3">
          <Input name="name" required label="Name" icon="user" />
          <Input name="phone" required label="Phone" icon="phone" />
          <Input name="email" type="email" label="Email (optional)" icon="mail" />
          <Input name="location" label="Location" icon="map-pin" />
        </div>

        <Button
          type="submit"
          variant="accent"
          className="mt-10 mb-10 w-full justify-center"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending…" : "Get My Estimate →"}
        </Button>
      </div>
    </form>
  );
}


