"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { axiosClient } from "@/utils/helper";

function LookupSection({ title, items, onAdd, onDelete, extraField }) {
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    await onAdd(new FormData(event.currentTarget));
    formElement.reset();
    setSaving(false);
  }

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4">
      <h2 className="font-medium text-ink">{title}</h2>
      <ul className="mt-3 divide-y divide-ink/5">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between py-2 text-sm">
            <span>
              {item.name}
              {"priceFrom" in item && (
                <span className="ml-2 text-ink/40">From ₹{item.priceFrom}</span>
              )}
            </span>
            <button onClick={() => onDelete(item.id)} className="text-error">
              Remove
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="py-2 text-sm text-ink/40">None yet.</li>}
      </ul>
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          name="name"
          required
          placeholder="Name"
          className="flex-1 rounded-md border border-ink/15 px-2 py-1.5 text-sm"
        />
        {extraField && (
          <input
            name={extraField.name}
            type={extraField.type}
            required
            placeholder={extraField.label}
            className="w-28 rounded-md border border-ink/15 px-2 py-1.5 text-sm"
          />
        )}
        <Button type="submit" variant="outline" size="sm" disabled={saving}>
          Add
        </Button>
      </form>
    </div>
  );
}

function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function EstimatorConfigManager({
  initialFurnitureTypes,
  initialMaterials,
  initialHardware,
  initialConfigurations,
}) {
  const [furnitureTypes, setFurnitureTypes] = useState(initialFurnitureTypes);
  const [materials, setMaterials] = useState(initialMaterials);
  const [hardware, setHardware] = useState(initialHardware);
  const [configurations, setConfigurations] = useState(initialConfigurations);
  const [configError, setConfigError] = useState(null);

  async function addLookup(endpoint, form, setter, extraKey) {
    const name = form.get("name");
    const body = { name, slug: slugify(name) };
    if (extraKey) body[extraKey] = Number(form.get(extraKey));

    try {
      const { data: created } = await axiosClient.post(`/api/admin/estimator/${endpoint}`, body);
      setter((prev) => [...prev, created]);
    } catch (err) {
      setConfigError(err.message);
    }
  }

  async function deleteLookup(endpoint, id, setter) {
    setConfigError(null);
    try {
      await axiosClient.delete(`/api/admin/estimator/${endpoint}/${id}`);
      setter((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setConfigError(err.message);
    }
  }

  async function handleAddConfiguration(event) {
    event.preventDefault();
    setConfigError(null);
    const form = new FormData(event.currentTarget);

    const body = {
      spaceType: form.get("spaceType"),
      size: form.get("size") || undefined,
      furnitureTypeId: form.get("furnitureTypeId"),
      materialId: form.get("materialId") || undefined,
      hardwareId: form.get("hardwareId") || undefined,
      unitPriceMin: Number(form.get("unitPriceMin")),
      unitPriceMax: Number(form.get("unitPriceMax")),
      isActive: true,
    };

    const formElement = event.target;
    let created;
    try {
      ({ data: created } = await axiosClient.post("/api/admin/estimator/configurations", body));
    } catch (err) {
      setConfigError(err.message);
      return;
    }
    const furnitureType = furnitureTypes.find((f) => f.id === created.furnitureTypeId);
    setConfigurations((prev) => [
      { ...created, furnitureType, material: null, hardware: null },
      ...prev,
    ]);
    formElement.reset();
  }

  async function handleDeleteConfiguration(id) {
    try {
      await axiosClient.delete(`/api/admin/estimator/configurations/${id}`);
      setConfigurations((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setConfigError(err.message);
    }
  }

  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <LookupSection
          title="Furniture Types"
          items={furnitureTypes}
          onAdd={(form) => addLookup("furniture-types", form, setFurnitureTypes)}
          onDelete={(id) => deleteLookup("furniture-types", id, setFurnitureTypes)}
        />
        <LookupSection
          title="Materials"
          items={materials}
          onAdd={(form) => addLookup("materials", form, setMaterials)}
          onDelete={(id) => deleteLookup("materials", id, setMaterials)}
        />
        <LookupSection
          title="Hardware"
          items={hardware}
          onAdd={(form) => addLookup("hardware", form, setHardware, "priceFrom")}
          onDelete={(id) => deleteLookup("hardware", id, setHardware)}
          extraField={{ name: "priceFrom", label: "Price ₹", type: "number" }}
        />
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-4">
        <h2 className="font-medium text-ink">Price Configurations</h2>
        <p className="mt-1 text-xs text-ink/50">
          Space Type + Furniture Type (+ optional Material/Hardware) → a price range the Home page
          calculator returns.
        </p>

        <div className="mt-4 divide-y divide-ink/5">
          {configurations.map((config) => (
            <div key={config.id} className="flex items-center justify-between py-2 text-sm">
              <span>
                {config.spaceType}
                {config.size ? ` / ${config.size}` : ""} / {config.furnitureType.name}
                {config.material && ` / ${config.material.name}`}
                {config.hardware && ` / ${config.hardware.name}`} — ₹
                {Number(config.unitPriceMin).toLocaleString("en-IN")}–₹
                {Number(config.unitPriceMax).toLocaleString("en-IN")}
              </span>
              <button onClick={() => handleDeleteConfiguration(config.id)} className="text-error">
                Remove
              </button>
            </div>
          ))}
          {configurations.length === 0 && (
            <p className="py-2 text-sm text-ink/40">No price configurations yet.</p>
          )}
        </div>

        <form
          onSubmit={handleAddConfiguration}
          className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5"
        >
          <input
            name="spaceType"
            required
            placeholder="Space Type (e.g. Kitchen)"
            className="col-span-2 rounded-md border border-ink/15 px-2 py-1.5 text-sm md:col-span-1"
          />
          <input
            name="size"
            placeholder="Size (e.g. Medium)"
            className="rounded-md border border-ink/15 px-2 py-1.5 text-sm"
          />
          <select
            name="furnitureTypeId"
            required
            defaultValue=""
            className="rounded-md border border-ink/15 px-2 py-1.5 text-sm"
          >
            <option value="" disabled>
              Furniture Type
            </option>
            {furnitureTypes.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
          <input
            name="unitPriceMin"
            type="number"
            required
            placeholder="Min ₹"
            className="rounded-md border border-ink/15 px-2 py-1.5 text-sm"
          />
          <input
            name="unitPriceMax"
            type="number"
            required
            placeholder="Max ₹"
            className="rounded-md border border-ink/15 px-2 py-1.5 text-sm"
          />
          <Button type="submit" variant="accent" size="sm">
            Add
          </Button>
        </form>
        {configError && <p className="mt-2 text-xs text-error">{configError}</p>}
      </div>
    </div>
  );
}
