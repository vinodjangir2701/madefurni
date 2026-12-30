import { adminFetch } from "@/api/adminFetch";
import { CustomersDataGrid } from "./CustomersDataGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminCustomersPage() {
  const customers = (await adminFetch("/api/admin/customers")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Customers" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Customer Accounts</h1>
      <p className="mt-1 text-sm text-ink/60">
        Everyone who has registered an account on the site (not every lead — guests can still submit
        forms without signing up).
      </p>
      <div className="mt-6">
        <CustomersDataGrid rows={customers} />
      </div>
    </div>
  );
}
