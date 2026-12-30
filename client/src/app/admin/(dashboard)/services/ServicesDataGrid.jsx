"use client";

import Link from "next/link";
import { DataGrid } from "@/components/admin/DataGrid";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";
import { DeleteServiceButton } from "./DeleteServiceButton";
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
      r.deletedAt ? (
        <span className="rounded-pill bg-error/10 px-2 py-0.5 text-xs font-medium text-error">
          Deleted
        </span>
      ) : r.publishedAt ? (
        <span className="rounded-pill bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
          Published
        </span>
      ) : (
        <span className="rounded-pill bg-surface-off px-2 py-0.5 text-xs font-medium text-ink/60">
          Draft
        </span>
      ),
    sortValue: (r) => (r.deletedAt ? "deleted" : r.publishedAt ? "published" : "draft"),
  },
  {
    key: "actions",
    header: "Actions",
    align: "right",
    render: (r) => (
      <div className="flex justify-end gap-3">
        <PublishButton
          endpoint={`/api/admin/services/${r.id}`}
          published={Boolean(r.publishedAt)}
          disabled={Boolean(r.deletedAt)}
        />
        <Link href={`/admin/services/${r.id}`} className="text-brand-red">
          Edit
        </Link>
        <DeleteServiceButton id={r.id} disabled={Boolean(r.deletedAt)} />
      </div>
    ),
  },
];

export function ServicesDataGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search services…"
      searchFields={(r) => `${r.title} ${r.category.name}`}
      emptyLabel="No services yet."
      selectable
      bulkActions={(ids, clear) => (
        <BulkDeleteAction
          endpoint="/api/admin/services"
          itemLabel="service"
          ids={ids}
          onDone={clear}
        />
      )}
    />
  );
}
