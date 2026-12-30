import { Breadcrumb } from "./ui/Breadcrumb";

/**
 * The banner used at the top of every non-home page: page title on the
 * left, the craftsman photo on the right, same treatment across
 * About / Contact / Projects / Service pages in the design. Optional
 * breadcrumb renders above the title when passed — mirrors the
 * breadcrumbSchema() JSON-LD most of these pages already build, so
 * callers usually just map that same {name, path} array.
 */
export function PageHero({ title, imageAlt, breadcrumb }) {
  return (
    <div className="relative flex h-[220px] flex-col justify-center overflow-hidden bg-surface-off px-4 lg:h-[260px] lg:px-6">
      <div className="relative z-10 mx-auto w-full max-w-content">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <h1 className="font-display text-3xl font-bold text-ink lg:text-4xl">{title}</h1>
      </div>
      {/* Replace with the real photo asset — placeholder keeps layout/ratio correct */}
      <div
        role="img"
        aria-label={imageAlt}
        className="absolute inset-y-0 right-0 w-2/3 bg-linear-to-l from-ink/10 to-transparent lg:w-1/2"
      />
    </div>
  );
}
