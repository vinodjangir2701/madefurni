"use client";

import { DeleteButton } from "@/components/admin/DeleteButton";
import { axiosClient } from "@/utils/helper";

export function DeleteProjectButton({ id, disabled }) {
  return (
    <DeleteButton
      itemLabel="project"
      disabled={disabled}
      onDelete={() => axiosClient.delete(`/api/admin/projects/${id}`)}
    />
  );
}
