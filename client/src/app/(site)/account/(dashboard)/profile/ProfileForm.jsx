"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

export function ProfileForm({ initial, email }) {
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    const form = new FormData(event.currentTarget);
    try {
      await axiosClient.put(`/api/account/me`, {
        name: form.get("name"),
        phone: form.get("phone"),
      });
      show("Profile updated.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-ink/10 bg-white p-6 shadow-card"
    >
      <div className="flex flex-col gap-4">
        <Input label="Full name" name="name" required defaultValue={initial.name} />
        <Input label="Email address" value={email} disabled hint="Email can't be changed." />
        <Input label="Phone number" name="phone" required defaultValue={initial.phone} />
      </div>
      <Button type="submit" variant="primary" size="sm" className="mt-5" disabled={saving}>
        {saving ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
