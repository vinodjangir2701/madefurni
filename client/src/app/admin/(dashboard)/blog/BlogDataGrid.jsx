"use client";

import Link from "next/link";
import { DataGrid } from "@/components/admin/DataGrid";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";
import { DeleteBlogPostButton } from "./DeleteBlogPostButton";
import { PublishButton } from "@/components/admin/PublishButton";

const columns = [
  { key: "title", header: "Title", render: (r) => r.title, sortValue: (r) => r.title },
  {
    key: "category",
    header: "Category",
    render: (r) => r.category.name,
    sortValue: (r) => r.category.name,
  },
  {
    key: "status",
    header: "Status",
    render: (r) =>
      r.publishedAt ? (
        <span className="rounded-pill bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
          Published
        </span>
      ) : (
        <span className="rounded-pill bg-surface-off px-2 py-0.5 text-xs font-medium text-ink/60">
          Draft
        </span>
      ),
    sortValue: (r) => (r.publishedAt ? "published" : "draft"),
  },
  {
    key: "actions",
    header: "Actions",
    align: "right",
    render: (r) => (
      <div className="flex justify-end gap-3">
        <PublishButton endpoint={`/api/admin/blog/${r.id}`} published={Boolean(r.publishedAt)} />
        <Link href={`/admin/blog/${r.id}`} className="text-brand-red">
          Edit
        </Link>
        <DeleteBlogPostButton id={r.id} />
      </div>
    ),
  },
];

export function BlogDataGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search posts…"
      searchFields={(r) => `${r.title} ${r.category.name}`}
      emptyLabel="No posts yet."
      selectable
      bulkActions={(ids, clear) => (
        <BulkDeleteAction endpoint="/api/admin/blog" itemLabel="post" ids={ids} onDone={clear} />
      )}
    />
  );
}
