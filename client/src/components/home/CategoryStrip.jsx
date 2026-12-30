import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";

const ITEMS = [
  ["Chair Repair", "chair-repair"],
  ["Sofa Restore", "sofa-restore"],
  ["Table Finish", "table-finish"],
  ["Sofa Sets", "sofa-sets"],
  ["Wardrobe", "wardrobe"],
  ["Cabinet", "cabinet"],
  ["Kitchen", "kitchen"],
  ["Bedroom", "bedroom"],
];

export function CategoryStrip() {
  return (
    <section className="section-wrap">
      <Carousel label="Categories" trackClassName="gap-3 lg:gap-4" itemClassName="w-28 sm:w-40 lg:w-44">
        {ITEMS.map(([label, name]) => (
          <Link
            key={name}
            href="/services"
            className="group flex h-full flex-col items-center gap-2 rounded-lg bg-surface-off p-3 text-center text-sm font-medium transition-colors hover:bg-surface-cream hover:text-brand-red"
          >
            <img
              src={`/images/categorystrip/${name}.svg`}
              alt=""
              width={153}
              height={101}
              draggable={false}
              className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
            />
            {label}
          </Link>
        ))}
      </Carousel>
    </section>
  );
}
