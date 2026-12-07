"use client";

import GlobalComponents, {
  type GlobalComponent,
} from "@/components/textile-processing/GlobalComponents";

/** Numbers (01, 02, …) are derived from array order, never authored. */
const COMPONENTS: GlobalComponent[] = [
  {
    title: "Scroll Roller Unfolding System",
    desc: "Pre-drum fabric flattening mechanism ensuring uniform oil removal across the full fabric width entering each washing tank",
  },
  {
    title: "Independent Tension Control System",
    desc: "Inter-tank tension regulation matching specific fabric requirements between each processing stage",
  },
  {
    title: "Independent Electric Drum Motors",
    desc: "Dedicated motor per washing drum ensuring consistent low-tension fabric transport throughout the line",
  },
  {
    title: "Independent Filter and Flat Foam Filtration",
    desc: "Per-tank filtration system preventing oil carryover and maintaining bath cleanliness across all processing stages",
  },
  {
    title: "Flexible Stacking Unit",
    desc: "Integrated fabric weight and shrinkage control mechanism for premium fabric quality outcomes",
  },
  {
    title: "Multi-Stage Temperature-Graded Wash System",
    desc: "Sequential hot, warm, and cold wash zones for thorough, controlled residue removal and fabric stabilisation",
  },
  {
    title: "Control Systems",
    desc: "PLC-based process control managing tension, temperature, and flow configuration across both semi-bleaching and oil-remove process flows",
  },
];

/** Tab 6 panel for the FOUND MG Series page. */
export default function GlobalComponentsSection() {
  return <GlobalComponents components={COMPONENTS} />;
}
