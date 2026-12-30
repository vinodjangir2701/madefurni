import { adminFetch } from "@/api/adminFetch";
import { ContactsGrid } from "./ContactsGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminContactsPage() {
  const contacts = (await adminFetch("/api/admin/leads/contacts")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Contacts" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Contact requests</h1>
      <div className="mt-6">
        <ContactsGrid rows={contacts} />
      </div>
    </div>
  );
}
