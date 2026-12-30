import { adminFetch } from "@/api/adminFetch";
import { UploadsGrid } from "./UploadsGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminUploadsPage() {
  const uploads = (await adminFetch("/api/admin/leads/uploads")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Damage Uploads" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Damage upload requests</h1>
      <div className="mt-6">
        <UploadsGrid rows={uploads} />
      </div>
    </div>
  );
}
