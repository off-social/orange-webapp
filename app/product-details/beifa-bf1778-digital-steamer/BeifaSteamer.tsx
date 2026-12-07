"use client";

import KeySpecification from "@/components/product-details/KeySpecification";
import ProcessCompatibility, {
  type ProcessStep,
} from "@/components/product-details/ProcessCompatibility";
import EngineeringFeatures from "@/components/textile-processing/EngineeringFeatures";
import GlobalComponents from "@/components/textile-processing/GlobalComponents";
import IdealFor from "@/components/textile-processing/IdealFor";
import TextileMachinePage from "@/components/textile-processing/TextileMachinePage";
import type { Product } from "@/data/product.types";
import { Box, Typography } from "@mui/material";

/** Catalog name — the key in CUSTOM_PRODUCT_PAGES and the ConsultationModal
 *  dropdown, so enquiries from this page land on the right machine. */
const BEIFA_PRODUCT_NAME = "BEIFA Digital Textile Steamer";

const KEY_SPECIFICATION: Product["keySpecification"] = {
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

const PROCESS_DESCRIPTION =
  "The BF1778 handles all the main digital printing chemistries and both woven and knitted fabrics, so one steamer can serve a mixed production floor.";

const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Printing Process",
    desc: "Reactive, disperse, acid and discharge printing",
  },
  {
    title: "Printing Method",
    desc: "Digital inkjet (single-pass and multi-pass); also suits flat-bed, rotary and screen-printed fabric",
  },
  { title: "Weaving Structure", desc: "Woven and knitted fabrics" },
  {
    title: "Fibre Type",
    desc: "Cotton, man-made cellulosics (viscose/rayon), chemical fibres and polyester plush",
  },
  {
    title: "Penetrated Prints",
    desc: "Teflon-coated guide rollers prevent back-staining on deep-penetration prints",
  },
];

const ENGINEERING_DESCRIPTION =
  "Every part of the BEIFA that touches the fabric, or the air around it, is designed to reduce shaking, rubbing and edge curling, the three main causes of steamer staining.";

const ENGINEERING_FEATURES = [
  {
    icon: "/beifa/no-blow-looping.svg",
    title: "No-Blow Looping",
    desc: "About 90% of fabric types form loops without steam or circulating air blowing, so the cloth does not shake, flutter or rub while it hangs.",
  },
  {
    icon: "/beifa/first-loop-spacing.svg",
    title: "960 mm First Loop Spacing",
    desc: "Fabric runs and loops in parallel, with no contact between loops.",
  },
  {
    icon: "/beifa/rod-spacing.svg",
    title: "Changeable Cloth Rod Spacing",
    desc: "Set the rods at 100 mm, 200 mm or 400 mm depending on the fabric and how easily the design stains.",
  },
  {
    icon: "/beifa/rod-rotation-speed.svg",
    title: "Adjustable Rod Rotation Speed",
    desc: "Stepless speed control of cloth-rod self-rotation shortens fabric travel on the rods and reduces edge curling.",
  },
  {
    icon: "/beifa/tension-free-entry.svg",
    title: "Middle-Height, Tension-Free Entry",
    desc: "The printed side never touches mechanical parts on the way in.",
  },
  {
    icon: "/beifa/scroll-expanding-rollers.svg",
    title: "Scroll Expanding Rollers",
    desc: "Fitted at the entry, exit and delivery sections to open curled edges and prevent edge staining.",
  },
  {
    icon: "/beifa/teflon-guide-rollers.svg",
    title: "Teflon-Coated Guide Rollers",
    desc: "Inside and outside the steamer. Ink residue from penetrated prints wipes off easily, preventing back-staining.",
  },
  {
    icon: "/beifa/circulating-air.svg",
    title: "Inverter-Controlled Circulating Air",
    desc: "Air volume is adjustable to keep hanging fabric steady.",
  },
  {
    icon: "/beifa/exhaust-control.svg",
    title: "Inverter-Controlled Exhaust",
    desc: "Adjustable exhaust air flow saves steam.",
  },
  {
    icon: "/beifa/steam-flow-display.svg",
    title: "Steam Flow Display and Control",
    desc: "Steam consumption is shown and freely adjusted, which lowers the operator's workload and supports data-based production management.",
  },
  {
    icon: "/beifa/steam-generator.svg",
    title: "Built-In Saturated Steam Generator",
    desc: "For reactive (activated) processes, with moistening nozzles to keep humidity high for brighter colour.",
  },
  {
    icon: "/beifa/exit-drying.svg",
    title: "Exit Drying Device",
    desc: "Quickly dries the printed surface as fabric leaves the chamber, preventing reverse staining on dark-on-white, stripe and check designs.",
  },
];

const IDEAL_FOR_DESCRIPTION =
  "The BEIFA is the right choice when print quality matters more than raw metres, and when your designs are the kind that stain easily.";

const IDEAL_FOR = [
  {
    icon: "/beifa/dark-on-white.svg",
    title: "Dark prints on large white backgrounds",
  },
  {
    icon: "/beifa/stripes-checks.svg",
    title:
      "Vertical stripes, horizontal stripes, checks, lattices and dots on white",
  },
  {
    icon: "/beifa/mens-shirting.svg",
    title: "Men's shirting and solid (plain) colours",
  },
  {
    icon: "/beifa/high-end-export.svg",
    title: "High-end fashion and export orders where rejected fabric is costly",
  },
  {
    icon: "/beifa/single-pass-mills.svg",
    title:
      "Mills running a single-pass digital printer that need a steamer able to match its quality",
  },
  {
    icon: "/beifa/mixed-chemistry.svg",
    title: "Mixed production of reactive, disperse and acid prints",
  },
];

