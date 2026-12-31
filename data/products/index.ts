import type { Product } from "../product.types";
import alpha15 from "./alpha-15.json";
import alpha16 from "./alpha-16.json";
import alphaII from "./alpha-ii.json";
import alphaIII from "./alpha-iii.json";
import hyperJet from "./carpet-printing-machine.json";
import dataviQ from "./dataviq.json";
import fabPro1i from "./fabpro-1i.json";
import fabPro2i from "./fabpro-2i.json";
import foilJet8 from "./foiljet-8.json";
import foilJet16 from "./foiljet-16.json";
import jetixLab from "./jetixlab.json";
import k24 from "./k24.json";
import k32 from "./k32.json";
import k64 from "./k64.json";
import lario from "./lario.json";
import masTwelve from "./mas-twelve.json";
import masVertical from "./mas-vertical.json";
import minilario from "./minilario.json";
import mp5000 from "./mp5000.json";
import ovionJet from "./ovion-jet.json";
import pengda from "./pengda.json";
import positionPro from "./position-pro.json";
import rocket from "./rocket.json";
import subProII from "./subpro-ii.json";
import vividPressE from "./vividpress-e.json";

/**
 * Registry of all products keyed by slug.
 *
 * To add a product:
 *   1. Create `data/products/<slug>.json` (copy position-pro.json as a template).
 *   2. Import it here and add one entry to the object below.
 */
export const products: Record<string, Product> = {
  "position-printing-machine": positionPro as Product,
  "carpet-printing-machine": hyperJet as Product,
  "fabpro-1i": fabPro1i as Product,
  "ovion-jet-hybrid-digital-textile-printer": ovionJet as Product,
  "fabpro-2i": fabPro2i as Product,
  "k24-head-digital-textile-printer": k24 as Product,
  "k32-head-digital-textile-printer": k32 as Product,
  "64-head-digital-textile-printer": k64 as Product,
  "rocket-single-pass-digital-textile-printer": rocket as Product,
  "mp5000-digital-textile-printing-machine": mp5000 as Product,
  minilario: minilario as Product,
  lario: lario as Product,
  "foiljet-8": foilJet8 as Product,
  "foiljet-16": foilJet16 as Product,
  "alpha-ii": alphaII as Product,
  "alpha-iii": alphaIII as Product,
  "alpha-15": alpha15 as Product,
  "alpha-16": alpha16 as Product,
  "subpro-ii": subProII as Product,
  pengda: pengda as Product,
  "jetixlab-hybrid-digital-label-printer": jetixLab as Product,
  "dataviq-variable-data-printing-machine": dataviQ as Product,
  "vividpress-e-digital-inkjet-printing-machine": vividPressE as Product,
  "mas-vertical-double-sided-digital-textile-printer": masVertical as Product,
  "mas-twelve": masTwelve as Product,
};

export const productSlugs = Object.keys(products);

/**
 * Products whose URL slug is not the one `productSlug()` derives from their
 * catalog name (e.g. a keyword-led slug). Keyed by the derived slug.
 */
const SLUG_OVERRIDES: Record<string, string> = {
  "position-pro": "position-printing-machine",
  "hyper-jet-carpet": "carpet-printing-machine",
  "hyper-jet": "carpet-printing-machine",
  "mas-vertical": "mas-vertical-double-sided-digital-textile-printer",
  jetixlab: "jetixlab-hybrid-digital-label-printer",
  dataviq: "dataviq-variable-data-printing-machine",
  "dataviq-industrial-variable-data": "dataviq-variable-data-printing-machine",
  "ovion-jet": "ovion-jet-hybrid-digital-textile-printer",
  "ovion-jet-hybrid": "ovion-jet-hybrid-digital-textile-printer",
  k24: "k24-head-digital-textile-printer",
  k32: "k32-head-digital-textile-printer",
  k64: "64-head-digital-textile-printer",
  rocket: "rocket-single-pass-digital-textile-printer",
  mp5000: "mp5000-digital-textile-printing-machine",
  "vividpress-e": "vividpress-e-digital-inkjet-printing-machine",
};

export function getProduct(slug: string): Product | undefined {
  return products[slug];
}

export const DEFAULT_PRODUCT_SLUG = "position-printing-machine";

/**
 * Marketing suffix words trimmed from a catalog product name before slugifying,
 * so "Position Pro Digital Textile Printer" -> "position-pro".
 */
const SLUG_STOPWORDS = new Set([
  "digital",
  "textile",
  "printer",
  "industrial",
  "sublimation",
  "dye-sublimation",
  "machine",
  "head",
  "printing",
  "label",
  "publication",
  "inkjet",
  "press",
]);

