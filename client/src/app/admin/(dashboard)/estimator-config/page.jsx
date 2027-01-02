import { adminFetch } from "@/api/adminFetch";
import { EstimatorConfigManager } from "./EstimatorConfigManager";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminEstimatorConfigPage() {
  const [furnitureTypes, materials, hardware, configurations] = await Promise.all([
    adminFetch("/api/admin/estimator/furniture-types"),
    adminFetch("/api/admin/estimator/materials"),
    adminFetch("/api/admin/estimator/hardware"),
    adminFetch("/api/admin/estimator/configurations"),
  ]);

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Estimator Config" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Estimator Config</h1>
      <p className="mt-1 text-sm text-ink/60">
        This is what drives the Home page cost calculator — the moment this data exists here, the
        calculator should read from{" "}
        <code className="rounded-sm bg-surface-off px-1">GET /api/estimator/config</code> instead of
        its current static lookup table.
      </p>
      <EstimatorConfigManager
        initialFurnitureTypes={furnitureTypes ?? []}
        initialMaterials={materials ?? []}
        initialHardware={hardware ?? []}
        initialConfigurations={configurations ?? []}
      />
    </div>
  );
}
