import { accountFetch } from "@/api/accountFetch";

export default async function AccountBookingsPage() {
  const bookings = (await accountFetch("/api/account/bookings")) ?? [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="mt-6 text-sm text-ink/50">You haven&apos;t made any booking requests yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink">{b.serviceType}</p>
                <span className="rounded-pill bg-surface-off px-3 py-1 text-xs">{b.status}</span>
              </div>
              <p className="mt-1 text-sm text-ink/60">
                {b.preferredDate
                  ? new Date(b.preferredDate).toLocaleDateString("en-IN")
                  : "No date set"}
                {b.preferredTime ? ` · ${b.preferredTime}` : ""}
              </p>
              <p className="mt-1 text-xs text-ink/40">
                Requested {new Date(b.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
