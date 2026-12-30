import { redirect } from "next/navigation";
import { AccountLoginForm } from "./AccountLoginForm";
import { accountFetch } from "@/api/accountFetch";

// If there's already a valid customer session, sending them back to the
// login form is wrong — they're logged in, so go straight to the
// dashboard. Same pattern as the account (dashboard) layout's own check.
async function isAlreadyLoggedIn() {
  return Boolean(await accountFetch("/api/account/me"));
}

export default async function AccountLoginPage() {
  if (await isAlreadyLoggedIn()) redirect("/account");
  return <AccountLoginForm />;
}
