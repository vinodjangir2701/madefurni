"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

export function BulkDeleteAction({ ids, endpoint, itemLabel, onDone }) {
  const router = useRouter();
  const { show } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    try {
      const { data } = await axiosClient.post(`${endpoint}/bulk/delete`, { ids });
      show(`${data.deleted} ${itemLabel}(s) deleted.`, "success");
      setOpen(false);
      onDone();
      router.refresh();
    } catch (err) {
      show(err instanceof Error ? err.message : "Bulk delete failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 rounded-md border border-error/30 px-3 py-1 text-sm text-error"
      >
        <Trash2 size={14} />
        Delete
      </button>
      <ConfirmDialog
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
        title={`Delete ${ids.length} ${itemLabel}(s)?`}
        description="This action can't be undone."
        confirmLabel="Delete"
        tone="danger"
        loading={loading}
      />
    </>
  );
}
