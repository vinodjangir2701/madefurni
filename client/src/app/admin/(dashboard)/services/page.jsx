import { adminFetch } from "@/api/adminFetch";
import { Button } from "@/components/ui/Button";
import { ServicesDataGrid } from "./ServicesDataGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminServicesPage() {
  const services = (await adminFetch("/api/admin/services")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Services" }]} />
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Services</h1>
        <Button href="/admin/services/new" variant="accent" size="sm">
          + New Service
        </Button>
      </div>
      <div className="mt-6">
        <ServicesDataGrid rows={services} />
      </div>
    </div>
  );
}
