"use client";

import ContactCTA from "@/components/product-details/ContactCTA";
import SectionTabs from "@/components/product-details/SectionTabs";
import { useConsultation } from "@/data/ConsultationContext";
import type { Product } from "@/data/product.types";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import BrochureGateButton from "@/components/BrochureGateButton";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { useState, type ReactNode } from "react";

export type TextileMachineTab = { label: string; panel: ReactNode };

export type TextileMachinePageProps = {
  /** H1. */
  machineName: string;
  /** Grey line under the H1, e.g. "(MAGIC WASHER K)". */
  machineModel?: string;
  tagline: string;
  /** Optional smaller line under the tagline. */
  supportingLine?: string;
  /** Catalog name — must match the key in CUSTOM_PRODUCT_PAGES and the
   *  ConsultationModal dropdown so the enquiry lands on the right machine. */
  productName: string;
  image: {
    src: string;
    alt: string;
    /** CSS aspect-ratio of the image box, e.g. "611 / 213". */
    aspectRatio: string;
    /** "cover" for edge-to-edge photos, "contain" for cut-out renders. */
    fit?: "cover" | "contain";
  };
  /** Omit to hide the Download Brochure button. */
  brochure?: { url: string; fileName: string };
  tabs: TextileMachineTab[];
  contactCTA: Product["contactCTA"];
};

/**
 * Details page for a textile processing machine (FOUND, BEIFA, …). These have
 * none of the printer-shaped data the shared `Product` template needs, so each
 * machine passes its own hero copy and tab panels instead.
 */
export default function TextileMachinePage({
  machineName,
  machineModel,
  tagline,
  supportingLine,
  productName,
  image,
  brochure,
  tabs,
  contactCTA,
}: TextileMachinePageProps) {
  const { openModal } = useConsultation();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      {/* Hero */}
      <Box
        sx={{
          display: "flex",
          padding: { xs: "64px 16px 0 16px", md: "100px 168px 0 168px" },
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: "40px", md: "64px" },
          alignSelf: "stretch",
          background: "#FFF",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "40px",
            alignSelf: "stretch",
          }}
        >
          {/* Name + model + tagline. Gaps are uneven (8px then 16px), so the
              first two are nested in their own tighter column. */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
              alignSelf: "stretch",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                alignSelf: "stretch",
              }}
            >
              <Typography
                component="h1"
                sx={{
                  color: "#333",
                  textAlign: "center",
                  fontFamily: "Inter, sans-serif",
                  fontSize: { xs: "24px", md: "40px" },
                  fontWeight: 500,
                  lineHeight: { xs: "31.2px", md: "52px" },
                  letterSpacing: "-1px",
                  m: 0,
                }}
              >
                {machineName}
              </Typography>

              {machineModel && (
                <Typography
                  sx={{
                    color: "#707070",
                    textAlign: "center",
                    fontFamily: "Inter, sans-serif",
                    fontSize: { xs: "18px", md: "24px" },
                    fontWeight: 500,
                    lineHeight: { xs: "23.4px", md: "31.2px" },
                    letterSpacing: 0,
                  }}
                >
                  {machineModel}
                </Typography>
              )}
            </Box>

            <Typography
              sx={{
                color: "#707070",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "14px", md: "18px" },
                fontWeight: 500,
                lineHeight: { xs: "22.4px", md: "23.4px" },
                letterSpacing: 0,
              }}
            >
              {tagline}
            </Typography>

            {supportingLine && (
              <Typography
                sx={{
                  color: "#707070",
                  textAlign: "center",
                  fontFamily: "Inter, sans-serif",
                  fontSize: { xs: "12px", md: "14px" },
                  fontWeight: 500,
                  lineHeight: { xs: "19.2px", md: "22.4px" },
                  maxWidth: "640px",
                }}
              >
                {supportingLine}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: "center",
              gap: "12px",
              width: { xs: "100%", sm: "auto" },
            }}
          >
            {brochure && (
              <BrochureGateButton
                url={brochure.url}
                product={productName}
                variant="outlined"
                endIcon={
                  <FileDownloadOutlinedIcon
                    sx={{ fontSize: { xs: "15px", sm: "18px" } }}
                  />
                }
                sx={{
                  color: "#111",
                  bgcolor: "#FFF",
                  borderColor: "#111",
                  borderRadius: "12px",
                  textTransform: "none",
                  fontFamily: "Inter, sans-serif",
                  fontSize: { xs: "12px", sm: "14px" },
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  px: { xs: "16px", sm: "20px" },
                  py: { xs: "10px", sm: "12px" },
                  width: { xs: "100%", sm: "200px" },
                  "&:hover": { bgcolor: "#F5F5F5", borderColor: "#111" },
                }}
              >
                Download Brochure
              </BrochureGateButton>
            )}

            <Button
              variant="contained"
              endIcon={
                <ArrowForwardIcon
                  sx={{ fontSize: { xs: "15px", sm: "18px" } }}
                />
              }
              onClick={() => openModal(productName)}
              sx={{
                color: "#fff",
                bgcolor: "#111",
                borderRadius: "12px",
                textTransform: "none",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "12px", sm: "14px" },
                fontWeight: 500,
                whiteSpace: "nowrap",
                px: { xs: "16px", sm: "20px" },
                py: { xs: "11px", sm: "13px" },
                boxShadow: "none",
                width: { xs: "100%", sm: "200px" },
                "&:hover": { bgcolor: "#333", boxShadow: "none" },
              }}
            >
              Book a Consultation
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Machine image. It sits outside the hero block, so it carries the same
          side padding itself to line its edges up with the copy above. The gap
          below the button lives here too, as the top padding. */}
      <Box
        sx={{
          padding: { xs: "40px 16px 0 16px", md: "40px 168px 0 168px" },
          background: "#FFF",
        }}
      >
        {/* The padding needs its own box: a `fill` image resolves against the
            padding box of its positioned ancestor, so padding on this element
            would not inset it. */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: image.aspectRatio,
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 900px) calc(100vw - 336px), calc(100vw - 32px)"
            style={{ objectFit: image.fit ?? "cover" }}
            priority
          />
        </Box>
      </Box>

      <SectionTabs
        tabs={tabs.map((t) => t.label)}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {tabs[activeTab]?.panel}

      <ContactCTA product={{ name: productName, contactCTA }} />
    </>
  );
}
