import type { Product } from "@/data/product.types";

/**
 * The BEIFA BF1778 spec table. A plain module rather than part of the
 * "use client" page, so the server page can build its Product schema from the
 * same rows the tab shows.
 */

export const BEIFA_KEY_SPECIFICATION: Product["keySpecification"] = {
  description:
    "In digital printing, a print can look perfect on the printer and still be ruined in the steamer. When printed and unprinted areas rub, press or touch, colour migrates, reacts with the urea and moisture during steaming, and leaves stains that cannot be washed out. The Beifa BF1778 is a third-generation digital loop steamer built to stop this at the source. Fabric enters at middle height without tension, forms loops without air or steam blowing, and hangs with wide, adjustable spacing, so the printed face never touches machine parts or another loop.",
  rows: [
    [
      {
        label: "Machine Type",
        value: "Intelligent all-in-one digital loop steamer (third generation)",
      },
    ],
    [
      { label: "Classic Model", value: "BEIFA" },
      { label: "Fabric Capacity", value: "150 m / 250 m / 350 m / 450 m" },
    ],
    [
      { label: "Fabric Running", value: "Single web, single layer" },
      { label: "Steaming Time", value: "10–12 minutes" },
    ],
    [
      { label: "First Loop Spacing", value: "960 mm" },
      {
        label: "Cloth Rod Spacing",
        value: "Adjustable: 100 mm / 200 mm / 400 mm",
      },
    ],
    [
      {
        label: "Looping Method",
        value: "No air or steam blowing for about 90% of fabrics",
      },
      {
        label: "Fabric Entry",
        value: "Middle-height feed and exit, tension-free entry",
      },
    ],
    [
      {
        label: "Fabric Inlet / Outlet",
        value: "Front in, front out or front in, back out",
      },
      {
        label: "Heat Source",
        value:
          "Thermal oil, medium-pressure steam, low-pressure steam or natural gas",
      },
    ],
    [
      {
        label: "Overall Length",
        value: "About 17.5 m (450 m capacity model)",
      },
      { label: "Patents", value: "Covered by 14 patents" },
    ],
  ],
};
