"use client";

import IdealFor, {
  type UseCase,
} from "@/components/textile-processing/IdealFor";

/** Cards fill a 3-column grid in author order. */
const USE_CASES: UseCase[] = [
  {
    icon: "/PolyesterBrocadeSpandexManufacturing.svg",
    title: "Polyester Brocade Spandex Manufacturing",
    desc: "Purpose-built for synthetic stretch fabric producers needing low-tension deoiling that preserves stretch recovery and prevents the distortion common with high-tension jet dyeing equipment.",
  },
  {
    icon: "/Dark-ColoredFabricPretreatment.svg",
    title: "Dark-Colored Fabric Pretreatment",
    desc: "Crease-free open-width processing makes the MG Series especially valuable for pretreating dark-coloured dyed fabrics, where crease marks from jet dyeing machines are most visible and costly.",
  },
  {
    icon: "/High-QualitySyntheticFabricProducers.svg",
    title: "High-Quality Synthetic Fabric Producers",
    desc: "Flexible stacking unit and controlled shrinkage management suit manufacturers producing premium synthetic fabrics where consistent weight, shrinkage, and hand-feel are critical quality benchmarks.",
  },
  {
    icon: "/Water-Gas-ConsciousProcessingOperations.svg",
    title: "Water & Gas-Conscious Processing Operations",
    desc: "Water consumption as low as 2 to 3 tons per ton of cloth versus 15 tons on jet dyeing machines makes the MG Series the clear choice for mills prioritising resource efficiency and sustainability targets.",
  },
  {
    icon: "/MillsTransitioningfromJetDyeingEquipment.svg",
    title: "Mills Transitioning from Jet Dyeing Equipment",
    desc: "Manufacturers looking to replace uncontrollable uniformity, repeatability, and shrinkage outcomes from jet dyeing with stable, controllable, repeatable results across every production batch.",
  },
  {
    icon: "/DeoilingandSemi-BleachingOperations.svg",
    title: "Combined Deoiling and Semi-Bleaching Operations",
    desc: "Dual process flow configuration suits mills that need both oil removal and semi-bleaching capability without investing in two separate dedicated processing lines.",
  },
];

/** Tab 4 panel for the FOUND MG Series page. */
export default function IdealForSection() {
  return <IdealFor useCases={USE_CASES} />;
}
