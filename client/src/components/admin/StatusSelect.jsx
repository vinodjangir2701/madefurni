"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const STATUS_OPTIONS = ["new", "contacted", "converted", "closed"];

const STATUS_CLASSES = {
  new: "bg-brand-red/10 text-brand-red",
  contacted: "bg-taupe/15 text-taupe",
  converted: "bg-success/10 text-success",
  closed: "bg-surface-off text-ink/60",
};

export function StatusSelect({ id, status, patchEndpoint }) {
  const router = useRouter();
  const { show } = useToast();
  const [current, setCurrent] = useState(status);
  const [saving, setSaving] = useState(false);

  async function handleChange(next) {
    const previous = current;
    setCurrent(next); // optimistic
    setSaving(true);
    try {
      await axiosClient.patch(`${patchEndpoint}/${id}`, { status: next });
      show("Status updated.", "success");
      router.refresh();
    } catch (err) {
      setCurrent(previous); // roll back
      show(err instanceof Error ? err.message : "Couldn't update status.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <select
      value={current}
      disabled={saving}
      onChange={(e) => handleChange(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      className={`rounded-pill border-0 px-2.5 py-0.5 text-xs font-medium capitalize focus:outline-hidden focus:ring-2 focus:ring-brand-red/30 disabled:opacity-50 ${STATUS_CLASSES[current] ?? "bg-surface-off text-ink/60"}`}
    >
      {STATUS_OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
