import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Wrench, Calculator, Camera, User } from "lucide-react";
import { AccountLogoutButton } from "./AccountLogoutButton";
import { accountFetch } from "@/api/accountFetch";

const NAV_LINKS = [
  { label: "Overview", href: "/account", icon: LayoutDashboard },
  { label: "My Bookings", href: "/account/bookings", icon: Wrench },
  { label: "My Estimates", href: "/account/estimates", icon: Calculator },
  { label: "My Uploads", href: "/account/uploads", icon: Camera },
  { label: "My Profile", href: "/account/profile", icon: User },
];

async function getCustomer() {
  return accountFetch("/api/account/me");
}

export default async function AccountDashboardLayout({ children }) {
  const customer = await getCustomer();
  if (!customer) redirect("/account/login");

  return (
    <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <p className="mb-4 text-sm text-ink/60">
            Signed in as
            <br />
            <span className="font-medium text-ink">{customer.name}</span>
          </p>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-ink/80 hover:bg-surface-off"
                >
                  <Icon size={16} className="text-ink/40" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <AccountLogoutButton />
        </aside>
        <main>{children}</main>
      </div>
    </section>
  );
}
