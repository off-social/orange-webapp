"use client";

import KeySpecification from "@/components/product-details/KeySpecification";
import { FOUND_KEY_SPECIFICATION } from "../specs";

/** Tab 1 panel for the FOUND MG Series page. */
export default function KeySpecificationSection() {
  return <KeySpecification data={FOUND_KEY_SPECIFICATION} />;
}
