"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Badge } from "@/components/ui/Badge";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const API = process.env.NEXT_PUBLIC_API_URL;
const RATING_OPTIONS = [5, 4, 3, 2, 1].map((n) => ({
  value: String(n),
  label: `${n} star${n > 1 ? "s" : ""}`,
}));

export function TestimonialManager({ initialTestimonials }) {
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [mediaId, setMediaId] = useState(null);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleAdd(event) {
    event.preventDefault();
    const formElement = event.currentTarget; // await ke baad currentTarget null ho jata hai
    setSaving(true);

    const form = new FormData(formElement);
    try {
      const { data: created } = await axiosClient.post(`/api/admin/testimonials`, {
        name: form.get("name"),
        role: form.get("role") || undefined,
        quote: form.get("quote"),
        rating: Number(form.get("rating")) || 5,
        isFeatured: form.get("isFeatured") === "on",
        mediaId: mediaId ?? undefined,
      });
      setTestimonials((prev) => [created, ...prev]);
      formElement.reset();
      setMediaId(null);
      show("Testimonial added.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white shadow-card">
        {testimonials.length === 0 && (
          <p className="p-4 text-sm text-ink/50">No testimonials yet.</p>
        )}
        {testimonials.map((t) => (
          <div key={t.id} className="flex items-start justify-between gap-4 p-4">
            <div className="flex items-start gap-3">
              {t.media ? (
                // eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary upload host
                <img
                  src={`${API}${t.media.url}`}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="h-10 w-10 shrink-0 rounded-full bg-surface-off" aria-hidden />
              )}
              <div>
                <p className="font-medium text-ink">
                  {t.name} {t.role && <span className="font-normal text-ink/50">— {t.role}</span>}
                  {t.isFeatured && <Badge tone="warning">Featured</Badge>}
                </p>
                <p className="mt-1 text-sm text-ink/60">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-1 flex text-gold">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>
            <DeleteButton
              itemLabel="testimonial"
              refreshOnSuccess={false}
              onDeleted={() => setTestimonials((prev) => prev.filter((x) => x.id !== t.id))}
              onDelete={() => axiosClient.delete(`/api/admin/testimonials/${t.id}`)}
            />
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="flex h-fit flex-col gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-card"
      >
        <h2 className="font-medium text-ink">Add Testimonial</h2>
        <Input name="name" required placeholder="Name" />
        <Input name="role" placeholder="Role (optional)" />
        <Textarea name="quote" required rows={3} placeholder="Quote" />
        <Select name="rating" defaultValue="5" options={RATING_OPTIONS} />
        <Checkbox name="isFeatured" label="Feature on homepage" />
        <div>
          <span className="mb-1 block text-sm text-ink/60">Photo (optional)</span>
          <ImagePicker value={mediaId} onChange={setMediaId} />
        </div>
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? "Saving…" : "Add Testimonial"}
        </Button>
      </form>
    </div>
  );
}
