import type { Spec } from "@/data/product.types";
import { getSiteUrl, SITE_NAME } from "./site";

const TELEPHONE = "+91-74860-32990";
const EMAIL = "info@orangeotec.com";
const SAME_AS = [
  "https://www.instagram.com/orangeotec/",
  "https://www.facebook.com/orangeotec",
  "https://www.linkedin.com/company/orange-o-tec",
  "https://www.youtube.com/@orangegroup6798",
];
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Titanium The Business Hub, 9th Floor, Office No. 904 - 908, Bhimrad Road, Opp. Aakash Empire",
  addressLocality: "Surat",
  addressRegion: "Gujarat",
  postalCode: "395007",
  addressCountry: "IN",
};

/** Stable @id so other schemas (Product, BlogPosting) can reference the org. */
export function organizationId(): string {
  return `${getSiteUrl()}/#organization`;
}

/** Turns a site-relative path into an absolute URL; leaves absolute URLs. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${path}`;
}

/**
 * Organization, LocalBusiness and WebSite, rendered once in the root layout so
 * every page carries them exactly once. Values follow what the site shows: the
 * legal name on the contact and legal pages, the installation count on the
 * home page's counter.
 */
export function organizationSchema() {
  const base = getSiteUrl();
  const logo = `${base}/ORANGE-LOGO.webp`;
  return {
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId(),
        name: SITE_NAME,
        legalName: "Orange O Tec Pvt. Ltd.",
        alternateName: "Orange",
        url: `${base}/`,
        logo: { "@type": "ImageObject", url: logo },
        image: logo,
        description:
          "Orange O Tec builds Made-in-India digital textile printing machines, with 750+ installations. Its range covers textile printing, textile processing, label printing, publication printing and ink solutions.",
        foundingDate: "2011",
        email: EMAIL,
        telephone: TELEPHONE,
        address: ADDRESS,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: TELEPHONE,
          email: EMAIL,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
        sameAs: SAME_AS,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${base}/#localbusiness`,
        name: SITE_NAME,
        url: `${base}/`,
        image: logo,
        logo,
        description:
          "Manufacturer and supplier of Made-in-India digital textile printing machines, textile processing equipment, label printers and printing inks, based in Surat, Gujarat.",
        telephone: TELEPHONE,
        email: EMAIL,
        address: ADDRESS,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        areaServed: { "@type": "Country", name: "India" },
        parentOrganization: { "@id": organizationId() },
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: SITE_NAME,
        url: `${base}/`,
        publisher: { "@id": organizationId() },
        inLanguage: "en",
      },
    ],
  };
}

/**
 * Product schema for a machine page. No price, reviews or ratings: these are
 * quote-based machines and the pages list none, so none are invented.
 *
 * `specs` is the page's own Key Specification table, flattened, so each
 * additionalProperty is a row a visitor can see. `brand` defaults to Orange O
 * Tec; a machine made by a partner (BEIFA) names its own maker instead and is
 * not claimed as Orange O Tec's.
 */
export function productSchema(p: {
  name: string;
  description: string;
  path: string;
  images: string[];
  sku: string;
  category: string;
  specs?: Spec[][];
  brand?: string;
}) {
  const ownBrand = !p.brand || p.brand === SITE_NAME;
  const specs = (p.specs ?? []).flat().filter((s) => s.label && s.value);
  return {
    "@type": "Product",
    "@id": `${absoluteUrl(p.path)}#product`,
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.path),
    image: [...new Set(p.images)].map(absoluteUrl),
    sku: p.sku,
    mpn: p.sku,
    category: p.category,
    brand: { "@type": "Brand", name: p.brand ?? SITE_NAME },
    manufacturer: ownBrand
      ? { "@id": organizationId() }
      : { "@type": "Organization", name: p.brand },
    ...(specs.length > 0
      ? {
          additionalProperty: specs.map((s) => ({
            "@type": "PropertyValue",
            name: s.label,
            value: s.value,
          })),
        }
      : {}),
  };
}

/** BlogPosting (or NewsArticle) schema for a Sanity post page. */
export function articleSchema(a: {
  type?: "BlogPosting" | "NewsArticle";
  headline: string;
  description?: string;
  path: string;
  image?: string | null;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}) {
  const url = absoluteUrl(a.path);
  return {
    "@type": a.type ?? "BlogPosting",
    "@id": `${url}#article`,
    headline: a.headline.slice(0, 110),
    ...(a.description ? { description: a.description } : {}),
    url,
    mainEntityOfPage: url,
    ...(a.image ? { image: [absoluteUrl(a.image)] } : {}),
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    // Posts credited to the company itself point at the Organization.
    author: a.authorName && a.authorName.trim() !== SITE_NAME
      ? { "@type": "Person", name: a.authorName.trim() }
      : { "@id": organizationId() },
    publisher: { "@id": organizationId() },
    inLanguage: "en",
  };
}
