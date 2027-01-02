import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import bannerImage from "@/assets/contact/banner.jpg";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Book a Carpenter",
  description: "Schedule a carpenter visit for repairs, restoration, or a custom build.",
  path: "/book-carpenter",
});

export default function BookCarpenterPage() {
  return (
    <>
      <PageHero
        title="Book Carpenter"
        image={bannerImage}
        imageAlt="MadeFurni carpenter at work"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Book Carpenter", href: "/book-carpenter" },
        ]}
      />
      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <BookingForm />
      </section>
    </>
  );
}
