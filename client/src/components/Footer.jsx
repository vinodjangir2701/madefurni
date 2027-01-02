import Link from "next/link";
import { Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { getJson } from "@/utils/getJson";
import { PromoBar } from "./PromoBar";

const COLUMNS = [
  {
    title: "Services",
    links: [
      ["All Services", "/services"],
      ["Projects", "/projects"],
      ["Get an Estimate", "/estimate"],
      ["Book a Carpenter", "/book-carpenter"],
      ["Upload Damage Photo", "/upload-damage-photo"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Our Process", "/process"],
      ["Our Team", "/team"],
      ["Careers", "/careers"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Support",
    links: [
      ["FAQ", "/faq"],
      ["Reviews", "/reviews"],
      ["Resources", "/resources"],
      ["Cookie Policy", "/cookie-policy"],
      ["Sitemap", "/sitemap"],
    ],
  },
];

// [setting ka naam, label, icon, link jab admin me set na ho]
const SOCIALS = [
  ["instagram", "Instagram", FaInstagram, "https://www.instagram.com/made.furni"],
  ["linkedin", "LinkedIn", FaLinkedinIn, "https://www.linkedin.com/"],
  // ["youtube", "YouTube", FaYoutube, "https://www.youtube.com/"],
  ["facebook", "Facebook", FaFacebookF],
  ["whatsapp", "WhatsApp", FaWhatsapp],
];

export async function Footer() {
  const { contactInfo, socialLinks = {} } = await getJson("/api/settings", {});

  return (
    <>
      <div className="relative z-0 w-full overflow-hidden mt-16 sm:mt-4">
        <img
          src="/images/bottom_footer.svg"
          alt="Jaipur"
          className="relative left-1/2 block w-[1000px] max-w-none -translate-x-1/2 translate-y-[20px] md:left-auto md:w-full md:translate-x-0"
        />
      </div>

      <div className="relative z-10">
        <PromoBar badge={"Super Work"} message={"Limited-time only: up to 20% off 8M+ deals"} />
      </div>

      <footer className="bg-ink text-white/70">
        <div className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.3fr] lg:px-4">
          <div>
            <p className="text-2xl font-semibold leading-snug text-white">
              Precision service.
              <br />
              Lasting craftmanship.
            </p>
            <p className="mt-4 text-sm">Furniture. Craft. Comfort. Style</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 font-semibold text-white">{col.title}</h3>
              <ul className="space-y-2 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-3 font-semibold text-white">Need Immediate Help?</h3>
            {contactInfo?.phone && (
              <a
                href={`tel:${contactInfo.phone.replaceAll(" ", "")}`}
                className="flex items-center gap-2 text-lg text-white"
              >
                <Phone size={18} className="text-brand-red" />
                {contactInfo.phone}
              </a>
            )}
            {contactInfo?.hours && <p className="mt-2 text-sm">{contactInfo.hours}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIALS.map(([key, label, Icon, fallback]) => {
                const href = socialLinks[key] || fallback;
                if (!href) return null;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-brand-red"
                  >
                    <Icon size={18} aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-content flex-wrap justify-between gap-2 px-4 pt-4 pb-20 text-xs lg:px-4 lg:pr-24 lg:pb-4">
            <span>&copy; {new Date().getFullYear()} Madefurni.com. All rights reserved.</span>
            <span>
              <Link href="/privacy-policy">Privacy Policy</Link> |{" "}
              <Link href="/terms">Terms &amp; Conditions</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
