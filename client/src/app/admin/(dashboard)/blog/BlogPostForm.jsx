"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const EMPTY_VALUES = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  categoryId: "",
  coverId: null,
};

export function BlogPostForm({ postId, initialValues }) {
  const router = useRouter();
  const { show } = useToast();
  const [values, setValues] = useState(initialValues ?? EMPTY_VALUES);
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axiosClient
      .get("/api/admin/blog/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  function set(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    const url = postId ? `/api/admin/blog/${postId}` : `/api/admin/blog`;

    try {
      await axiosClient({ method: postId ? "PUT" : "POST", url: url, data: values });

      show(postId ? "Post updated." : "Post created.", "success");
      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      show(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex max-w-2xl flex-col gap-4">
      <Input
        label="Title"
        required
        value={values.title}
        onChange={(e) => set("title", e.target.value)}
      />

      <Input
        label="Slug"
        hint="Used in the URL — lowercase, hyphens only."
        required
        pattern="[a-z0-9]+(-[a-z0-9]+)*"
        value={values.slug}
        onChange={(e) => set("slug", e.target.value)}
      />

      <Select
        label="Category"
        required
        placeholder="Select a category"
        value={values.categoryId}
        onChange={(e) => set("categoryId", e.target.value)}
        options={categories.map((c) => ({ value: c.id, label: c.name }))}
      />

      <div>
        <span className="mb-1.5 block text-sm font-medium text-ink">Cover image (optional)</span>
        <ImagePicker value={values.coverId} onChange={(id) => set("coverId", id)} />
      </div>

      <Input
        label="Excerpt"
        hint="Short — used in listing cards."
        value={values.excerpt}
        onChange={(e) => set("excerpt", e.target.value)}
      />

      <Textarea
        label="Content"
        hint="Plain text/Markdown for now — swap for a rich text editor once one is chosen."
        rows={10}
        className="font-mono text-xs"
        value={values.content}
        onChange={(e) => set("content", e.target.value)}
      />

      <div className="flex gap-3">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Saving…" : "Save Post"}
        </Button>
        <Button href="/admin/blog" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}
