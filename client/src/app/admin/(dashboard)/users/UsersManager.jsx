"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { useToast } from "@/components/ui/Toast";
import { axiosClient } from "@/utils/helper";

const ROLE_OPTIONS = [
  { value: "EDITOR", label: "Editor" },
  { value: "SUPER_ADMIN", label: "Super Admin" },
];

export function UsersManager({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  async function handleAdd(event) {
    event.preventDefault();
    const formElement = event.currentTarget; // await ke baad currentTarget null ho jata hai
    setSaving(true);

    const form = new FormData(formElement);
    try {
      const { data: created } = await axiosClient.post(`/api/admin/users`, {
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
        role: form.get("role"),
      });
      setUsers((prev) => [...prev, created]);
      formElement.reset();
      show("Admin user created.", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Couldn't create user.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white shadow-card">
        {users.length === 0 && <p className="p-4 text-sm text-ink/50">No admin users found.</p>}
        {users.map((u) => (
          <div key={u.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-medium text-ink">
                {u.name}{" "}
                <Badge tone={u.role === "SUPER_ADMIN" ? "brand" : "neutral"}>
                  {u.role.replace("_", " ")}
                </Badge>
              </p>
              <p className="text-sm text-ink/50">{u.email}</p>
            </div>
            <DeleteButton
              itemLabel="user"
              refreshOnSuccess={false}
              onDeleted={() => setUsers((prev) => prev.filter((x) => x.id !== u.id))}
              onDelete={() => axiosClient.delete(`/api/admin/users/${u.id}`)}
            />
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="flex h-fit flex-col gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-card"
      >
        <h2 className="font-medium text-ink">Add Admin User</h2>
        <Input name="name" required label="Name" />
        <Input name="email" type="email" required label="Email" />
        <Input
          name="password"
          type="password"
          required
          minLength={8}
          label="Password"
          hint="Minimum 8 characters."
        />
        <Select name="role" required defaultValue="EDITOR" label="Role" options={ROLE_OPTIONS} />
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? "Creating…" : "Add User"}
        </Button>
      </form>
    </div>
  );
}
