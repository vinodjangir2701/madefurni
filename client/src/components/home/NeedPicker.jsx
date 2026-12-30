"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Hammer, PaintRoller, Ruler, Wrench } from "lucide-react";

const NEEDS = [
  {
    label: "Something is broken",
    icon: Wrench,
    title: "Show us the damage",
    text: "Upload a few photos and describe the problem by typing or speaking in Hindi.",
    points: ["Up to 5 photos", "Voice typing in Hindi or English", "Quote follow-up on WhatsApp"],
    href: "/upload-damage-photo",
    cta: "Upload photos",
  },
  {
    label: "I want something new",
    icon: Ruler,
    title: "Plan your new furniture",
    text: "Modular kitchens, wardrobes, bedroom and office furniture. Start with an estimate.",
    points: ["Choose your work type", "Pick materials and size", "See an estimate before you book"],
    href: "/estimate",
    cta: "Get an estimate",
  },
  {
    label: "Refresh the old look",
    icon: PaintRoller,
    title: "Restore, don't replace",
    text: "Restoration and interior wrapping give existing furniture and walls a fresh finish.",
    points: ["Furniture restoration", "Interior wrapping", "Browse completed projects first"],
    href: "/projects",
    cta: "See projects",
  },
  {
    label: "I need a carpenter",
    icon: Hammer,
    title: "Book a doorstep visit",
    text: "Tell us your preferred date and time and we will confirm the visit.",
    points: ["Pick a date and time", "Add notes by voice", "Confirmation by phone or WhatsApp"],
    href: "/book-carpenter",
    cta: "Book carpenter",
  },
];

export function NeedPicker() {
  const [active, setActive] = useState(0);
  const need = NEEDS[active];
  const ActiveIcon = need.icon;

  return (
    <section className="reveal mx-auto max-w-content px-4 py-14 lg:px-6">
      <h2 className="text-center text-section font-semibold">What does your home need today?</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-[18rem_1fr]">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          {NEEDS.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`flex items-center gap-3 rounded-md border px-4 py-4 text-left text-sm font-semibold transition-all ${
                active === i
                  ? "border-taupe bg-taupe text-white shadow-elevated"
                  : "border-ink/10 bg-white hover:-translate-y-0.5 hover:border-brand-red/40"
              }`}
            >
              <Icon size={20} className={`shrink-0 ${active === i ? "text-gold" : "text-brand-red"}`} />
              {label}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="relative overflow-hidden rounded-lg bg-surface-cream p-6 lg:p-10">
          <ActiveIcon aria-hidden size={220} strokeWidth={0.7} className="absolute -right-8 -bottom-8 text-brand-red/10" />
          <div className="relative max-w-lg">
            <h3 className="text-h2">{need.title}</h3>
            <p className="mt-3 text-ink/70">{need.text}</p>
            <ul className="mt-5 space-y-2">
              {need.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium">
                  <Check size={16} className="text-success" /> {point}
                </li>
              ))}
            </ul>
            <Link
              href={need.href}
              className="group mt-7 inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-red-dark"
            >
              {need.cta}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
