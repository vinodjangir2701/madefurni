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
  summary: "",
  description: "",
  categoryId: "",
};

export function ServiceForm({ serviceId, initialValues }) {
  const router = useRouter();
  const { show } = useToast();
  const [values, setValues] = useState(initialValues ?? EMPTY_VALUES);
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axiosClient
      .get("/api/admin/services/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  function set(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    const url = serviceId ? `/api/admin/services/${serviceId}` : `/api/admin/services`;

    try {
      await axiosClient({ method: serviceId ? "PUT" : "POST", url: url, data: values });

      show(serviceId ? "Service updated." : "Service created.", "success");
      router.push("/admin/services");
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

      <Input
        label="Summary"
        hint="Short — used in listing cards."
        value={values.summary}
        onChange={(e) => set("summary", e.target.value)}
      />

      <Textarea
        label="Description"
        rows={5}
        value={values.description}
        onChange={(e) => set("description", e.target.value)}
      />

      <div className="flex gap-3">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Saving…" : "Save Service"}
        </Button>
        <Button href="/admin/services" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}
