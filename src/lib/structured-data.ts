import type { Service } from "@/data/service-pricing";
import { ADDRESS, CONTACT, SITE, SOCIAL_LINKS } from "./constants";

/**
 * Data terstruktur schema.org. Semua isinya diambil dari data yang tampil di website.
 * Jangan menambah rating atau ulasan kalau tidak berasal dari pelanggan asli.
 */

const CONTEXT = "https://schema.org";
const BUSINESS_ID = `${SITE.url}/#business`;

export const businessJsonLd = {
  "@context": CONTEXT,
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/opengraph-image.png`,
  telephone: `+${CONTACT.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.province,
    postalCode: ADDRESS.postalCode,
    addressCountry: "ID",
  },
  sameAs: SOCIAL_LINKS.map((social) => social.href),
};

export const websiteJsonLd = {
  "@context": CONTEXT,
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  url: SITE.url,
  inLanguage: "id-ID",
  publisher: { "@id": BUSINESS_ID },
};

export function serviceJsonLd(service: Service) {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: service.seo.title,
    serviceType: service.name,
    description: service.seo.description,
    url: `${SITE.url}/layanan/${service.slug}`,
    provider: {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: SITE.name,
      url: SITE.url,
      telephone: businessJsonLd.telephone,
      image: businessJsonLd.image,
      address: businessJsonLd.address,
    },
  };
}

export function serviceBreadcrumbJsonLd(service: Service) {
  const items = [
    { name: "Beranda", item: SITE.url },
    { name: "Layanan", item: `${SITE.url}/#services` },
    { name: service.name, item: `${SITE.url}/layanan/${service.slug}` },
  ];

  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
  };
}
