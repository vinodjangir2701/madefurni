"use client";

import { DataGrid } from "@/components/admin/DataGrid";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { BulkStatusAction } from "@/components/admin/BulkStatusAction";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";

const API = process.env.NEXT_PUBLIC_API_URL;
const ENDPOINT = "/api/admin/leads/uploads";

const columns = [
  { key: "name", header: "Name", render: (r) => r.name, sortValue: (r) => r.name },
  { key: "phone", header: "Phone", render: (r) => r.phone },
  { key: "workType", header: "Work type", render: (r) => r.workType, sortValue: (r) => r.workType },
  {
    key: "photos",
    header: "Photos",
    render: (r) => (
      <div className="flex gap-1">
        {r.images.map((img) => (
          // eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary upload host
          <img
            key={img.id}
            src={`${API}${img.url}`}
            alt=""
            className="h-10 w-10 rounded object-cover"
          />
        ))}
      </div>
    ),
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

export function UploadsGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search by name or work type…"
      searchFields={(r) => `${r.name} ${r.phone} ${r.workType}`}
      filter={statusFilter}
      emptyLabel="No damage upload requests yet."
      selectable
      bulkActions={(ids, clear) => (
        <>
          <BulkStatusAction ids={ids} endpoint={ENDPOINT} onDone={clear} />
          <BulkDeleteAction ids={ids} endpoint={ENDPOINT} itemLabel="upload" onDone={clear} />
        </>
      )}
    />
  );
}
