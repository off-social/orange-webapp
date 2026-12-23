import type { Product } from "@/data/product.types";

/** Long-form copy and FAQ shown under the BF1778 Key Specification table. */
export const BEIFA_SEO_CONTENT: NonNullable<Product["seoContent"]> = {
  sections: [
    {
      type: "text",
      heading: "How an Anti-Staining Digital Textile Steamer Works",
      paragraphs: [
        "During textile steaming, printed fabric is exposed to heat, moisture and controlled steaming conditions to help dyes develop and fix into the fibres. However, fabric contact, excessive tension and condensation can lead to staining, colour migration and uneven results.",
        "The Beifa BF1778 is a third-generation intelligent loop steamer designed to address these challenges. Its anti-staining system, tension-free fabric entry and adjustable cloth rod spacing help maintain fabric separation and reduce unwanted contact during steaming.",
        "The machine supports reactive, disperse and acid printing, with a steaming time of approximately 10–12 minutes.",
      ],
    },
    {
      type: "table",
      heading: "What the Technology Means for Your Production",
      hideCheckIcon: true,
      variant: "spec",
      columns: ["Feature", "Business Impact"],
      rows: [
        [
          "Third-generation anti-staining design",
          "Helps reduce staining and unwanted colour transfer during steaming",
        ],
        [
          "Tension-free fabric entry",
          "Reduces fabric stress during feeding and handling",
        ],
        [
          "Adjustable cloth rod spacing",
          "Allows the loop arrangement to be configured for different fabric requirements",
        ],
        [
          "No air or steam blowing for around 90% of fabrics",
          "Reduces unnecessary air or steam movement around the fabric",
        ],
        [
          "Multiple heating options",
          "Allows the machine to work with different factory heating arrangements",
        ],
        [
          "Front-in/front-out or front-in/back-out configuration",
          "Offers flexibility in production-floor layout",
        ],
      ],
    },
    {
      type: "table",
      heading: "Fabric Capacity and Steaming Time",
      intro:
        "The BF1778 is available in multiple fabric capacity configurations to suit different production requirements.",
      hideCheckIcon: true,
      variant: "spec",
      columns: ["Specification", "BF1778"],
      rows: [
        ["Fabric capacity", "150 / 250 / 350 / 450 metres"],
        ["Steaming time", "10–12 minutes"],
        ["Fabric arrangement", "Single web, single layer"],
        ["First loop spacing", "960 mm"],
        ["Adjustable cloth rod spacing", "100 / 200 / 400 mm"],
        [
          "Heating options",
          "Thermal oil, medium-pressure steam, low-pressure steam or natural gas",
        ],
        ["Machine configuration", "Front-in/front-out or front-in/back-out"],
        ["Approximate length of 450 m model", "17.5 m"],
      ],
      note: "Actual production output depends on fabric type, steaming conditions, loading and the selected configuration.",
    },
    {
      type: "text",
      heading: "Fabric Handling and Anti-Staining Performance",
      paragraphs: [
        "Fabric handling plays an important role in maintaining print quality during steaming. Excessive tension, fabric contact and poor loop arrangement can contribute to creasing, staining and uneven processing.",
        "The BF1778 uses a middle-height fabric feeding and exit arrangement to support tension-free entry. Its adjustable cloth rod spacing provides flexibility when arranging fabric loops inside the chamber.",
        "For around 90% of fabrics, the machine does not require air or steam blowing. This helps reduce unnecessary movement around the fabric during processing.",
      ],
    },
    {
      type: "text",
      heading: "Heating Options and Textile Printing Compatibility",
      leftAlign: true,
      paragraphs: [
        "Different textile printing processes require suitable steaming conditions. The BF1778 supports reactive, disperse and acid printing applications.",
        {
          intro: "The machine offers four heating options:",
          list: [
            "Thermal oil",
            "Medium-pressure steam",
            "Low-pressure steam",
            "Natural gas",
          ],
          footnote:
            "The appropriate heating configuration should be selected according to the factory's available utilities, fabric range and production process.",
        },
      ],
    },
    {
      type: "table",
      heading: "Applications of the Beifa BF1778 Digital Textile Steamer",
      hideCheckIcon: true,
      variant: "spec",
      columns: ["Printing Application", "Typical Fabric Applications"],
      rows: [
        [
          "Reactive printing",
          "Cotton, viscose and other suitable natural or regenerated fibres",
        ],
        ["Disperse printing", "Polyester and suitable polyester blends"],
        ["Acid printing", "Silk, wool, nylon and other suitable fibres"],
      ],
      note: "The BF1778 is designed for textile manufacturers looking for a controlled steaming process after digital fabric printing.",
    },
  ],
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        q: "What is a digital textile steamer?",
        a: "A digital textile steamer is an industrial machine used to steam printed fabric under controlled conditions. The heat and moisture help dyes develop and fix into the fabric, depending on the ink chemistry and textile processing requirements.",
      },
      {
        q: "What is the steaming time of the Beifa BF1778?",
        a: "The Beifa BF1778 has a steaming time of approximately 10–12 minutes. The actual process should be selected according to the fabric and printing requirements.",
      },
      {
        q: "What is the fabric capacity of the BF1778?",
        a: "The BF1778 is available in 150 m, 250 m, 350 m and 450 m capacity configurations.",
      },
      {
        q: "How does the BF1778 help reduce fabric staining?",
        a: "The BF1778 uses a third-generation anti-staining design, tension-free fabric entry and adjustable cloth rod spacing. These features help reduce unwanted fabric contact and staining during steaming.",
      },
      {
        q: "Which printing processes does the BF1778 support?",
        a: "The machine supports reactive, disperse and acid printing applications.",
      },
      {
        q: "Which heating options are available?",
        a: "The BF1778 can be configured with thermal oil, medium-pressure steam, low-pressure steam or natural gas heating.",
      },
      {
        q: "Does the BF1778 require air or steam blowing?",
        a: "For around 90% of fabrics, the machine does not require air or steam blowing. Requirements may vary depending on the fabric and process.",
      },
      {
        q: "What are the available machine configurations?",
        a: "The BF1778 is available with front-in/front-out or front-in/back-out fabric handling configurations.",
      },
      {
        q: "What is the approximate machine length?",
        a: "The 450 m capacity model has an approximate overall length of 17.5 metres.",
      },
      {
        q: "What is the price of the Beifa BF1778 digital textile steamer in India?",
        a: "The price depends on the selected fabric capacity, heating configuration and machine setup. Contact Orange O Tec for a quotation based on your production requirements.",
      },
      {
        q: "Does Orange O Tec provide installation and service support?",
        a: "Contact Orange O Tec for details about installation, operator training and after-sales support for the BF1778.",
      },
    ],
  },
};
