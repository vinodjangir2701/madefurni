import { adminFetch } from "@/api/adminFetch";
import { Button } from "@/components/ui/Button";
import { ProjectsDataGrid } from "./ProjectsDataGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminProjectsPage() {
  const projects = (await adminFetch("/api/admin/projects")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Projects" }]} />
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Projects</h1>
        <Button href="/admin/projects/new" variant="accent" size="sm">
          + New Project
        </Button>
      </div>
      <div className="mt-6">
        <ProjectsDataGrid rows={projects} />
      </div>
    </div>
  );
}
