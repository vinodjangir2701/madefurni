import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Made Furni collects, uses, and protects your information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" imageAlt="Made Furni technician repairing a window" />
      <article className="mx-auto max-w-narrow px-4 py-16 text-sm leading-relaxed text-ink/70 lg:px-6">
        <p className="text-xs text-ink/40">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Information We Collect</h2>
        <p className="mt-3">
          When you submit a contact request, booking request, estimate request, or upload photos for
          a damage assessment, we collect the information you provide — including your name, phone
          number, email address, location, and any photos or project details you share.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">How We Use It</h2>
        <p className="mt-3">
          We use this information to respond to your request, provide quotes and estimates, schedule
          carpenter visits, and communicate with you about your project via phone, WhatsApp, SMS, or
          email.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Data Storage</h2>
        <p className="mt-3">
          Your information is stored securely and is only accessible to authorized Made Furni staff.
          We do not sell your personal information to third parties.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Your Rights</h2>
        <p className="mt-3">
          You can request access to, correction of, or deletion of your personal information at any
          time by contacting us.
        </p>

        <h2 className="mt-8 font-display text-xl font-bold text-ink">Contact Us</h2>
        <p className="mt-3">
          Questions about this policy? Reach us through the contact details on our{" "}
          <a href="/contact" className="text-brand-red">
            Contact page
          </a>
          .
        </p>

        <p className="mt-8 text-xs text-ink/40">
          [PLACEHOLDER CONTENT — replace with your business&apos;s actual reviewed privacy policy
          before launch. This is not legal advice.]
        </p>
      </article>
    </>
  );
}
