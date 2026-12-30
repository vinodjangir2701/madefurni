import { PageHero } from "@/components/PageHero";
import { DamageUploadForm } from "@/components/DamageUploadForm";

import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Upload Damage Photo",
  description: "Upload photos of damaged furniture for a fast 15-minute WhatsApp quote.",
  path: "/upload-damage-photo",
});

export default function UploadDamagePhotoPage() {
  return (
    <>
      <PageHero title="Upload Damage Photo" imageAlt="Made Furni technician repairing a window" />
      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <DamageUploadForm />
      </section>
    </>
  );
}
