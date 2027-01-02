import Image from "next/image";
import { Breadcrumb } from "./ui/Breadcrumb";

/**
 * The banner used at the top of every non-home page: page title on the
 * left, the craftsman photo on the right, same treatment across
 * About / Contact / Projects / Service pages in the design. Optional
 * breadcrumb renders above the title when passed — mirrors the
 * breadcrumbSchema() JSON-LD most of these pages already build, so
 * callers usually just map that same {name, path} array.
 */
export function PageHero({ title, imageAlt, breadcrumb, image }) {
  return (
    <div className="relative flex h-[220px] flex-col justify-center overflow-hidden bg-surface-off lg:h-[260px]">
      <div className="relative z-10 mx-auto w-full max-w-content px-4 lg:px-6">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <h1 className="font-display text-3xl font-bold text-ink lg:text-4xl">{title}</h1>
      </div>
      {image ? (
        <div className="absolute inset-y-0 right-0 w-2/3 lg:w-1/2">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 66vw" loading="eager" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-surface-off via-surface-off/40 to-transparent" />
        </div>
      ) : (
        <div
          role="img"
          aria-label={imageAlt}
          className="absolute inset-y-0 right-0 w-2/3 bg-linear-to-l from-ink/10 to-transparent lg:w-1/2"
        />
      )}
    </div>
  );
}