/** Derive a clean URL slug from a catalog product name. */
export function productSlug(name: string): string {
  const cleaned = name.replace(/\([^)]*\)/g, "").trim();
  const words = cleaned.split(/\s+/);
  while (
    words.length > 1 &&
    SLUG_STOPWORDS.has(words[words.length - 1].toLowerCase())
  ) {
    words.pop();
  }
  return words
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Machines with a hand-built details page instead of one rendered from the
 * shared `Product` template. Keyed by the exact catalog name used in the
 * section components, mapped to the route that page lives at.
 *
 * REVA and BEIFA are processing machinery (washing, steaming), so they have
 * none of the printer-shaped data the template needs — ink compatibility,
 * printheads, LM/day speed tables — and get their own pages.
 */
const CUSTOM_PRODUCT_PAGES: Record<string, string> = {
  "REVA Textile Processing Range": "/product-details/reva/",
  "BEIFA Digital Textile Steamer":
    "/product-details/beifa-bf1778-digital-steamer/",
};

/** Registry slug for a catalog name, or undefined if it has no template page. */
function resolveSlug(name: string): string | undefined {
  const derived = productSlug(name);
  const slug = SLUG_OVERRIDES[derived] ?? derived;
  return products[slug] ? slug : undefined;
}

/**
 * Rewrite a link to one of our own product pages to its canonical form:
 * relative, trailing slash, short alias (e.g. /product-details/k24) resolved
 * to the keyword slug. Used on CMS content, whose editors type aliases. Any
 * other href is returned unchanged.
 */
export function canonicalizeInternalHref(href: string): string {
  const m = href.match(
    /^(?:https?:\/\/(?:www\.)?orangeotec\.com)?\/product-details\/([^/?#]+)\/?([?#].*)?$/i,
  );
  if (!m) return href;
  const alias = m[1].toLowerCase();
  const slug = SLUG_OVERRIDES[alias] ?? alias;
  return `/product-details/${slug}/${m[2] ?? ""}`;
}

/** True if the catalog name has a details page (template or hand-built). */
export function hasProductPage(name: string): boolean {
  return Boolean(CUSTOM_PRODUCT_PAGES[name] || resolveSlug(name));
}

/**
 * Resolve a catalog product name to a details URL (always with the trailing
 * slash `trailingSlash: true` serves). Unknown names fall back to the
 * /products/ listing, which is a real page — never a soft-404.
 */
export function productHref(name: string): string {
  const custom = CUSTOM_PRODUCT_PAGES[name];
  if (custom) return custom;

  const slug = resolveSlug(name);
  return slug ? `/product-details/${slug}/` : "/products/";
}

export type ProductLink = { name: string; href: string };
export type ProductLinkGroup = { title: string; links: ProductLink[] };

/** Registry slugs that are not textile printers, by the group they sit in. */
const LABEL_SLUGS = new Set([
  "jetixlab-hybrid-digital-label-printer",
  "dataviq-variable-data-printing-machine",
]);
const PUBLICATION_SLUGS = new Set([
  "vividpress-e-digital-inkjet-printing-machine",
]);

/**
 * Products left out of the footer for now. Their details pages stay live;
 * remove a slug from this list to bring its footer link back.
 */
const FOOTER_HIDDEN_SLUGS = new Set(["foiljet-8", "foiljet-16", "pengda"]);

/**
 * Product details pages (minus FOOTER_HIDDEN_SLUGS) as { name, href }, grouped the way the home
 * page's Digital Printing Ecosystem tabs group them, for site-wide crawlable
 * links (the footer). Server-side only: it reads the full registry.
 */
export function allProductLinks(): ProductLinkGroup[] {
  const textile: ProductLink[] = [];
  const label: ProductLink[] = [];
  const publication: ProductLink[] = [];
  for (const [slug, p] of Object.entries(products)) {
    if (FOOTER_HIDDEN_SLUGS.has(slug)) continue;
    const link = { name: p.name, href: `/product-details/${slug}/` };
    if (LABEL_SLUGS.has(slug)) label.push(link);
    else if (PUBLICATION_SLUGS.has(slug)) publication.push(link);
    else textile.push(link);
  }
  return [
    { title: "Textile Printing", links: textile },
    {
      title: "Textile Processing",
      links: [
        { name: "REVA Textile Processing", href: "/product-details/reva/" },
        {
          name: "BEIFA Digital Textile Steamer",
          href: "/product-details/beifa-bf1778-digital-steamer/",
        },
      ],
    },
    { title: "Label Printing", links: label },
    { title: "Publication Printing", links: publication },
  ];
}
