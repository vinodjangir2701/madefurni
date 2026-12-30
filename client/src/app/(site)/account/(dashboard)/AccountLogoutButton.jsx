"use client";

import { useRouter } from "next/navigation";
import { axiosClient } from "@/utils/helper";

export function AccountLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await axiosClient.post("/api/account/logout");
    router.push("/");
    router.refresh();
  }

  return (
    <button onClick={handleLogout} className="mt-4 text-left text-sm text-error">
      Sign Out
    </button>
  );
}
