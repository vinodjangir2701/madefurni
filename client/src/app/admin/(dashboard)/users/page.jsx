import { adminFetch } from "@/api/adminFetch";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { UsersManager } from "./UsersManager";

export default async function AdminUsersPage() {
  const users = (await adminFetch("/api/admin/users")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Users" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Admin Users</h1>
      <p className="mt-1 text-sm text-ink/60">
        People who can sign in to this admin panel. Only visible to Super Admins.
      </p>
      <UsersManager initialUsers={users} />
    </div>
  );
}
