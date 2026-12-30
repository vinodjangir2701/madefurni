"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const EMPTY_VALUES = {
  title: "",
  slug: "",
  client: "",
  location: "",
  story: "",
  problem: "",
  solution: "",
  categoryId: "",
};

export function ProjectForm({ projectId, initialValues }) {
  const router = useRouter();
  const { show } = useToast();
  const [values, setValues] = useState(initialValues ?? EMPTY_VALUES);
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axiosClient
      .get("/api/admin/projects/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  function set(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    const url = projectId ? `/api/admin/projects/${projectId}` : `/api/admin/projects`;

    try {
      await axiosClient({ method: projectId ? "PUT" : "POST", url: url, data: values });

      show(projectId ? "Project updated." : "Project created.", "success");
      router.push("/admin/projects");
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Client"
          value={values.client}
          onChange={(e) => set("client", e.target.value)}
        />
        <Input
          label="Location"
          value={values.location}
          onChange={(e) => set("location", e.target.value)}
        />
      </div>

      <Textarea
        label="Story"
        rows={3}
        value={values.story}
        onChange={(e) => set("story", e.target.value)}
      />
      <Textarea
        label="Problem"
        rows={3}
        value={values.problem}
        onChange={(e) => set("problem", e.target.value)}
      />
      <Textarea
        label="Solution"
        rows={3}
        value={values.solution}
        onChange={(e) => set("solution", e.target.value)}
      />

      <div className="flex gap-3">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Saving…" : "Save Project"}
        </Button>
        <Button href="/admin/projects" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}
