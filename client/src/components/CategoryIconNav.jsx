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

export function CategoryIconNav() {
  return (
    <nav
      aria-label="Project categories"
      className="mx-auto flex max-w-content flex-wrap justify-center gap-8 px-4 py-10 lg:px-6"
    >
      {CATEGORIES.map((label) => (
        <button
          key={label}
          className="flex flex-col items-center gap-2 text-ink/70 hover:text-brand-red"
        >
          <span
            className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-brand-red/30 text-brand-red"
            aria-hidden
          >
            🪑
          </span>
          <span className="text-xs font-medium">{label}</span>
        </button>
      ))}
    </nav>
  );
}
