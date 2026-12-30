"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

export function PasswordForm() {
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget; // await ke baad currentTarget null ho jata hai
    setSaving(true);

    const form = new FormData(formElement);
    try {
      await axiosClient.put(`/api/account/password`, {
        currentPassword: form.get("currentPassword"),
        newPassword: form.get("newPassword"),
      });
      show("Password updated.", "success");
      formElement.reset();
    } catch (err) {
      show(err instanceof Error ? err.message : "Password change failed", "error");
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
        <Input label="Current password" name="currentPassword" type="password" required />
        <Input
          label="New password"
          name="newPassword"
          type="password"
          required
          minLength={8}
          hint="Minimum 8 characters."
        />
      </div>
      <Button type="submit" variant="outline" size="sm" className="mt-5" disabled={saving}>
        {saving ? "Updating…" : "Change Password"}
      </Button>
    </form>
  );
}
