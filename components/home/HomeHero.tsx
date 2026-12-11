"use client";

import HeroCarousel, { type HeroSlide } from "@/components/hero/HeroCarousel";
import SlideAdvanced from "@/components/hero/SlideAdvanced";
import SlideFabpro2i from "@/components/hero/SlideFabpro2i";
import SlideRocket from "@/components/hero/SlideRocket";
import { Box, Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const BUTTON_SX = {
  borderRadius: "8px",
  textTransform: "none",
  fontFamily: "Inter, sans-serif",
  fontSize: { xs: "12px", sm: "13px" },
  fontWeight: 500,
  lineHeight: "20.8px",
  // Wider than tall, and sized by its label rather than pinned to a fixed
  // width that the text then fills edge to edge.
  p: { xs: "11px 16px", md: "13px 24px" },
  boxShadow: "none",
  whiteSpace: "nowrap",
  flex: { xs: "1 0 0", sm: "0 0 auto" },
} as const;

/**
 * Home page hero: a poster carousel at the shared hero size, cycling the
 * Advanced Textile Fabric Printer, Rocket and FabPro 2i slides. The site's two
 * primary calls to action sit under the Advanced slide's specification line.
 *
 * "Book a Consultation" is the primary action, so it gets the filled orange
 * style. It is a real link to the contact page rather than the consultation
 * pop-up: a page visit shows up in analytics on its own, and the click also
 * sends a `book_consultation_click` event tagged with where it came from.
 */
export default function HomeHero() {
  const actions = (
    <Box
      // The extra top margin sets these apart from the specification line above;
      // at the paragraph's own spacing they read as part of it.
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: "12px",
        alignItems: "stretch",
        mt: { xs: "14px", lg: "20px" },
      }}
    >
      <Button
        component={Link}
        href="/contact/"
        variant="contained"
        onClick={() =>
          window.gtag?.("event", "book_consultation_click", {
            cta_location: "home_hero",
          })
        }
        endIcon={
          <Image
            src="/Arrow - Right.svg"
            alt=""
            width={16}
            height={16}
            style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
          />
        }
        sx={{
          ...BUTTON_SX,
          bgcolor: "#F6891F",
          color: "#fff",
          gap: { xs: "6px", md: "8px" },
          "& .MuiButton-endIcon": { ml: 0 },
          "&:hover": { bgcolor: "#e07a18", boxShadow: "none" },
        }}
      >
        Book a Consultation
      </Button>
      <Button
        component={Link}
        href="/products"
        variant="outlined"
        sx={{
          ...BUTTON_SX,
          color: "#fff",
          bgcolor: "rgba(255,255,255,0.08)",
          borderColor: "rgba(255,255,255,0.6)",
          "&:hover": {
            bgcolor: "rgba(255,255,255,0.16)",
            borderColor: "#fff",
            boxShadow: "none",
          },
        }}
      >
        Explore Printers
      </Button>
    </Box>
  );

  const slides: HeroSlide[] = [
    {
      render: () => <SlideAdvanced actions={actions} />,
    },
    {
      render: ({ isClone }) => (
        <SlideRocket headingComponent={isClone ? "p" : "h1"} />
      ),
    },
    { render: () => <SlideFabpro2i /> },
  ];

  return <HeroCarousel slides={slides} />;
}
