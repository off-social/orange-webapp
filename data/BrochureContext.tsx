"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * The brochure gate: who asked for a PDF, and which one.
 *
 * A brochure is not handed over on a tap: the reader gives a name, a phone
 * number and an email first, the entry goes to the sheet's Brochure tab, and
 * then the file downloads. See `BrochureLeadModal`.
 *
 * Shaped like `ConsultationContext` and mounted beside it in the root layout:
 * one dialog for the whole site, opened from wherever the button is, rather
 * than a copy of the form in every section that has a button.
 */

/** What a gated button hands over when it is pressed. */
export type BrochureRequest = {
  /** The PDF itself. */
  url: string;
  /** What the brochure is for, which is what the sheet row is filed under. */
  product: string;
};

interface BrochureContextType {
  request: BrochureRequest | null;
  /** Open the gate for one brochure. */
  requestBrochure: (request: BrochureRequest) => void;
  closeGate: () => void;
}

const BrochureContext = createContext<BrochureContextType | null>(null);

export function BrochureProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<BrochureRequest | null>(null);

  return (
    <BrochureContext.Provider
      value={{
        request,
        requestBrochure: setRequest,
        closeGate: () => setRequest(null),
      }}
    >
      {children}
    </BrochureContext.Provider>
  );
}

export function useBrochure() {
  const ctx = useContext(BrochureContext);
  if (!ctx) throw new Error("useBrochure must be used within BrochureProvider");
  return ctx;
}
