"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { axiosClient } from "@/utils/helper";

function SettingSection({ settingKey, title, fields, values }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("saving");
    setError(null);

    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(
      fields.map((f) => [f.name, form.get(f.name) || undefined]).filter(([, v]) => v !== undefined),
    );

    try {
      await axiosClient.put(`/api/admin/settings/${settingKey}`, body);
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-ink/10 bg-white p-4">
      <h2 className="font-medium text-ink">{title}</h2>
      <div className="mt-3 flex flex-col gap-2">
        {fields.map((field) => (
          <label key={field.name} className="text-sm">
            <span className="mb-1 block text-ink/60">{field.label}</span>
            <input
              name={field.name}
              required={field.required}
              defaultValue={values[field.name] ?? ""}
              className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
            />
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
      <Button
        type="submit"
        variant="primary"
        size="sm"
        className="mt-3"
        disabled={status === "saving"}
      >
        {status === "saving" ? "Saving…" : status === "saved" ? "Saved ✓" : "Save"}
      </Button>
    </form>
  );
}

export function SettingsForm({ initialSettings }) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <SettingSection
        settingKey="promoBar"
        title="Promo Bar"
        fields={[
          { name: "badge", label: "Badge (e.g. Super September)", required: true },
          { name: "message", label: "Message", required: true },
        ]}
        values={initialSettings.promoBar ?? {}}
      />
      <SettingSection
        settingKey="contactInfo"
        title="Contact Info"
        fields={[
          { name: "whatsapp", label: "WhatsApp number", required: true },
          { name: "phone", label: "Phone number", required: true },
          { name: "phone2", label: "Second phone (optional)" },
          { name: "email", label: "Email address", required: true },
          { name: "hours", label: "Working hours", required: true },
        ]}
        values={initialSettings.contactInfo ?? {}}
      />
      <SettingSection
        settingKey="socialLinks"
        title="Social Links"
        fields={[
          { name: "whatsapp", label: "WhatsApp link" },
          { name: "instagram", label: "Instagram link" },
          { name: "facebook", label: "Facebook link" },
          { name: "linkedin", label: "LinkedIn link" },
          { name: "x", label: "X (Twitter) link" },
          { name: "youtube", label: "YouTube link" },
        ]}
        values={initialSettings.socialLinks ?? {}}
      />
    </div>
  );
}
