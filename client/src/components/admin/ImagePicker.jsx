"use client";

import { mediaUrl } from "@/utils/media";
import { useEffect, useState } from "react";
import { axiosClient } from "@/utils/helper";

/**
 * Single-image picker for fields that hold one `mediaId` (Testimonial,
 * TeamMember, BlogPost cover). Fetches the media list lazily — only when
 * the picker is opened — so forms that never touch it don't pay for the
 * request. For multi-image fields (Project/Service galleries) see
 * MultiImagePicker instead, which manages a join-table relation rather
 * than a single foreign key.
 */
export function ImagePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [media, setMedia] = useState(null);
  const selected = media?.find((m) => m.id === value);

  useEffect(() => {
    if (!open || media !== null) return;
    // Fetch a generous single page — the picker is a quick-select list,
    // not a browsing UI, so it doesn't need its own Load More control.
    axiosClient
      .get("/api/admin/media?limit=100")
      .then(({ data }) => setMedia(data.items ?? []))
      .catch(() => setMedia([]));
  }, [open, media]);

  return (
    <div>
      <div className="flex items-center gap-3">
        {selected ? (
          // eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary upload host
          <img src={mediaUrl(selected.url)} alt="" className="h-14 w-14 rounded-sm object-cover" />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-surface-off text-xs text-ink/40">
            None
          </div>
        )}
        <button type="button" onClick={() => setOpen((o) => !o)} className="text-sm text-brand-red">
          {open ? "Close" : selected ? "Change image" : "Choose image"}
        </button>
        {selected && (
          <button type="button" onClick={() => onChange(null)} className="text-sm text-ink/50">
            Remove
          </button>
        )}
      </div>

      {open && (
        <div className="mt-3 grid max-h-64 grid-cols-4 gap-2 overflow-y-auto rounded-md border border-ink/10 p-2 sm:grid-cols-6">
          {media === null && <p className="col-span-full text-xs text-ink/40">Loading…</p>}
          {media?.length === 0 && (
            <p className="col-span-full text-xs text-ink/40">
              No media uploaded yet — add some in the Media Library first.
            </p>
          )}
          {media?.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onChange(item.id);
                setOpen(false);
              }}
              className={`aspect-square overflow-hidden rounded-sm border-2 ${item.id === value ? "border-brand-red" : "border-transparent"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary upload host */}
              <img src={mediaUrl(item.url)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
