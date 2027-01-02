"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const API = process.env.NEXT_PUBLIC_API_URL;

export function MediaManager({ initialMedia, initialHasMore }) {
  const [media, setMedia] = useState(initialMedia);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loadingMore, setLoadingMore] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { show } = useToast();

  

  async function handleLoadMore() {
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const { data } = await axiosClient.get(`/api/admin/media?page=${nextPage}`);
      setMedia((prev) => [...prev, ...data.items]);


      setPage(nextPage);
      setHasMore(data.hasMore);
    } catch (err) {
      show(err instanceof Error ? err.message : "Couldn't load more.", "error");
    } finally {
      setLoadingMore(false);
    }
  }

  async function handleUpload(event) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    setUploading(true);

    const body = new FormData();
    files.forEach((file) => body.append("files", file));

    try {
      const { data: created } = await axiosClient.post("/api/admin/media", body);
      setMedia((prev) => [...created, ...prev]);


      show(`${created.length} file(s) uploaded.`, "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Upload failed", "error");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleAltTextSave(id, altText) {
    try {
      await axiosClient.put(`/api/admin/media/${id}`, { altText });
      setMedia((prev) => prev.map((m) => (m.id === id ? { ...m, altText } : m)));
    } catch (err) {
      show(err.message, "error");
    }
  }

  return (
    <div className="mt-6">
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-ink/15 bg-white p-8 text-center hover:border-brand-red/40">
        <UploadCloud size={28} className="text-ink/30" />
        <span className="text-sm font-medium text-ink">Click to upload images</span>
        <span className="text-xs text-ink/50">
          Up to 10 images at once, JPEG/PNG/WEBP, 8MB each.
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleUpload}
          disabled={uploading}
          className="hidden"
        />
      </label>
      {uploading && <p className="mt-2 text-xs text-ink">Uploading…</p>}

      {
      media.length === 0 
      ?
      (
        <p className="mt-6 text-sm text-ink/50">No media uploaded yet.</p>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {media.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-ink/10 bg-white p-3 shadow-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary external upload host */}
                <img
                  src={`${API}${item.url}`}
                  alt={item.altText ?? ""}
                  className="mb-2 aspect-square w-full rounded object-cover"
                />
                <input
                  defaultValue={item.altText ?? ""}
                  placeholder="Alt text"
                  onBlur={(e) => handleAltTextSave(item.id, e.target.value)}
                  className="w-full rounded border border-ink/15 px-2 py-1 text-xs focus:border-brand-red focus:outline-hidden"
                />
                <div className="mt-2">
                  <DeleteButton
                    itemLabel="file"
                    refreshOnSuccess={false}
                    onDeleted={() => setMedia((prev) => prev.filter((m) => m.id !== item.id))}
                    onDelete={() => axiosClient.delete(`/api/admin/media/${item.id}`)}
                  />
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="rounded-md border border-ink/15 px-4 py-2 text-sm text-ink hover:border-brand-red disabled:opacity-50"
              >
                {loadingMore ? "Loading…" : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
