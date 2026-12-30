import Link from "next/link";
import { Armchair, Sofa, Table2, Lamp, DoorClosed, Archive, Refrigerator, BedDouble } from "lucide-react";

const ITEMS = [
  ["Chair Repair", Armchair, 'chair-repair'],
  ["Sofa Restore", Sofa, 'sofa-restore'],
  ["Table Finish", Table2, 'table-finish'],
  ["Sofa Sets", Lamp, 'sofa-sets'],
  ["Wardrobe", DoorClosed, 'wardrobe'],
  ["Cabinet", Archive, 'cabinet'],
  ["Kitchen", Refrigerator, 'kitchen'],
  ["Bedroom", BedDouble, 'bedroom'],
];

export function CategoryStrip() {
  return (
    <nav aria-label="Categories" className="mx-auto grid max-w-content grid-cols-4 gap-4 px-4 py-10 lg:grid-cols-8">
      {ITEMS.map(([label, Icon, name]) => (
        <Link key={label} href="/services" className="flex flex-col items-center gap-2 text-center text-sm hover:text-brand-red">
          {/* <Icon size={44} strokeWidth={1.3} className="text-brand-red" /> */}
          <img src={`/images/categorystrip/${name}.svg`} alt="" width={84}/>
          {label}
        </Link>
      ))}
    </nav>
  );
}
