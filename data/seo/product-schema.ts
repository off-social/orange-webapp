/**
 * The Product schema fields the product JSON does not carry: the category each
 * machine is listed under (it mirrors the Products page's grouping) and its
 * model code. Everything else in the schema is read from the page's own data,
 * so the structured data says what the page shows.
 */

const DEFAULT_CATEGORY = "Digital Textile Printing Machine";

/** Keyed by product slug; anything not listed is a textile printer. */
const CATEGORY_BY_SLUG: Record<string, string> = {
  "alpha-15": "Industrial Sublimation Transfer Printer",
  "alpha-16": "Industrial Sublimation Transfer Printer",
  "alpha-ii": "Industrial Sublimation Transfer Printer",
  "alpha-iii": "Industrial Sublimation Transfer Printer",
  "subpro-ii": "Industrial Sublimation Transfer Printer",
  "ovion-jet-hybrid-digital-textile-printer": "Hybrid Digital Textile Printer",
  pengda: "Rotary Sublimation Transfer Machine",
  "carpet-printing-machine": "Carpet Printing Machine",
  "jetixlab-hybrid-digital-label-printer": "Digital Label Printer",
  "dataviq-variable-data-printing-machine": "Variable Data Inkjet Printer",
  "vividpress-e-digital-inkjet-printing-machine": "Digital Inkjet Printing Press",
  reva: "Textile Processing Machine",
  "beifa-bf1778-digital-steamer": "Digital Textile Steamer",
};

export function productCategory(slug: string): string {
  return CATEGORY_BY_SLUG[slug] ?? DEFAULT_CATEGORY;
}

/** The model code used as sku and mpn: the product name in capitals, e.g. FABPRO-2I. */
export function productSku(name: string): string {
  return name.trim().toUpperCase().replace(/\s+/g, "-");
}
