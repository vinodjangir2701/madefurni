"use client";

import { DataGrid } from "@/components/admin/DataGrid";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { BulkStatusAction } from "@/components/admin/BulkStatusAction";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";

const ENDPOINT = "/api/admin/leads/estimates";

const columns = [
  { key: "name", header: "Name", render: (r) => r.name, sortValue: (r) => r.name },
  { key: "phone", header: "Phone", render: (r) => r.phone },
  {
    key: "space",
    header: "Space",
    render: (r) => `${r.spaceType} / ${r.size ?? "—"}`,
    sortValue: (r) => r.spaceType,
  },
  {
    key: "estimate",
    header: "Estimate",
    render: (r) =>
      `₹${Number(r.estimatedMin).toLocaleString("en-IN")} – ₹${Number(r.estimatedMax).toLocaleString("en-IN")}`,
    sortValue: (r) => Number(r.estimatedMin),
    align: "right",
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusSelect id={r.id} status={r.status} patchEndpoint={ENDPOINT} />,
    sortValue: (r) => r.status,
  },
  {
    key: "createdAt",
    header: "Received",
    render: (r) => new Date(r.createdAt).toLocaleDateString("en-IN"),
    sortValue: (r) => new Date(r.createdAt).getTime(),
  },
];

const statusFilter = {
  label: "statuses",
  getValue: (r) => r.status,
  options: ["new", "contacted", "converted", "closed"].map((s) => ({ value: s, label: s })),
};

export function EstimatesGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search by name…"
      searchFields={(r) => `${r.name} ${r.phone} ${r.spaceType}`}
      filter={statusFilter}
      emptyLabel="No estimate requests yet."
      selectable
      bulkActions={(ids, clear) => (
        <>
          <BulkStatusAction ids={ids} endpoint={ENDPOINT} onDone={clear} />
          <BulkDeleteAction ids={ids} endpoint={ENDPOINT} itemLabel="estimate" onDone={clear} />
        </>
      )}
    />
  );
}
