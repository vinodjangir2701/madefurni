import { adminFetch } from "@/api/adminFetch";
import { EstimatesGrid } from "./EstimatesGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminEstimatesPage() {
  const estimates = (await adminFetch("/api/admin/leads/estimates")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Estimates" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Estimate requests</h1>
      <div className="mt-6">
        <EstimatesGrid rows={estimates} />
      </div>
    </div>
  );
}
