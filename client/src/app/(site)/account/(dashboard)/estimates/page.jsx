import { accountFetch } from "@/api/accountFetch";

export default async function AccountEstimatesPage() {
  const estimates = (await accountFetch("/api/account/estimates")) ?? [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Estimates</h1>
      {estimates.length === 0 ? (
        <p className="mt-6 text-sm text-ink/50">You haven&apos;t requested any estimates yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {estimates.map((e) => (
            <div key={e.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink">
                  {e.spaceType} {e.size && `· ${e.size}`}
                </p>
                <span className="rounded-pill bg-surface-off px-3 py-1 text-xs">{e.status}</span>
              </div>
              <p className="mt-1 text-sm text-brand-red">
                ₹{Number(e.estimatedMin).toLocaleString("en-IN")} – ₹
                {Number(e.estimatedMax).toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-ink/40">
                Requested {new Date(e.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
