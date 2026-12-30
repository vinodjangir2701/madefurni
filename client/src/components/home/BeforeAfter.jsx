"use client";

import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

export function BeforeAfter() {
  const [split, setSplit] = useState(50);

  return (
    <section className="mx-auto max-w-content px-4 pt-14 lg:px-6">
      <h2 className="text-section font-semibold">Restored to Perfection</h2>
      <p className="mt-1 text-lg">See the transformation we deliver</p>

      {/* Photos: public/images/before.jpg aur after.jpg */}
      <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[24/9] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-red">
        <div className="absolute inset-0 bg-gold-light bg-[url(/images/after.jpg)] bg-cover bg-center p-5 text-right">
          <p className="font-bold">AFTER</p>
          <p className="text-sm">Restored finish, aligned smooth work</p>
        </div>
        <div
          className="absolute inset-0 bg-taupe bg-[url(/images/before.jpg)] bg-cover bg-center p-5 text-white"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <p className="font-bold">BEFORE</p>
          <p className="text-sm">Scratch, sagging down</p>
        </div>
        <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${split}%` }}>
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-elevated">
            <ChevronsLeftRight size={20} />
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="grid grid-cols-2 border-b border-ink/30 py-4 text-center text-lg">
        <p>
          Turnaround: <strong>3 Days</strong>
        </p>
        <p>
          Cost Saved vs New: <strong>58%</strong>
        </p>
      </div>
    </section>
  );
}
