import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/api/adminFetch";

// Verifies the session cookie server-side before rendering any admin page.
// This is a layout, not middleware, so it protects everything under
// /admin/* without each page needing to repeat the check.
async function getSession() {
  return adminFetch("/api/admin/auth/me");
}

export default async function AdminLayout({ children }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return <AdminShell>{children}</AdminShell>;
}
