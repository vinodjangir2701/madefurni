"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-ink/10 border-b border-ink/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const id = `faq-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="text-question text-black">{item.question}</span>
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-brand-red text-white" : "bg-ink/10 text-ink/60"
                  }`}
                  aria-hidden
                >
                  {isOpen ? <Plus size={18} /> : <Minus size={18} />}
                </span>
              </button>
            </h3>
            <div
              id={id}
              className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 text-base text-muted lg:text-lg">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
