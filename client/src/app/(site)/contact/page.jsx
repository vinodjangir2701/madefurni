import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, Mail, Clock, Camera, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactInfoCard } from "@/components/ContactInfoCard";
import { InstantEstimateForm } from "@/components/InstantEstimateForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";
// Dummy photos: apni asli photos isi naam se src/assets/contact/ me rakh dein
import bannerImage from "@/assets/contact/banner.jpg";
import homeImage from "@/assets/contact/home.jpg";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Contact MadeFurni in Jaipur by WhatsApp, phone or email, or request a furniture estimate.",
  path: "/contact",
});

// Admin panel ki settings na milein to ye dikhta hai
const FALLBACK_CONTACT_INFO = {
  whatsapp: "+91 9549448840",
  phone: "+91 9549448840",
  email: "info@madefurni.com",
  hours: "8 AM - 5 PM, Mon-Sat",
};

const tel = (number) => `tel:${number.replace(/[^\d+]/g, "")}`;

export default async function ContactPage() {
  const settings = await getJson("/api/settings", {});
  const info = settings.contactInfo ?? FALLBACK_CONTACT_INFO;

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
        image={bannerImage}
        imageAlt="MadeFurni carpenter at work"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact Us", href: "/contact" },
        ]}
      />

      <section className="section-wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ContactInfoCard
          icon={MessageCircle}
          label="WhatsApp"
          lines={[{ text: info.whatsapp, href: `https://wa.me/${info.whatsapp.replace(/\D/g, "")}` }]}
        />
        <ContactInfoCard
          icon={Phone}
          label="Phone"
          lines={[info.phone, info.phone2].filter(Boolean).map((number) => ({ text: number, href: tel(number) }))}
        />
        <ContactInfoCard icon={Mail} label="Email" lines={[{ text: info.email, href: `mailto:${info.email}` }]} />
        <ContactInfoCard icon={Clock} label="Work Hours" lines={[{ text: info.hours }]} />
      </section>

      <section className="section-wrap">
        <InstantEstimateForm />
      </section>

      <section className="section-wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Image
          src={homeImage}
          alt="Home furniture"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-4/3 h-auto w-full rounded-lg object-cover shadow-card"
        />
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-red">Quicker way</p>
          <h2 className="text-section font-semibold">Show us what needs fixing</h2>
          <p className="mt-4 text-base text-muted lg:text-lg">
            A photo explains more than a long message. Upload a few pictures of your furniture and we will get back to
            you.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/upload-damage-photo" className="btn btn-primary">
              <Camera size={16} /> Upload photos
            </Link>
            <Link href="/book-carpenter" className="btn btn-outline">
              Book Carpenter <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
