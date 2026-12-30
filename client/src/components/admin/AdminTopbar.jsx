"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { axiosClient } from "@/utils/helper";

export function AdminTopbar({ onMenuClick }) {
  const router = useRouter();
  const [role, setRole] = useState(null);

  useEffect(() => {
    axiosClient
      .get("/api/admin/auth/me")
      .then(({ data }) => setRole(data?.role ?? null))
      .catch(() => setRole(null));
  }, []);

  async function handleLogout() {
    await axiosClient.post("/api/admin/auth/logout");
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="flex items-center justify-between border-b border-ink/10 bg-white px-4 py-3 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} aria-label="Open menu" className="text-ink lg:hidden">
          <Menu size={22} />
        </button>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="hidden text-sm text-ink/60 hover:text-brand-red sm:inline"
        >
          View Site ↗
        </a>
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        {role && (
          <span className="hidden rounded-pill bg-surface-off px-3 py-1 text-xs font-medium text-ink/60 sm:inline">
            {role === "SUPER_ADMIN" ? "Super Admin" : "Editor"}
          </span>
        )}
        <button onClick={handleLogout} className="text-sm text-error">
          Sign Out
        </button>
      </div>
    </header>
  );
}
