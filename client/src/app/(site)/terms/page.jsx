import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "The terms that govern use of the Made Furni website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" imageAlt="Made Furni technician repairing a window" />
      <article className="mx-auto max-w-narrow px-4 py-16 text-sm leading-relaxed text-ink/70 lg:px-6">
        <p className="text-xs text-ink/40">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Services</h2>
        <p className="mt-3">
          Made Furni provides furniture repair, restoration, custom builds, modular kitchen and
          wardrobe installation, office furniture, and interior vinyl wrapping services. Estimates
          provided through this website are approximate and subject to confirmation after an on-site
          survey.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Bookings & Cancellations</h2>
        <p className="mt-3">
          Booking requests submitted through this site are confirmed by our team via phone or
          WhatsApp. Please contact us as early as possible if you need to reschedule or cancel.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Pricing</h2>
        <p className="mt-3">
          Prices shown by the cost calculator are estimates only. Final pricing depends on
          materials, site conditions, and scope confirmed during an on-site visit.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Limitation of Liability</h2>
        <p className="mt-3">
          Made Furni is not liable for delays or issues arising from circumstances outside our
          reasonable control.
        </p>

        <p className="mt-8 text-xs text-ink/40">
          [PLACEHOLDER CONTENT — replace with your business&apos;s actual reviewed terms before
          launch. This is not legal advice.]
        </p>
      </article>
    </>
  );
}
