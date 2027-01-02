import { mediaUrl } from "@/utils/media";
import { accountFetch } from "@/api/accountFetch";

export default async function AccountUploadsPage() {
  const uploads = (await accountFetch("/api/account/uploads")) ?? [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Uploads</h1>
      {uploads.length === 0 ? (
        <p className="mt-6 text-sm text-ink/50">You haven&apos;t uploaded any damage photos yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {uploads.map((u) => (
            <div key={u.id} className="rounded-lg border border-ink/10 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink">{u.workType}</p>
                <span className="rounded-pill bg-surface-off px-3 py-1 text-xs">{u.status}</span>
              </div>
              <div className="mt-2 flex gap-2">
                {u.images.map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element -- arbitrary upload host
                  <img
                    key={img.id}
                    src={mediaUrl(img.url)}
                    alt=""
                    className="h-14 w-14 rounded-sm object-cover"
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-ink/40">
                Uploaded {new Date(u.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
