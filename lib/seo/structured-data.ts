import { getSiteUrl, SITE_NAME } from "./site";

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

/** Organization + WebSite, rendered once in the root layout. */
export function organizationSchema() {
  const base = getSiteUrl();
  return {
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId(),
        name: SITE_NAME,
        url: `${base}/`,
        logo: `${base}/ORANGE-LOGO.webp`,
        email: "info@orangeotec.com",
        telephone: "+91 74860 32990",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Titanium The Business Hub, 9th Floor, Office No. 904 - 908, Bhimrad Road, Opp. Aakash Empire",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          postalCode: "395007",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91 74860 32990",
          email: "info@orangeotec.com",
          contactType: "sales",
          areaServed: "IN",
        },
        sameAs: [
          "https://www.instagram.com/orangeotec/",
          "https://www.facebook.com/orangeotec",
          "https://www.linkedin.com/company/orange-o-tec",
          "https://www.youtube.com/@orangegroup6798",
        ],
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

/** Product schema for a machine page. No price: these are quote-based. */
export function productSchema(p: {
  name: string;
  description: string;
  path: string;
  images: string[];
}) {
  return {
    "@type": "Product",
    "@id": `${absoluteUrl(p.path)}#product`,
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.path),
    image: [...new Set(p.images)].map(absoluteUrl),
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@id": organizationId() },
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
