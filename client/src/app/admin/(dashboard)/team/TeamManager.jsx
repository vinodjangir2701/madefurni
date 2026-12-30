"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const API = process.env.NEXT_PUBLIC_API_URL;

export function TeamManager({ initialMembers }) {
  const [members, setMembers] = useState(initialMembers);
  const [mediaId, setMediaId] = useState(null);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleAdd(event) {
    event.preventDefault();
    const formElement = event.currentTarget; // await ke baad currentTarget null ho jata hai
    setSaving(true);

    const form = new FormData(formElement);
    try {
      const { data: created } = await axiosClient.post(`/api/admin/team`, {
        name: form.get("name"),
        role: form.get("role"),
        bio: form.get("bio") || undefined,
        sortOrder: members.length,
        mediaId: mediaId ?? undefined,
      });
      setMembers((prev) => [...prev, created]);
      formElement.reset();
      setMediaId(null);
      show("Team member added.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white shadow-card">
        {members.length === 0 && <p className="p-4 text-sm text-ink/50">No team members yet.</p>}
        {members.map((m) => (
          <div key={m.id} className="flex items-start justify-between gap-4 p-4">
            <div className="flex items-start gap-3">
              {m.media ? (
                // eslint-disable-next-line @next/next/no-img-element -- admin-only tool, arbitrary upload host
                <img
                  src={`${API}${m.media.url}`}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="h-10 w-10 shrink-0 rounded-full bg-surface-off" aria-hidden />
              )}
              <div>
                <p className="font-medium text-ink">{m.name}</p>
                <p className="text-sm text-ink/50">{m.role}</p>
                {m.bio && <p className="mt-1 text-sm text-ink/60">{m.bio}</p>}
              </div>
            </div>
            <DeleteButton
              itemLabel="team member"
              refreshOnSuccess={false}
              onDeleted={() => setMembers((prev) => prev.filter((x) => x.id !== m.id))}
              onDelete={() => axiosClient.delete(`/api/admin/team/${m.id}`)}
            />
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="flex h-fit flex-col gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-card"
      >
        <h2 className="font-medium text-ink">Add Team Member</h2>
        <Input name="name" required placeholder="Name" />
        <Input name="role" required placeholder="Role" />
        <Textarea name="bio" rows={2} placeholder="Short bio (optional)" />
        <div>
          <span className="mb-1 block text-sm text-ink/60">Photo (optional)</span>
          <ImagePicker value={mediaId} onChange={setMediaId} />
        </div>
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? "Saving…" : "Add Team Member"}
        </Button>
      </form>
    </div>
  );
}
