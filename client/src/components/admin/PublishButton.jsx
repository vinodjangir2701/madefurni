"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

export function PublishButton({ endpoint, published, disabled }) {
  const router = useRouter();
  const { show } = useToast();
  const [saving, setSaving] = useState(false);

  async function toggle() {
    setSaving(true);
    try {
      const { message } = await axiosClient.patch(`${endpoint}/publish`, { published: !published });
      show(message, "success");
      router.refresh();
    } catch (err) {
      show(err.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={disabled || saving}
      className="text-sm text-ink disabled:opacity-40"
    >
      {published ? "Unpublish" : "Publish"}
    </button>
  );
}
