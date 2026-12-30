import { adminFetch } from "@/api/adminFetch";
import { MediaManager } from "./MediaManager";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminMediaPage() {
  const firstPage = await adminFetch("/api/admin/media?page=1");

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Media" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Media Library</h1>
      <p className="mt-1 text-sm text-ink/60">
        Upload images here, then reference them by URL when the Projects/Services/Testimonials forms
        grow image fields.
      </p>
      <MediaManager
        initialMedia={firstPage?.items ?? []}
        initialHasMore={firstPage?.hasMore ?? false}
      />
    </div>
  );
}
