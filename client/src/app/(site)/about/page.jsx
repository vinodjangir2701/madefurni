import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Check, Hammer, Handshake, ListChecks } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
// Dummy photos: apni asli photos isi naam se src/assets/about/ me rakh dein
import bannerImage from "@/assets/about/banner.jpg";
import workshopImage from "@/assets/about/workshop.jpg";
import whyUsImage from "@/assets/about/why-us.jpg";
import { ValueCard } from "@/components/ValueCard";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "MadeFurni is a Jaipur based furniture and woodworking service for repairs, restoration, modular kitchens, wardrobes and custom furniture.",
  path: "/about",
});

// Page ka saara text yahin hai, baad me yahin se edit karein
const VALUES = [
  [Hammer, "What We Do", "Furniture repair and restoration, modular kitchens, wardrobes, bedroom and office furniture, windows and doors."],
  [ListChecks, "Our Approach", "We understand your need, check measurements and material, share an estimate and start work after you approve."],
  [Handshake, "Our Promise", "Clear communication, careful workmanship and a clean site once the job is done."],
];

const REASONS = [
  "Carpenter visit at your doorstep",
  "Estimate before work starts",
  "Photo based quote on WhatsApp",
  "Repair as well as new furniture",
];

const FAQS = [
  {
    question: "Which services does MadeFurni offer?",
    answer:
      "We handle furniture repair and restoration, modular kitchens, wardrobes, bedroom and office furniture, and window and door work.",
  },
  {
    question: "How can I contact MadeFurni?",
    answer:
      "Use the Contact Us page, book a carpenter online, or upload a photo of your furniture and our team will get in touch.",
  },
  {
    question: "How do I get an estimate?",
    answer:
      "Use the estimate page to choose your work type, material and size. The final price is confirmed after checking the actual requirement.",
  },
  {
    question: "Can you repair old furniture instead of replacing it?",
    answer:
      "In many cases, yes. Send us a few photos and we will tell you whether repair, restoration or replacement makes more sense.",
  },
];

const bodyText = "text-base text-muted lg:text-md";
const photo = "h-auto w-full rounded-lg object-cover aspect-4/3 shadow-card";

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQS)} />

      <PageHero
        title="About MadeFurni"
        image={bannerImage}
        imageAlt="Furniture work by MadeFurni"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
      />

      <section className="section-wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Image src={workshopImage} alt="MadeFurni woodworking" sizes="(min-width: 1024px) 560px, 100vw" className={photo} />
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-red">Who we are</p>
          <h2 className="text-section font-semibold">Woodwork you can rely on</h2>
          <p className={`mt-4 ${bodyText}`}>
            MadeFurni is a furniture and woodworking service in Jaipur, helping homes and offices with repairs and new
            work.
          </p>
          <p className={`mt-3 ${bodyText}`}>
            From a loose hinge to a complete modular kitchen, you can book, share photos and get an estimate in one
            place.
          </p>
        </div>
      </section>

       

      <section className="bg-surface-off bg-taupe my-4">
        <div className="section-wrap">
          <h2 className="text-section font-semibold text-white text-center mb-12">How we serve you</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {VALUES.map(([Icon, title, text]) => (
              <li
                key={title}
                className="rounded-lg border border-ink/10  transition duration-300 hover:-translate-y-1 hover:shadow-elevated bg-linear-to-b from-gold to-gold-light p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-ink/10 text-brand-red">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className={`mt-2 ${bodyText} text-ink/70!`}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>



      <section className="section-wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Image
          src={whyUsImage}
          alt="Modular kitchen"
          sizes="(min-width: 1024px) 560px, 100vw"
          className={`lg:order-2 ${photo}`}
        />
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-red">Why MadeFurni</p>
          <h2 className="text-section font-semibold">Simple from start to finish</h2>
          <ul className="mt-5 space-y-3">
            {REASONS.map((reason) => (
              <li key={reason} className={`flex items-center gap-3 ${bodyText}`}>
                <Check size={20} className="shrink-0 text-brand-red" /> {reason}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/book-carpenter" className="btn btn-primary">
              Book Carpenter <ArrowRight size={16} />
            </Link>
            <Link href="/upload-damage-photo" className="btn btn-outline">
              <Camera size={16} /> Send a photo
            </Link>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <SectionHeading title="Frequently Asked Questions" />
        <FaqAccordion items={FAQS} />
      </section>
    </>
  );
}
