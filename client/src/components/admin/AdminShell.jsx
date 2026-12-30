"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { AdminNav } from "./AdminNav";
import { Drawer } from "@/components/ui/Drawer";
import Image from "next/image";

export function AdminShell({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-off lg:grid lg:grid-cols-[240px_1fr]">
      <AdminSidebar />

      <div className="flex min-h-screen flex-col">
        <AdminTopbar onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>

      <Drawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} side="left">
        <div className="-m-5 flex h-[calc(100%+2.5rem)] flex-col bg-ink">
          <Link
            href="/admin"
            onClick={() => setMobileNavOpen(false)}
            className="flex items-center gap-2 px-5 py-5"
          >
            <Image
              src="/images/color_logo_icon.svg"
              alt=""
              unoptimized
              width={32}
              height={32}
            />
            <span className="font-display font-bold text-white inline-block flex-1">
              <Image
                src="/images/madefurni-white-logo.svg"
                alt=""
                unoptimized
                width={100}
                height={100}
              />
              
            </span>
          </Link>
          <AdminNav onNavigate={() => setMobileNavOpen(false)} />
        </div>
      </Drawer>
    </div>
  );
}
