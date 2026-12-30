"use client";

import { useState } from "react";
import Link from "next/link";
import { CloudUpload, ArrowRight } from "lucide-react";
import { FALLBACK_CONFIGURATIONS } from "@/utils/estimator-data";
import { formatInr } from "@/utils/format";

const TABS = {
  "Repair Rates": ["Hinge Replacement", "Drawer Channel Set", "Hydraulic Bed Assembly", "Wood Surface"],
  "Custom Build": ["Modular Kitchen", "Modular Wardrobe", "Bedroom Furniture", "Office Furniture"],
};

function Field({ label, options, value, onChange, className = "" }) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1 block text-ink/70">{label}</span>
      <select
        value={value}
        onChange={onChange && ((e) => onChange(e.target.value))}
        className="w-full rounded-md border border-ink/15 bg-white px-3 py-2"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function Estimator({ configurations }) {
  const data = configurations?.length ? configurations : FALLBACK_CONFIGURATIONS;
  const spaces = [...new Set(data.map((c) => c.spaceType))];
  const [tab, setTab] = useState("Repair Rates");
  const [space, setSpace] = useState(spaces[0]);
  const sizes = data.filter((c) => c.spaceType === space).map((c) => c.size);
  const [size, setSize] = useState(sizes[0]);
  const range = data.find((c) => c.spaceType === space && c.size === size);

  return (
    <section className="mx-auto max-w-content px-4 lg:px-6">
      <div className="grid rounded-lg border border-ink/10 shadow-card lg:grid-cols-2">
        <div className="border-b border-ink/10 p-4 lg:border-b-0 lg:border-r lg:p-6">
          <div className="grid grid-cols-2 rounded-md bg-surface-off">
            {Object.keys(TABS).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={tab === name}
                onClick={() => setTab(name)}
                className={`border-b-2 py-4 font-semibold ${tab === name ? "border-brand-red" : "border-transparent text-ink/60"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {TABS[tab].map((name) => (
              <Link key={name} href="/estimate" className="rounded-md bg-surface-off p-4 hover:shadow-card">
                <p className="min-h-12 font-semibold leading-snug">{name}</p>
                <p className="mt-2 text-xs text-ink/60">{tab === "Repair Rates" ? "From" : "Get estimate"}</p>
                {tab === "Repair Rates" && <p className="text-lg font-bold">₹ 12xx</p>}
              </Link>
            ))}
          </div>
          <Link
            href="/upload-damage-photo"
            className="mt-4 flex items-center justify-center gap-3 rounded-md border-2 border-dashed border-brand-red/40 p-4 text-center text-sm"
          >
            <CloudUpload className="shrink-0 text-muted" />
            <span>
              Upload a broken furniture photo for a <strong>15-minutes WhatsApp quote</strong>
            </span>
          </Link>
        </div>

        <div className="p-4 lg:p-8">
          <h2 className="mb-5 text-xl font-semibold">Custom Build Estimator</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Space Type"
              options={spaces}
              value={space}
              onChange={(next) => {
                setSpace(next);
                setSize(data.find((c) => c.spaceType === next)?.size);
              }}
            />
            <Field label="Size" options={sizes} value={size} onChange={setSize} />
            <Field label="Core Substrate" options={["Plywood", "MDF", "Particle Board"]} />
            <Field label="Finish" options={["Matte", "Gloss", "Wood", "Stone"]} />
            <Field label="Hardware" options={["Standard", "Soft-close", "Premium"]} className="col-span-2" />
          </div>

          {range && (
            <div className="mt-5 rounded-md border border-ink/10 p-4" aria-live="polite">
              <p className="text-sm text-brand-red">Estimated Project Cost</p>
              <p className="mt-1 text-2xl font-bold">
                {formatInr(range.min)} - {formatInr(range.max)}
              </p>
              <p className="text-xs text-ink/50">(Incl. hardware &amp; fitting)</p>
            </div>
          )}

          <Link
            href="/estimate"
            className="mt-5 flex items-center justify-center gap-2 rounded-md bg-brand-red px-4 py-3 font-semibold text-white hover:bg-brand-red-dark"
          >
            Book On-Site Furniture Survey <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
