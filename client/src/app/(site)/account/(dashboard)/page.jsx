import { accountFetch } from "@/api/accountFetch";
import { Button } from "@/components/ui/Button";

export default async function AccountOverviewPage() {
  const [bookings, estimates, uploads] = await Promise.all([
    accountFetch("/api/account/bookings"),
    accountFetch("/api/account/estimates"),
    accountFetch("/api/account/uploads"),
  ]);

  const counts = {
    bookings: bookings?.length ?? 0,
    estimates: estimates?.length ?? 0,
    uploads: uploads?.length ?? 0,
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Account</h1>
      <p className="mt-1 text-sm text-ink/60">Track your bookings, estimates, and photo uploads.</p>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <p className="text-sm text-ink/60">Bookings</p>
          <p className="mt-1 font-display text-3xl font-bold text-ink">{counts.bookings}</p>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <p className="text-sm text-ink/60">Estimates</p>
          <p className="mt-1 font-display text-3xl font-bold text-ink">{counts.estimates}</p>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <p className="text-sm text-ink/60">Uploads</p>
          <p className="mt-1 font-display text-3xl font-bold text-ink">{counts.uploads}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/book-carpenter" variant="accent" size="sm">
          Book a Carpenter
        </Button>
        <Button href="/estimate" variant="outline" size="sm">
          Get an Estimate
        </Button>
        <Button href="/upload-damage-photo" variant="outline" size="sm">
          Upload Damage Photo
        </Button>
      </div>
    </div>
  );
}
