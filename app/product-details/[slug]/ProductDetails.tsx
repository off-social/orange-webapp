"use client";

import BeforeAfter from "@/components/product-details/BeforeAfter";
import ContactCTA from "@/components/product-details/ContactCTA";
import Features from "@/components/product-details/Features";
import GlobalComponents from "@/components/product-details/GlobalComponents";
import IdealFor from "@/components/product-details/IdealFor";
import InkCompatibility from "@/components/product-details/InkCompatibility";
import KeySpecification from "@/components/product-details/KeySpecification";
import PositionProShowcase from "@/components/product-details/PositionProShowcase";
import ProductionCapacity from "@/components/product-details/ProductionCapacity";
import ProductSeoContent from "@/components/product-details/ProductSeoContent";
import Resources from "@/components/product-details/Resources";
import SectionTabs from "@/components/product-details/SectionTabs";
import { ProductProvider } from "@/data/ProductContext";
import type { Product } from "@/data/product.types";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import BrochureGateButton from "@/components/BrochureGateButton";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import { useConsultation } from "@/data/ConsultationContext";

export default function ProductDetails({ product }: { product: Product }) {
  const { openModal } = useConsultation();
  const [activeTab, setActiveTab] = useState(0);

  // "Ideal for" is dropped entirely when a product has no ideal-application
  // cards and no applications grid (e.g. Rocket) — the tab would otherwise
  // open onto a bare heading.
  const hasShowcase = product.showcase !== undefined;
  const showcaseInKeySpec = product.showcase?.keySpecificationOnly === true;
  // Only honoured inside the tab: the tab opens by default, so the H1 is in
  // the server-rendered HTML. Below every tab it'd sit after the tab content.
  const showcaseHeadingIsH1 =
    showcaseInKeySpec && product.showcase?.headingIsPageH1 === true;

  const tabs = [
    {
      label: "Key Specification",
      content: (
        <>
          <KeySpecification />
          {showcaseInKeySpec && <PositionProShowcase />}
          <ProductSeoContent />
        </>
      ),
    },
    { label: "Ink Compatibility", content: <InkCompatibility /> },
    { label: "Features", content: <Features /> },
    ...(product.idealFor.fabrics.length > 0 || product.idealFor.applicationsGrid
      ? [{ label: "Ideal for", content: <IdealFor /> }]
      : []),
    { label: "Production Capacity", content: <ProductionCapacity /> },
    { label: "Global Components", content: <GlobalComponents /> },
  ];

  return (
    <ProductProvider value={product}>
      {/* Hero section */}
      <Box
        sx={{
          display: "flex",
          padding: { xs: "64px 16px 0 16px", md: "100px 168px 0 168px" },
          flexDirection: "column",
          alignItems: "center",
          gap: "64px",
          alignSelf: "stretch",
          background: "#FFF",
        }}
      >
        {/* Heading + subtitle + buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: { xs: "16px", md: "20px" },
            alignSelf: "stretch",
          }}
        >
          {/* The name drops to a <p> (same styling) when the product opts out,
              or when the showcase heading is the page H1 */}
          <Typography
            component={
              product.nameAsParagraph || showcaseHeadingIsH1 ? "p" : "h1"
            }
            sx={{
              color: "#333",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              // A long heroTitle gets a smaller size so it doesn't wrap heavily
              ...(product.heroTitle
                ? {
                    fontSize: { xs: "32px", md: "50px" },
                    lineHeight: { xs: "40px", md: "60px" },
                  }
                : {
                    fontSize: { xs: "40px", md: "72px" },
                    lineHeight: { xs: "52px", md: "67.2px" },
                  }),
              fontWeight: 500,
              letterSpacing: "-1px",
              m: 0,
            }}
          >
            {product.heroTitle ?? product.name}
          </Typography>

          <Typography
            sx={{
              color: "#707070",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "14px", md: product.heroTitle ? "16px" : "20px" },
              fontWeight: 500,
              lineHeight: {
                xs: "22.4px",
                md: product.heroTitle ? "25.6px" : "26px",
              },
              letterSpacing: 0,
            }}
          >
            {product.tagline}
          </Typography>

          {(product.heroHighlight || product.heroDescription) && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                maxWidth: "730px",
                textAlign: "center",
              }}
            >
              {product.heroHighlight && (
                <Typography
                  sx={{
                    color: "#333",
                    fontFamily: "Inter, sans-serif",
                    fontSize: { xs: "16px", md: "20px" },
                    fontWeight: 600,
                    lineHeight: { xs: "25.6px", md: "26px" },
                  }}
                >
                  {product.heroHighlight}
                </Typography>
              )}
              {product.heroDescription && (
                <Typography
                  sx={{
                    color: "#707070",
                    fontFamily: "Inter, sans-serif",
                    fontSize: { xs: "14px", md: "16px" },
                    fontWeight: 400,
                    lineHeight: { xs: "22.4px", md: "25.6px" },
                  }}
                >
                  {product.heroDescription}
                </Typography>
              )}
            </Box>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: { xs: "nowrap", sm: "wrap" },
              justifyContent: "center",
              gap: { xs: "10px", sm: "12px" },
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <Button
              variant="contained"
              endIcon={
                <ArrowForwardIcon
                  sx={{ fontSize: { xs: "15px", sm: "18px" } }}
                />
              }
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
                flex: { xs: "1 1 0", sm: "0 0 auto" },
                minWidth: 0,
                width: { xs: "auto", sm: "200px" },
                order: 2,
                "&:hover": { bgcolor: "#333", boxShadow: "none" },
              }}
              onClick={() => openModal(product.name)}
            >
              Book a Consultation
            </Button>

            {product.resources.brochure.brochureUrl && (
              <BrochureGateButton
                variant="outlined"
                url={product.resources.brochure.brochureUrl}
                product={product.name}
                startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: "18px" }} />}
                sx={{
                  color: "#111",
                  bgcolor: "#fff",
                  borderColor: "#e0e0e0",
                  borderRadius: "12px",
                  textTransform: "none",
                  fontFamily: "Inter, sans-serif",
                  fontSize: { xs: "12px", sm: "14px" },
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  px: { xs: "16px", sm: "20px" },
                  py: { xs: "11px", sm: "13px" },
                  boxShadow: "none",
                  flex: { xs: "1 1 0", sm: "0 0 auto" },
                  minWidth: 0,
                  width: { xs: "auto", sm: "200px" },
                  order: 1,
                  "&:hover": {
                    bgcolor: "#f5f5f5",
                    borderColor: "#111",
                    boxShadow: "none",
                  },
                }}
              >
                Download Brochure
              </BrochureGateButton>
            )}
          </Box>
        </Box>

        {/* Product image - Mobile */}
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            position: "relative",
            width: "100%",
            height: "269px",
            aspectRatio: "187/128",
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          <Image
            src={product.heroImage.mobile}
            alt={product.heroImage.alt ?? product.name}
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
            priority
          />
        </Box>

        {/* Product image - Desktop */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            width: "100%",
            lineHeight: 0,
          }}
        >
          <Image
            src={product.heroImage.desktop}
            alt={product.heroImage.alt ?? product.name}
            width={1920}
            height={900}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
            }}
            priority
          />
        </Box>
      </Box>

      {/* Before/after print comparison — directly under the hero image */}
      <BeforeAfter />

      {/* Tab bar */}
      <SectionTabs
        tabs={tabs.map((tab) => tab.label)}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab content */}
      {tabs[activeTab]?.content}

      {/* Permanent sections */}
      <Resources />
      {hasShowcase && !showcaseInKeySpec && <PositionProShowcase />}
      <ContactCTA />
    </ProductProvider>
  );
}
