import { adminFetch } from "@/api/adminFetch";
import { TestimonialManager } from "./TestimonialManager";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default async function AdminTestimonialsPage() {
  const testimonials = (await adminFetch("/api/admin/testimonials")) ?? [];

  return (
    <div>
      <Breadcrumb items={[{ label: "Admin", href: "/admin" }, { label: "Testimonials" }]} />
      <h1 className="font-display text-2xl font-bold text-ink">Testimonials</h1>
      <TestimonialManager initialTestimonials={testimonials} />
    </div>
  );
}
