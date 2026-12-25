"use client";

import KeySpecification from "@/components/product-details/KeySpecification";
import IdealFor, {
  type UseCase,
} from "@/components/textile-processing/IdealFor";
import TextileMachinePage from "@/components/textile-processing/TextileMachinePage";
import { REVA_KEY_SPECIFICATION } from "./specs";
import WashingTechnologySection from "./WashingTechnologySection";

/** The range as listed in Reva's brochure. */
const MACHINES: UseCase[] = [
  {
    title: "Finishing Padder with Swimming Rollers",
    desc: "Application coating before digital printing, and finishing.",
  },
  { title: "Continuous Mercerizing Range" },
  { title: "Powder Dissolving and Dispensing Station" },
  { title: "Singe and Desize Application with Ceramic Burners" },
  { title: "Continuous Washing After Printing or Dyeing" },
  { title: "Retrofit of Existing Machines with New Automation" },
  { title: "Continuous Bleaching Range" },
  { title: "Open Cum Rope Washing After Printing" },
  { title: "SCADA" },
];

/** Reva washing range and the other processing machines Reva offers. */
export default function RevaTextileProcessing() {
  return (
    <TextileMachinePage
      machineName="Reva Open Cum Rope Washing Range"
      tagline="Open-Width and Rope Washing After Printing"
      productName="REVA Textile Processing Range"
      image={{
        src: "/reva/washing-range.webp",
        alt: "Line drawing of the Reva open cum rope washing range",
        aspectRatio: "2751 / 434",
        fit: "contain",
      }}
      brochure={{ url: "/brochures/Reva.pdf", fileName: "Reva-Brochure.pdf" }}
      tabs={[
        {
          label: "Key Specification",
          panel: <KeySpecification data={REVA_KEY_SPECIFICATION} />,
        },
        { label: "Washing Technology", panel: <WashingTechnologySection /> },
        {
          label: "Processing Machines",
          panel: (
            <IdealFor
              title="Processing Machines Offered by Reva"
              useCases={MACHINES}
            />
          ),
        },
      ]}
      contactCTA={{
        headingTop: "Ready to optimize your",
        headingBottom: "fabric washing process?",
        description:
          "Talk to our team about washing, bleaching, mercerizing and finishing machinery matched to your process.",
        phone: "+91 90999 06555",
      }}
    />
  );
}
