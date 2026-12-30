import { adminFetch } from "@/api/adminFetch";
import { TeamManager } from "./TeamManager";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminTeamPage() {
  const members = (await adminFetch("/api/admin/team")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Team" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Our Team</h1>
      <TeamManager initialMembers={members} />
    </div>
  );
}
