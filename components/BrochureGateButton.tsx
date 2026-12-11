"use client";

import { useBrochure } from "@/data/BrochureContext";
import { Button, type ButtonProps } from "@mui/material";

/**
 * A "Download Brochure" button that opens the brochure form instead of
 * downloading straight away: the file follows once the reader has left a
 * name, phone and email (see `BrochureLeadModal`).
 *
 * A client component of its own so server-rendered sections can use it too;
 * it takes every Button prop for styling and owns only the click.
 */
export default function BrochureGateButton({
  url,
  product,
  ...props
}: Omit<ButtonProps, "onClick" | "href"> & { url: string; product: string }) {
  const { requestBrochure } = useBrochure();
  return (
    <Button {...props} onClick={() => requestBrochure({ url, product })} />
  );
}
