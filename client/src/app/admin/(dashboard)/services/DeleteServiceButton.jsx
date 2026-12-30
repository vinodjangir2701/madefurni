"use client";

import { DeleteButton } from "@/components/admin/DeleteButton";
import { axiosClient } from "@/utils/helper";

export function DeleteServiceButton({ id, disabled }) {
  return (
    <DeleteButton
      itemLabel="service"
      disabled={disabled}
      onDelete={() => axiosClient.delete(`/api/admin/services/${id}`)}
    />
  );
}
