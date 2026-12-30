"use client";

import { DeleteButton } from "@/components/admin/DeleteButton";
import { axiosClient } from "@/utils/helper";

export function DeleteBlogPostButton({ id }) {
  return (
    <DeleteButton itemLabel="post" onDelete={() => axiosClient.delete(`/api/admin/blog/${id}`)} />
  );
}
