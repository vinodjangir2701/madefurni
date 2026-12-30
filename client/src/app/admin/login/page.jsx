import { redirect } from "next/navigation";
import { AdminLoginForm } from "./AdminLoginForm";
import { adminFetch } from "@/api/adminFetch";

// If there's already a valid admin session, sending them back to the
// login form is wrong — they're logged in, so go straight to the panel.
// Same session-cookie-then-verify pattern as the (dashboard) layout.

async function isAlreadyLoggedIn() {
  return Boolean(await adminFetch("/api/admin/auth/me"));
}

export default async function AdminLoginPage() {
  if (await isAlreadyLoggedIn()) redirect("/admin");
  return <AdminLoginForm />;
}
