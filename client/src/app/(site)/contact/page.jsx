import { PageHero } from "@/components/PageHero";
import { ContactInfoCard } from "@/components/ContactInfoCard";
import { MessageCircle, Phone, Mail, Clock } from "lucide-react";
import { InstantEstimateForm } from "@/components/InstantEstimateForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Reach Made Furni by WhatsApp, phone, or email, or request an instant estimate.",
  path: "/contact",
});

const FALLBACK_CONTACT_INFO = {
  whatsapp: "+91 9549448840",
  phone: "+91 9549448840",
  phone2: "+91 98765 43210",
  email: "info@madefurni.com",
  hours: "8 AM - 5 PM, Mon-Sat",
};

// Fetched at request time from the admin-managed SiteSetting row — falls
// back to the design's original values if the API is unreachable or the
// setting hasn't been saved yet (brief §24: contact info must be
// admin-configurable, not hard-coded across the frontend).
async function getContactInfo() {
  const settings = await getJson("/api/settings", {});
  return settings.contactInfo ?? FALLBACK_CONTACT_INFO;
}

export default async function ContactPage() {
  const contactInfo = await getContactInfo();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <PageHero
        title="Contact Us"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact Us", href: "/contact" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <ContactInfoCard
            icon={MessageCircle}
            label="Whatsapp"
            value={contactInfo.whatsapp}
            href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
          />
          <ContactInfoCard
            icon={Phone}
            label="Phone Number"
            value={contactInfo.phone}
            href={`tel:${contactInfo.phone}`}
          />
          {contactInfo.phone2 && (
            <ContactInfoCard
              icon={Phone}
              label="Phone Number"
              value={contactInfo.phone2}
              href={`tel:${contactInfo.phone2}`}
            />
          )}
          <ContactInfoCard
            icon={Mail}
            label="Email address"
            value={contactInfo.email}
            href={`mailto:${contactInfo.email}`}
          />
          <ContactInfoCard icon={Clock} label="Work Hour" value={contactInfo.hours} />
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6">
        <InstantEstimateForm />
      </section>

      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div className="aspect-square rounded-lg bg-surface-off" aria-hidden />
          <div className="aspect-square rounded-lg bg-surface-off" aria-hidden />
          <div>
            <h2 className="font-display text-2xl font-bold text-ink lg:text-3xl">
              Interior Wrapping Project
              <br />
              Carlton Hotel Dubai
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Carlton Hotel wanted to refresh outdated and dark interior areas without traditional
              renovation. The goal was to improve the hotel&apos;s look while avoiding high
              replacement costs, long downtime, dust, noise, and guest disruption. Wrap Zone
              upgraded key hotel areas using premium vinyl wrapping for reception.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