const IDEAL_FOR_FOOTNOTE =
  "Also handles: All-over prints and women's wear designs that do not stain easily, with no loss in performance.";

const CAPACITY: Product["keySpecification"] = {
  description:
    "Output depends on fabric capacity, rod spacing and the print process. Figures below are for reactive printing over 22 hours of running.",
  rows: [
    [
      {
        label: "350 m capacity, single web, single layer",
        value: "About 46,000 m",
      },
    ],
    [
      {
        label: "450 m capacity, single web, single layer",
        value: "About 55,000–59,000 m",
      },
    ],
    [
      {
        label: "200 mm rod spacing selected",
        value: "Capacity and output are roughly halved",
      },
    ],
  ],
};

const SINGLE_PASS_MATCH =
  "A single-pass digital printer runs at about 100,000 m per day (80 m/min × 60 × 22 hours). Beifa's recommended setup for high-quality production is two BF1778 steamers at 450 m capacity, giving about 110,000 m per day, which matches the printer's output.";

const COMPONENTS_DESCRIPTION =
  "The BF1778 is built by Jiangyin Beifa Printing & Dyeing Machinery, a company that has made loop steamers for 25 years and digital steamers for 15. Its machines run in textile mills across India, Bangladesh, Pakistan, Indonesia, Vietnam, Egypt and more.";

const COMPONENTS = [
  {
    title: "Manufacturer",
    desc: "Jiangyin Beifa Printing & Dyeing Machinery Co., Ltd.",
  },
  { title: "Air and Exhaust Drives", desc: "Frequency inverter control" },
  {
    title: "Guide Rollers",
    desc: "Teflon-coated, inside and outside the chamber",
  },
  {
    title: "Body Options",
    desc: "Weather-resistant board or 316L stainless steel (high-end configuration)",
  },
  {
    title: "Steam System",
    desc: "Built-in saturated steam generator with flow display",
  },
  { title: "Patents", desc: "Steamer range covered by 14 patents" },
];

/** Capacity table, then a callout on pairing the steamer with a single-pass
 *  printer. */
function CapacityPanel() {
  return (
    <>
      <KeySpecification title="Production Capacity" data={CAPACITY} />
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          padding: { xs: "0 16px 48px", md: "0 40px 80px", lg: "0 168px 80px" },
          background: "#FFF",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "730px",
            padding: { xs: "20px", md: "24px" },
            borderRadius: "16px",
            background: "#FEF3E8",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <Typography
            component="h3"
            sx={{
              color: "#333",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "16px", md: "18px" },
              fontWeight: 600,
              lineHeight: { xs: "25.6px", md: "27px" },
              m: 0,
            }}
          >
            Matching with a single-pass printer
          </Typography>
          <Typography
            sx={{
              color: "#555",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "22.4px",
            }}
          >
            {SINGLE_PASS_MATCH}
          </Typography>
        </Box>
      </Box>
    </>
  );
}

/** BEIFA BF1778 digital loop steamer details page. */
export default function BeifaSteamer() {
  return (
    <TextileMachinePage
      machineName="BEIFA Intelligent All-in-One Steamer"
      tagline="Anti-Staining Digital Textile Steamer for Reactive, Disperse and Acid Printing"
      supportingLine="Engineered for cleaner steaming. Built for better production. Brought to India by Orange O Tec in partnership with Beifa."
      productName={BEIFA_PRODUCT_NAME}
      brochure={{ url: "/brochures/BEIFA.pdf", fileName: "BEIFA-Brochure.pdf" }}
      image={{
        src: "/BeifaBF1778.webp",
        alt: "BEIFA BF1778 intelligent all-in-one digital loop steamer",
        aspectRatio: "2170 / 725",
        fit: "contain",
      }}
      tabs={[
        {
          label: "Key Specification",
          panel: <KeySpecification data={KEY_SPECIFICATION} />,
        },
        {
          label: "Process Compatibility",
          panel: (
            <ProcessCompatibility
              description={PROCESS_DESCRIPTION}
              steps={PROCESS_STEPS}
              // Five steps: one row on wide screens instead of 4 + a lone 5th.
              columns={{ xs: 1, sm: 2, md: 3, lg: 5 }}
            />
          ),
        },
        {
          label: "Engineering Features",
          panel: (
            <EngineeringFeatures
              description={ENGINEERING_DESCRIPTION}
              features={ENGINEERING_FEATURES}
            />
          ),
        },
        {
          label: "Ideal for",
          panel: (
            <IdealFor
              description={IDEAL_FOR_DESCRIPTION}
              useCases={IDEAL_FOR}
              footnote={IDEAL_FOR_FOOTNOTE}
            />
          ),
        },
        { label: "Production Capacity", panel: <CapacityPanel /> },
        {
          label: "Global Components",
          panel: (
            <GlobalComponents
              description={COMPONENTS_DESCRIPTION}
              components={COMPONENTS}
            />
          ),
        },
      ]}
      contactCTA={{
        headingTop: "Ready to stop colour staining",
        headingBottom: "in your steamer?",
        description:
          "Talk to our team about the right Beifa steamer configuration for your fabric, print process and daily output.",
        phone: "+91 90999 06555",
      }}
    />
  );
}
