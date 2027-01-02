"use client";

import { useState } from "react";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { VoiceTextarea } from "@/components/ui/VoiceTextarea";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const WORK_TYPES = [
  "Kitchen",
  "Wardrobe",
  "Furniture Repair",
  "Interior Wrapping",
  "Office Furniture",
].map((t) => ({ value: t, label: t }));
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 5;
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8MB — matches apps/api/src/middlewares/upload.ts

export function DamageUploadForm() {
  const [status, setStatus] = useState("idle");
  const [files, setFiles] = useState([]);
  const { show } = useToast();

  // Client-side validation is a UX nicety only — the server re-validates
  // MIME type, size, and count independently (brief §11: never trust
  // client-side validation alone).
  function handleFileChange(event) {
    const selected = Array.from(event.target.files ?? []);

    if (selected.length > MAX_FILES) {
      show(`Please select up to ${MAX_FILES} photos.`, "error");
      return;
    }
    const invalid = selected.find((f) => !ALLOWED_TYPES.includes(f.type) || f.size > MAX_FILE_SIZE);
    if (invalid) {
      show(`${invalid.name} isn't a supported image or is over 8MB.`, "error");
      return;
    }
    setFiles(selected);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (files.length === 0) {
      show("Please attach at least one photo.", "error");
      return;
    }
    setStatus("loading");

    const form = new FormData(event.currentTarget);
    const body = new FormData();
    body.append("name", form.get("name"));
    body.append("phone", form.get("phone"));
    if (form.get("email")) body.append("email", form.get("email"));
    if (form.get("location")) body.append("location", form.get("location"));
    body.append("workType", form.get("workType"));
    if (form.get("description")) body.append("description", form.get("description"));
    files.forEach((file) => body.append("photos", file));

    try {
      await axiosClient.post(`/api/damage-uploads`, body);
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      show(err instanceof Error ? err.message : "Upload failed", "error");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-ink/10 bg-white p-8 text-center">
        <CheckCircle2 size={32} className="mx-auto text-success" />
        <h2 className="mt-3 font-display text-2xl font-bold text-ink">Photos received!</h2>
        <p className="mt-3 text-sm text-ink/70">
          We&apos;ll review your photos and follow up with a 15-minute WhatsApp quote.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl rounded-lg border border-ink/10 bg-white p-6 lg:p-8 shadow-2xl shadow-ink/10"
    >
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed border-brand-red/40 px-4 py-8 text-center hover:border-brand-red/70">
        <UploadCloud size={28} className="text-brand-red/60" />
        <span className="text-sm font-medium text-ink">Click to select photos</span>
        <span className="text-xs text-ink/50">
          Up to {MAX_FILES} photos, JPEG/PNG/WEBP, 8MB each.
        </span>
        {files.length > 0 && (
          <span className="text-xs font-medium text-brand-red">
            {files.length} photo(s) selected
          </span>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Input name="name" required label="Name" />
        <Input name="phone" required label="Phone" />
        <Input name="email" type="email" label="Email (optional)" />
        <Input name="location" label="Location" />
        <div className="md:col-span-2">
          <Select
            name="workType"
            required
            placeholder="Select type of work"
            label="Type of Work"
            options={WORK_TYPES}
          />
        </div>
        <div className="md:col-span-2">
          <VoiceTextarea
            name="description"
            rows={3}
            label="Description (optional)"
            placeholder="Kya toota ya kharab hua hai? Likhein ya bolkar batayein"
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="accent"
        className="mt-5 w-full justify-center"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Uploading…" : "Submit for WhatsApp Quote →"}
      </Button>
    </form>
  );
}
