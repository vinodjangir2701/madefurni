// TODO: point this at the real production domain before launch.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://madefurni.com";
export const SITE_NAME = "Made Furni";

/**
 * Every page should call this instead of hand-rolling its own `Metadata`
 * object, so canonical URLs and Open Graph/Twitter cards stay consistent
 * site-wide (brief §17: unique title, meta description, canonical URL,
 * Open Graph, Twitter cards on every page).
 */
export function buildMetadata({ title, description, path, image }) {
  const url = `${SITE_URL}${path}`;
  const ogImage = image ?? `${SITE_URL}/og-default.jpg`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
