import type { Product } from "@/data/product.types";

/**
 * The Reva spec table, limited to what Reva's own brochure states. A plain
 * module rather than part of the "use client" page, so the server page can
 * build its Product schema from the same rows the tab shows.
 */
export const REVA_KEY_SPECIFICATION: Product["keySpecification"] = {
  description:
    "An open cum rope washing range for fabric after printing, with a drum designed for efficient open-width washing.",
  rows: [
    [{ label: "Machine Type", value: "Open Cum Rope Washing Range" }],
    [
      { label: "Application", value: "Washing After Printing" },
      { label: "Washing Form", value: "Open Width and Rope" },
    ],
    [
      { label: "Nozzles", value: "3 Per Compartment" },
      { label: "Fabric Crossover", value: "Below Liquor Surface" },
    ],
  ],
};
