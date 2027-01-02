import { PageHero } from "@/components/PageHero";
import { DamageUploadForm } from "@/components/DamageUploadForm";
import bannerImage from "@/assets/contact/banner.jpg";

import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Upload Damage Photo",
  description: "Upload photos of damaged furniture for a fast 15-minute WhatsApp quote.",
  path: "/upload-damage-photo",
});

export default function UploadDamagePhotoPage() {
  return (
    <>
      <PageHero
        title="Upload Your Damage furniture Photo"
        image={bannerImage}
        imageAlt="MadeFurni carpenter at work"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Upload Damage Photo", href: "/upload-damage-photo" },
        ]}
      />
      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <DamageUploadForm />
      </section>
    </>
  );
}
