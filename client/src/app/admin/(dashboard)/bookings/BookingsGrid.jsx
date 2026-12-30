"use client";

import { DataGrid } from "@/components/admin/DataGrid";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { BulkStatusAction } from "@/components/admin/BulkStatusAction";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";

const ENDPOINT = "/api/admin/leads/bookings";

const columns = [
  { key: "name", header: "Name", render: (r) => r.name, sortValue: (r) => r.name },
  { key: "phone", header: "Phone", render: (r) => r.phone },
  {
    key: "serviceType",
    header: "Service",
    render: (r) => r.serviceType,
    sortValue: (r) => r.serviceType,
  },
  {
    key: "preferredDate",
    header: "Preferred date",
    render: (r) => (r.preferredDate ? new Date(r.preferredDate).toLocaleDateString("en-IN") : "—"),
    sortValue: (r) => (r.preferredDate ? new Date(r.preferredDate).getTime() : 0),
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

export function BookingsGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search by name or service…"
      searchFields={(r) => `${r.name} ${r.phone} ${r.serviceType}`}
      filter={statusFilter}
      emptyLabel="No booking requests yet."
      selectable
      bulkActions={(ids, clear) => (
        <>
          <BulkStatusAction ids={ids} endpoint={ENDPOINT} onDone={clear} />
          <BulkDeleteAction ids={ids} endpoint={ENDPOINT} itemLabel="booking" onDone={clear} />
        </>
      )}
    />
  );
}
