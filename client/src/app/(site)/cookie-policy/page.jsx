import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How Made Furni uses cookies on this website.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero title="Cookie Policy" imageAlt="Made Furni technician repairing a window" />
      <article className="mx-auto max-w-narrow px-4 py-16 text-sm leading-relaxed text-ink/70 lg:px-6">
        <p className="text-xs text-ink/40">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">What Are Cookies</h2>
        <p className="mt-3">
          Cookies are small text files stored on your device that help websites remember your
          preferences and understand how the site is used.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">How We Use Cookies</h2>
        <p className="mt-3">
          We use cookies to keep you signed in to your account, and — once analytics is enabled — to
          understand how visitors use the site so we can improve it.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Managing Cookies</h2>
        <p className="mt-3">
          Most browsers let you block or delete cookies through their settings. Blocking essential
          cookies may prevent you from staying signed in.
        </p>

        <p className="mt-8 text-xs text-ink/40">
          [PLACEHOLDER CONTENT — replace with your business&apos;s actual reviewed cookie policy
          before launch, and update once analytics/tracking tools are added. This is not legal
          advice.]
        </p>
      </article>
    </>
  );
}
