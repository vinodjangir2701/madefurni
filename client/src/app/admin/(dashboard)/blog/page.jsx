import { adminFetch } from "@/api/adminFetch";
import { Button } from "@/components/ui/Button";
import { BlogDataGrid } from "./BlogDataGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminBlogPage() {
  const posts = (await adminFetch("/api/admin/blog")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Blog" }]} />
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Blog / Resources</h1>
        <Button href="/admin/blog/new" variant="accent" size="sm">
          + New Post
        </Button>
      </div>
      <div className="mt-6">
        <BlogDataGrid rows={posts} />
      </div>
    </div>
  );
}
