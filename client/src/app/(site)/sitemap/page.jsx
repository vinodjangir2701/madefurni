import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Sitemap",
  description: "All pages on the Made Furni website.",
  path: "/sitemap",
});

const SECTIONS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Process", href: "/process" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Get an Estimate", href: "/estimate" },
      { label: "Book a Carpenter", href: "/book-carpenter" },
      { label: "Upload Damage Photo", href: "/upload-damage-photo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Resources / Blog", href: "/resources" },
      { label: "Customer Reviews", href: "/reviews" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHero title="Sitemap" imageAlt="Made Furni technician repairing a window" />
      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-ink/50">
                {section.title}
              </h2>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ink/70 hover:text-brand-red">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
