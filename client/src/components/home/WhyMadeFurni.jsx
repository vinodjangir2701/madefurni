import { SectionHeading } from "@/components/SectionHeading";
import { Calculator, Camera, Hammer, Layers, Recycle } from "lucide-react";

const CARDS = [
  [Hammer, "Carpenter at your doorstep", "Book a visit for repairs, fittings and new work without carrying furniture anywhere.", "bg-brand-red text-white lg:col-span-2 lg:row-span-2"],
  [Calculator, "Estimate first", "Get an idea of the cost before you decide.", "bg-surface-cream lg:col-span-2"],
  [Camera, "Photo-based quote", "Share pictures, skip the first visit.", "bg-surface-off"],
  [Recycle, "Repair and restore", "Give furniture a longer life.", "bg-surface-off"],
  [Layers, "One team for many jobs", "Kitchens, wardrobes, office furniture, wrapping, windows and doors.", "bg-gold-light lg:col-span-4"],
];

export function WhyMadeFurni() {
  return (
    <section className="reveal section-wrap">
      <SectionHeading title="Why MadeFurni" subtitle="Simple to book, clear at every step" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map(([Icon, title, text, style], i) => (
          <li
            key={title}
            className={`flex flex-col justify-between gap-6 rounded-lg p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-elevated ${style}`}
          >
            <Icon size={i === 0 ? 56 : 30} strokeWidth={1.5} />
            <div>
              <h3 className={i === 0 ? "text-3xl font-bold leading-tight" : "text-lg font-bold"}>{title}</h3>
              <p className="mt-2 text-sm opacity-80">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
