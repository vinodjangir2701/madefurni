const CATEGORIES = [
  "Chair Repair",
  "Sofa Restore",
  "Table Finish",
  "Sofa Sets",
  "Wardrobe",
  "Cabinet",
  "Kitchen",
  "Bedroom",
];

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

export function CategoryIconNav() {
  return (
    <nav
      aria-label="Project categories"
      className="mx-auto flex max-w-content flex-no-wrap justify-center gap-8 px-4 py-10 lg:px-6"
    >
      {ITEMS.map(([label, name]) => (
        <button
          key={label}
          className="flex flex-col items-center gap-2 text-ink/70 hover:text-brand-red"
        >
          <span
            className="flex h-21.5 w-21.5 items-center justify-center rounded-lg border-2 border-brand-red/30 text-brand-red"
            aria-hidden
          >
            <img
              src={`/images/categorystrip/${name}.svg`}
              alt=""
              width={153}
              height={101}
              draggable={false}
              className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="text-xs font-medium">{label}</span>
        </button>
      ))}
    </nav>
  );
}
