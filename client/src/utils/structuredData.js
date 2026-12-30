import { SITE_NAME, SITE_URL } from "./seo";

// TODO: replace with real values from the Site Settings contactInfo once
// this is wired to fetch it (mirrors the fallback pattern used elsewhere).
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/og-default.jpg`,
    telephone: "+91 9549448840",
    email: "info@madefurni.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 08:00-17:00",
  };
}

export function serviceSchema(input) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: input.name,
    name: input.name,
    description: input.description,
    url: input.url,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function faqPageSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
