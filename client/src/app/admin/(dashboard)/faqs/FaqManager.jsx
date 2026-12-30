"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Badge } from "@/components/ui/Badge";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

export function FaqManager({ initialFaqs }) {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleAdd(event) {
    event.preventDefault();
    const formElement = event.currentTarget; // await ke baad currentTarget null ho jata hai
    setSaving(true);

    const form = new FormData(formElement);
    try {
      const { data: created } = await axiosClient.post(`/api/admin/faqs`, {
        question: form.get("question"),
        answer: form.get("answer"),
        page: form.get("page") || "global",
        sortOrder: faqs.length,
      });
      setFaqs((prev) => [...prev, created]);
      formElement.reset();
      show("FAQ added.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white shadow-card">
        {faqs.length === 0 && <p className="p-4 text-sm text-ink/50">No FAQs yet.</p>}
        {faqs.map((faq) => (
          <div key={faq.id} className="flex items-start justify-between gap-4 p-4">
            <div>
              <Badge>{faq.page}</Badge>
              <p className="mt-1 font-medium text-ink">{faq.question}</p>
              <p className="mt-1 text-sm text-ink/60">{faq.answer}</p>
            </div>
            <DeleteButton
              itemLabel="FAQ"
              refreshOnSuccess={false}
              onDeleted={() => setFaqs((prev) => prev.filter((f) => f.id !== faq.id))}
              onDelete={() => axiosClient.delete(`/api/admin/faqs/${faq.id}`)}
            />
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="flex h-fit flex-col gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-card"
      >
        <h2 className="font-medium text-ink">Add FAQ</h2>
        <Input name="question" required placeholder="Question" />
        <Textarea name="answer" required rows={3} placeholder="Answer" />
        <Input name="page" placeholder="Page (default: global)" />
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? "Saving…" : "Add FAQ"}
        </Button>
      </form>
    </div>
  );
}
