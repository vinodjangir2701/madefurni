"use client";

import { DataGrid } from "@/components/admin/DataGrid";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { BulkStatusAction } from "@/components/admin/BulkStatusAction";
import { BulkDeleteAction } from "@/components/admin/BulkDeleteAction";

const ENDPOINT = "/api/admin/leads/contacts";

const columns = [
  { key: "name", header: "Name", render: (r) => r.name, sortValue: (r) => r.name },
  { key: "phone", header: "Phone", render: (r) => r.phone },
  { key: "email", header: "Email", render: (r) => r.email ?? "—" },
  {
    key: "message",
    header: "Message",
    render: (r) => <span className="line-clamp-2 max-w-xs text-ink/70">{r.message ?? "—"}</span>,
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

export function ContactsGrid({ rows }) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      searchPlaceholder="Search by name…"
      searchFields={(r) => `${r.name} ${r.phone} ${r.email ?? ""}`}
      filter={statusFilter}
      emptyLabel="No contact requests yet."
      selectable
      bulkActions={(ids, clear) => (
        <>
          <BulkStatusAction ids={ids} endpoint={ENDPOINT} onDone={clear} />
          <BulkDeleteAction ids={ids} endpoint={ENDPOINT} itemLabel="contact" onDone={clear} />
        </>
      )}
    />
  );
}
