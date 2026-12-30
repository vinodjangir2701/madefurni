"use client";

import { useState } from "react";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const API = process.env.NEXT_PUBLIC_API_URL;

const STAGE_OPTIONS = [
  { value: "gallery", label: "Gallery" },
  { value: "before", label: "Before" },
  { value: "after", label: "After" },
];

export function GalleryManager({
  addEndpoint,
  deleteEndpointBase,
  images: initialImages,
  withStage = false,
}) {
  const [images, setImages] = useState(initialImages);
  const [pendingMediaId, setPendingMediaId] = useState(null);
  const [stage, setStage] = useState("gallery");
  const [adding, setAdding] = useState(false);
  const { show } = useToast();

  async function handleAdd() {
    if (!pendingMediaId) return;
    setAdding(true);
    try {
      const { data: created } = await axiosClient.post(
        `${addEndpoint}`,
        withStage ? { mediaId: pendingMediaId, stage } : { mediaId: pendingMediaId },
      );
      setImages((prev) => [...prev, created]);
      setPendingMediaId(null);
      show("Image added.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Couldn't add image.", "error");
    } finally {
      setAdding(false);
    }
  }

  return (
    <div>
      {images.length === 0 ? (
        <p className="text-sm text-ink/50">No gallery images yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((img) => (
            <div key={img.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- admin-only tool */}
              <img
                src={`${API}${img.media.url}`}
                alt={img.media.altText ?? ""}
                className="aspect-square w-full rounded-md object-cover"
              />
              {withStage && img.stage && (
                <span className="absolute left-1 top-1 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] capitalize text-white">
                  {img.stage}
                </span>
              )}
              <div className="absolute bottom-1 right-1">
                <DeleteButton
                  itemLabel="image"
                  refreshOnSuccess={false}
                  onDeleted={() => setImages((prev) => prev.filter((i) => i.id !== img.id))}
                  onDelete={() => axiosClient.delete(`${deleteEndpointBase}/${img.id}`)}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-end gap-3 rounded-md border border-dashed border-ink/15 p-3">
        <div className="flex-1">
          <span className="mb-1 block text-xs text-ink/50">
            Pick an image from the Media Library
          </span>
          <ImagePicker value={pendingMediaId} onChange={setPendingMediaId} />
        </div>
        {withStage && (
          <div className="w-32">
            <Select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              options={STAGE_OPTIONS}
            />
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={handleAdd}
          disabled={!pendingMediaId || adding}
        >
          {adding ? "Adding…" : "Add to gallery"}
        </Button>
      </div>
    </div>
  );
}
