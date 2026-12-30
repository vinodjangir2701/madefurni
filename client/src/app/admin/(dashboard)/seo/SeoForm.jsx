"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { axiosClient } from "@/utils/helper";

export function SeoForm({ initial }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("saving");
    setError(null);

    const form = new FormData(event.currentTarget);
    const body = {
      defaultTitle: form.get("defaultTitle"),
      defaultDescription: form.get("defaultDescription"),
      ogImageUrl: form.get("ogImageUrl") || undefined,
    };

    try {
      await axiosClient.put(`/api/admin/settings/seoDefaults`, body);
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 max-w-xl rounded-lg border border-ink/10 bg-white p-6"
    >
      <label className="text-sm">
        <span className="mb-1 block text-ink/60">Default page title</span>
        <input
          name="defaultTitle"
          required
          defaultValue={
            initial?.defaultTitle ?? "Made Furni — Precision Woodworking & Furniture Services"
          }
          className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1 block text-ink/60">Default meta description</span>
        <textarea
          name="defaultDescription"
          required
          rows={3}
          defaultValue={
            initial?.defaultDescription ??
            "Custom builds, furniture restoration, modular kitchens & wardrobes, office furniture and doorstep repair."
          }
          className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1 block text-ink/60">Default social share image URL (optional)</span>
        <input
          name="ogImageUrl"
          defaultValue={initial?.ogImageUrl ?? ""}
          placeholder="https://…"
          className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
        />
      </label>

      {error && <p className="mt-2 text-xs text-error">{error}</p>}

      <Button
        type="submit"
        variant="primary"
        size="sm"
        className="mt-4"
        disabled={status === "saving"}
      >
        {status === "saving" ? "Saving…" : status === "saved" ? "Saved ✓" : "Save"}
      </Button>
    </form>
  );
}
