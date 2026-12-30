"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  Wrench,
  Calculator,
  Camera,
  Users,
  Building2,
  Package,
  Star,
  HelpCircle,
  UserRound,
  Newspaper,
  Image as ImageIcon,
  DollarSign,
  Search,
  Settings,
  ShieldCheck,
} from "lucide-react";

const NAV_SECTIONS = [
  {
    title: "Dashboard",
    links: [{ label: "Overview", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "Leads",
    links: [
      { label: "Contacts", href: "/admin/contacts", icon: Mail },
      { label: "Bookings", href: "/admin/bookings", icon: Wrench },
      { label: "Estimates", href: "/admin/estimates", icon: Calculator },
      { label: "Damage Uploads", href: "/admin/uploads", icon: Camera },
      { label: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    title: "Content",
    links: [
      { label: "Projects", href: "/admin/projects", icon: Building2 },
      { label: "Services", href: "/admin/services", icon: Package },
      { label: "Testimonials", href: "/admin/testimonials", icon: Star },
      { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
      { label: "Team", href: "/admin/team", icon: UserRound },
      { label: "Blog", href: "/admin/blog", icon: Newspaper },
      { label: "Media", href: "/admin/media", icon: ImageIcon },
    ],
  },
  {
    title: "Website",
    links: [
      { label: "Estimator Config", href: "/admin/estimator-config", icon: DollarSign },
      { label: "SEO", href: "/admin/seo", icon: Search },
      { label: "Site Settings", href: "/admin/settings", icon: Settings },
    ],
  },
  {
    title: "System",
    links: [{ label: "Admin Users", href: "/admin/users", icon: ShieldCheck }],
  },
];

export function AdminNav({ onNavigate }) {
  const pathname = usePathname();

  return (
    <nav className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.title} className="mb-6">
          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-white/30">
            {section.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {section.links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/admin" && pathname?.startsWith(link.href));
              const Icon = link.icon;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors ${isActive ? "bg-brand-red text-white" : "text-white/70 hover:bg-white/5 hover:text-white"}`}
                  >
                    <Icon size={16} className={isActive ? "text-white" : "text-white/40"} />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
