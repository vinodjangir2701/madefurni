import { adminFetch } from "@/api/adminFetch";
import { SeoForm } from "./SeoForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminSeoPage() {
  const settings = await adminFetch("/api/admin/settings");

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "SEO" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">SEO</h1>
      <p className="mt-1 text-sm text-ink/60">
        Site-wide default title and description, used as a fallback wherever a page doesn&apos;t set
        its own. Individual pages (Projects, Services, Blog posts) each still generate their own
        specific metadata via <code className="rounded-sm bg-surface-off px-1">buildMetadata()</code>.
      </p>
      <SeoForm initial={settings?.seoDefaults} />
    </div>
  );
}
