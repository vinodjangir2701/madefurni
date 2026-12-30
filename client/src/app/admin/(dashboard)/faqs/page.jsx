import { adminFetch } from "@/api/adminFetch";
import { FaqManager } from "./FaqManager";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminFaqsPage() {
  const faqs = (await adminFetch("/api/admin/faqs")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "FAQs" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">FAQs</h1>
      <p className="mt-1 text-sm text-ink/60">
        Grouped by the page they appear on (&quot;global&quot; shows everywhere a FAQ section is
        used).
      </p>
      <FaqManager initialFaqs={faqs} />
    </div>
  );
}
