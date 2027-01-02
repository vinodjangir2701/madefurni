"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";

export function DeleteButton({
  onDelete,
  itemLabel,
  disabled,
  successMessage,
  refreshOnSuccess = true,
  onDeleted,
  description = "This action can't be undone.",
}) {
  const router = useRouter();
  const { show } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    try {
      await onDelete();
      show(successMessage ?? `${itemLabel} deleted.`, "success");
      onDeleted?.();
      if (refreshOnSuccess) router.refresh();
      setOpen(false);
    } catch (err) {
      show(err instanceof Error ? err.message : "Delete failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        disabled={disabled}
        className="inline-flex items-center gap-1 text-sm text-error disabled:opacity-40"
      >
        <Trash2 size={14} />
        Delete
      </button>
      <ConfirmDialog
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
        title={`Delete ${itemLabel}?`}
        description={description}
        confirmLabel="Delete"
        tone="danger"
        loading={loading}
      />
    </>
  );
}
