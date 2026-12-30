import { adminFetch } from "@/api/adminFetch";
import { BookingsGrid } from "./BookingsGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminBookingsPage() {
  const bookings = (await adminFetch("/api/admin/leads/bookings")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Bookings" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Booking requests</h1>
      <div className="mt-6">
        <BookingsGrid rows={bookings} />
      </div>
    </div>
  );
}
