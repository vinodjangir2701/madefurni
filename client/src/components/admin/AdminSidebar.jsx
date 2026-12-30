"use client";

import Link from "next/link";
import { AdminNav } from "./AdminNav";
import Image from "next/image";

// Desktop only — hidden below lg, where AdminMobileNav (a Drawer) takes
// over via the hamburger button in AdminTopbar. This was previously
// always-rendered at a fixed 240px regardless of viewport, which is the
// root cause of the admin panel not being responsive at all.
export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen flex-col self-start border-r border-ink/10 bg-ink lg:flex">
      <Link href="/admin" className="flex items-center gap-2 px-5 py-5">
        <Image
          src="/images/color_logo_icon.svg"
          alt=""
          unoptimized
          width={42}
          height={42}
        />
        <span className="font-display text-base font-bold text-white">
          <span className="ml-1 text-xs font-normal text-white/40">admin</span>
        </span>
      </Link>
      <AdminNav />
    </aside>
  );
}
