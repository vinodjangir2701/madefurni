"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const STATUS_OPTIONS = ["new", "contacted", "converted", "closed"];

export function BulkStatusAction({ ids, endpoint, onDone }) {
  const router = useRouter();
  const { show } = useToast();
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);
  const [applying, setApplying] = useState(false);

  async function handleApply() {
    setApplying(true);
    try {
      const { data } = await axiosClient.patch(`${endpoint}/bulk/status`, { ids, status });
      show(`${data.updated} item(s) marked ${status}.`, "success");
      onDone();
      router.refresh();
    } catch (err) {
      show(err instanceof Error ? err.message : "Bulk update failed.", "error");
    } finally {
      setApplying(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-md border border-ink/15 px-2 py-1 text-sm capitalize focus:border-brand-red focus:outline-hidden"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            Mark as {opt}
          </option>
        ))}
      </select>
      <button
        onClick={handleApply}
        disabled={applying}
        className="rounded-md bg-ink px-3 py-1 text-sm text-white disabled:opacity-50"
      >
        {applying ? "Applying…" : "Apply"}
      </button>
    </div>
  );
}
