"use client";

import TextileMachinePage from "@/components/textile-processing/TextileMachinePage";
import EngineeringFeaturesSection from "./sections/EngineeringFeaturesSection";
import GlobalComponentsSection from "./sections/GlobalComponentsSection";
import IdealForSection from "./sections/IdealForSection";
import KeySpecificationSection from "./sections/KeySpecificationSection";
import ProcessCompatibilitySection from "./sections/ProcessCompatibilitySection";
import ProductionCapacitySection from "./sections/ProductionCapacitySection";

/** FOUND MG Series details page. One file per tab panel under ./sections. */
export default function FoundTextileProcessing() {
  return (
    <TextileMachinePage
      machineName="MG Series Deoiling Washing Machine"
      machineModel="(MAGIC WASHER K)"
      tagline="Low-Tension Open-Width Deoiling and Pre-Shrinking Washing Machine"
      productName="FOUND Textile Processing Range"
      image={{
        src: "/MgSeries.webp",
        alt: "MG Series Deoiling Washing Machine (MAGIC WASHER K)",
        aspectRatio: "611 / 213",
      }}
      brochure={{ url: "/brochures/FOUND.pdf", fileName: "FOUND-Brochure.pdf" }}
      tabs={[
        { label: "Key Specification", panel: <KeySpecificationSection /> },
        {
          label: "Process Compatibility",
          panel: <ProcessCompatibilitySection />,
        },
        {
          label: "Engineering Features",
          panel: <EngineeringFeaturesSection />,
        },
        { label: "Ideal for", panel: <IdealForSection /> },
        { label: "Production Capacity", panel: <ProductionCapacitySection /> },
        { label: "Global Components", panel: <GlobalComponentsSection /> },
      ]}
      contactCTA={{
        headingTop: "Ready to optimize your",
        headingBottom: "fabric washing process?",
        description:
          "Talk to our team about pretreatment, washing and finishing machinery matched to your fabric type and daily output.",
        phone: "+91 90999 06555",
      }}
    />
  );
}
