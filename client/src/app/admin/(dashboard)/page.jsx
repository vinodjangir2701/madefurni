import { adminFetch } from "@/api/adminFetch";

const CARDS = [
  {
    key: "contacts",
    label: "Contact requests",
    href: "/admin/contacts",
    icon: "✉️",
    accent: "bg-brand-red/10 text-brand-red",
  },
  {
    key: "bookings",
    label: "Booking requests",
    href: "/admin/bookings",
    icon: "🛠️",
    accent: "bg-gold/20 text-ink",
  },
  {
    key: "estimates",
    label: "Estimate requests",
    href: "/admin/estimates",
    icon: "🧮",
    accent: "bg-taupe/15 text-taupe",
  },
  {
    key: "damageUploads",
    label: "Damage uploads",
    href: "/admin/uploads",
    icon: "📸",
    accent: "bg-success/10 text-success",
  },
  {
    key: "customers",
    label: "Customer accounts",
    href: "/admin/customers",
    icon: "👤",
    accent: "bg-brand-red/10 text-brand-red",
  },
  {
    key: "projects",
    label: "Published projects",
    href: "/admin/projects",
    icon: "🏗️",
    accent: "bg-gold/20 text-ink",
  },
  {
    key: "services",
    label: "Published services",
    href: "/admin/services",
    icon: "🧰",
    accent: "bg-taupe/15 text-taupe",
  },
];

export default async function AdminDashboardPage() {
  const counts = await adminFetch("/api/admin/dashboard");

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Overview</h1>
      <p className="mt-1 text-sm text-ink/60">
        A quick look at inbound leads, customer accounts, and published content. Click through to
        review and action any of them.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CARDS.map(({ key, label, href, icon, accent }) => (
          <a
            key={key}
            href={href}
            className="group rounded-lg border border-ink/10 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${accent}`}
            >
              {icon}
            </span>
            <p className="mt-3 text-sm text-ink/60">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink">
              {counts ? counts[key] : "—"}
            </p>
          </a>
        ))}
      </div>

      {!counts && (
        <p className="mt-6 text-sm text-error">
          Couldn&apos;t load dashboard counts — check the API is running and reachable.
        </p>
      )}
    </div>
  );
}
