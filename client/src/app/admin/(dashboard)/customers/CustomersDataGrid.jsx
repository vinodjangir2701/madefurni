"use client";

import { DataGrid } from "@/components/admin/DataGrid";

const columns = [
  { key: "name", header: "Name", render: (r) => r.name, sortValue: (r) => r.name },
  { key: "email", header: "Email", render: (r) => r.email },
  { key: "phone", header: "Phone", render: (r) => r.phone },
  {
    key: "activity",
    header: "Activity",
    render: (r) => (
      <span className="text-xs text-ink/60">
        {r._count.bookingRequests} bookings · {r._count.estimateRequests} estimates ·{" "}
        {r._count.damageUploads} uploads
      </span>
    ),
    sortValue: (r) => r._count.bookingRequests + r._count.estimateRequests + r._count.damageUploads,
  },
  {
    key: "createdAt",
    header: "Joined",
    render: (r) => new Date(r.createdAt).toLocaleDateString("en-IN"),
    sortValue: (r) => new Date(r.createdAt).getTime(),
  },
];

export function CustomersDataGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search by name or email…"
      searchFields={(r) => `${r.name} ${r.email} ${r.phone}`}
      emptyLabel="No customer accounts yet."
    />
  );
}
