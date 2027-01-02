import { adminFetch } from "@/api/adminFetch";
import { SettingsForm } from "./SettingsForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminSettingsPage() {
  const settings = (await adminFetch("/api/admin/settings")) ?? {};

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Site Settings" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Site Settings</h1>
      <p className="mt-1 text-sm text-ink/60">
        Drives the promo bar, contact details, and social links across the public site — once those
        components fetch from <code className="rounded-sm bg-surface-off px-1">GET /api/settings</code>{" "}
        instead of their current hard-coded values.
      </p>
      <SettingsForm initialSettings={settings} />
    </div>
  );
}
