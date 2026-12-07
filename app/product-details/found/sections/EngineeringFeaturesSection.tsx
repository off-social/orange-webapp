"use client";

import EngineeringFeatures, {
  type Feature,
} from "@/components/textile-processing/EngineeringFeatures";

const DESCRIPTION =
  "Engineered with smart automation and precision technology for reliable, efficient, and high-performance textile printing";

/** Cards fill a 2-column grid in author order. */
const FEATURES: Feature[] = [
  {
    icon: "/ScrollRollerFabricUnfoldingSystem.svg",
    title: "Scroll Roller Fabric Unfolding System",
    desc: "Before each washing drum, a scroll roller unfolds the rolled edges of the fabric so it enters the washing tank in the flattest possible state, ensuring a uniform oil removal effect across the full width.",
  },
  {
    icon: "/IndependentTensionControlBetweenTanks.svg",
    title: "Independent Tension Control Between Tanks",
    desc: "A dedicated tension control system positioned between each washing tank meets the specific tension requirements of different fabric types, preventing stretch and distortion throughout the processing line.",
  },
  {
    icon: "/IndependentDrumDriveSystem.svg",
    title: "Independent Drum Drive System",
    desc: "Every washing drum is driven by its own electric motor, ensuring fabric runs under consistently low tension rather than being pulled by a shared drive system that introduces tension variation.",
  },
  {
    icon: "/IndependentFilterandFoamFiltrationSystem.svg",
    title: "Independent Filter and Foam Filtration System",
    desc: "Every washing tank carries its own filter system plus a flat foam filter, preventing repeated oil contamination from carrying over between tanks and maintaining bath cleanliness throughout the process.",
  },
  {
    icon: "/FlexibleStackingUnit.svg",
    title: "Flexible Stacking Unit",
    desc: "An integrated stacking unit increases fabric weight and shrinkage control, delivering a significant quality effect during oil removal and shrinkage processing on premium synthetic fabrics.",
  },
  {
    icon: "/DualProcessFlowCapability.svg",
    title: "Dual Process Flow Capability",
    desc: "Configurable scouring tank supports both semi-bleaching flow (7-minute dwell at 98 degrees) and oil-remove flow (5-minute relax dwell at 75 degrees), letting one machine handle two distinct pretreatment needs.",
  },
  {
    icon: "/Crease-FreeOpen-WidthProcessing.svg",
    title: "Crease-Free Open-Width Processing",
    desc: "Open-width low-tension design prevents the creasing problems common in jet dyeing machines, making the MG Series particularly suitable for pretreating dark-coloured dyed fabrics prone to crease marks.",
  },
  {
    icon: "/Multi-StageTemperature-GradedWashing.svg",
    title: "Multi-Stage Temperature-Graded Washing",
    desc: "Sequential hot, warm, and cold wash stages following each scouring step ensure thorough residue removal and gradual fabric stabilisation before the fabric exits the line.",
  },
];

/** Tab 3 panel for the FOUND MG Series page. */
export default function EngineeringFeaturesSection() {
  return <EngineeringFeatures description={DESCRIPTION} features={FEATURES} />;
}
