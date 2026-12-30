import { redirect } from "next/navigation";
import { AccountRegisterForm } from "./AccountRegisterForm";
import { accountFetch } from "@/api/accountFetch";

async function isAlreadyLoggedIn() {
  return Boolean(await accountFetch("/api/account/me"));
}

export default async function AccountRegisterPage() {
  if (await isAlreadyLoggedIn()) redirect("/account");
  return <AccountRegisterForm />;
}
