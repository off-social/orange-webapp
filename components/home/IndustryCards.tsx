"use client";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const INDUSTRIES = [
  {
    img: "/Textile-Industries-line.webp",
    alt: "Line drawing of the Colorix FabPro 2i digital textile printer printing a floral fabric",
    title: "Textile Industries",
    desc: "High-speed digital textile printing solutions engineered for vibrant, durable results across sublimation, direct-to-fabric, and pigment printing applications.",
  },
  {
    img: "/Publication-Industries-line.webp",
    alt: "Line drawing of a Colorix inline publication printing line producing magazines and books",
    title: "Publication Industries",
    desc: "Professional-grade printing systems delivering sharp, consistent quality for books, magazines, catalogues, and high-volume publication workflows.",
  },
  {
    img: "/Label-Industries-line.webp",
    alt: "Line drawing of the Colorix JetixLab digital label press winding printed labels onto a reel",
    title: "Label Industries",
    desc: "Precision digital label printers built for flexible packaging, product labels, and short-run specialty prints with exceptional colour accuracy.",
  },
];

// Same round white arrow as the home "Digital Printing Ecosystem" carousel.
const NAV_BTN_SX = {
  display: { xs: "flex", md: "none" },
  position: "absolute",
  top: "50%",
  zIndex: 2,
  minWidth: "44px",
  width: "44px",
  height: "44px",
  borderRadius: "100px",
  border: "1px solid #e8e8e8",
  color: "#111",
  bgcolor: "#fff",
  boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
  transform: "translateY(-50%)",
  transition: "all 0.2s ease",
  "&:hover": {
    border: "1px solid #F6891F",
    bgcolor: "#F6891F",
    color: "#fff",
  },
  // On the dark section a greyed white circle looks broken; fade to an outline.
  "&.Mui-disabled": {
    border: "1px solid rgba(255, 255, 255, 0.25)",
    color: "rgba(255, 255, 255, 0.35)",
    bgcolor: "transparent",
    boxShadow: "none",
  },
} as const;

const spin = keyframes`
  from { transform: translate(-50%, -50%) rotate(0turn); }
  to { transform: translate(-50%, -50%) rotate(1turn); }
`;
// The ring fades in, holds for the lap, then fades out.
const lap = keyframes`
  0% { opacity: 0; }
  10% { opacity: 1; }
  85% { opacity: 1; }
  100% { opacity: 0; }
`;
const LAP_MS = 1800;

// On hover an orange streak runs once round the card's border, then fades. The ring is a 1px
// masked frame; inside it a large conic-gradient square rotates, so only the
// part under the frame shows.
const RING_SX = {
  position: "absolute",
  inset: "-1px",
  borderRadius: "inherit",
  padding: "1px",
  overflow: "hidden",
  pointerEvents: "none",
  opacity: 0,
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "200%",
    aspectRatio: "1",
    transform: "translate(-50%, -50%)",
    background:
      // 0deg points straight up, so the bright head starts at the card's
      // top centre and its tail trails behind it.
      "conic-gradient(from 0deg, transparent 0 60%, rgba(246, 137, 31, 0.35) 80%, #F6891F 96%, #FFC27A 100%)",
  },
} as const;

/**
 * The three industry cards. From md up they sit side by side; below md they
 * stay in one row and slide left/right, with arrow buttons on either side.
 */
export default function IndustryCards() {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  // Card index nearest the left edge, from the real scroll position.
  const handleScroll = () => {
    const el = listRef.current;
    if (!el || el.children.length < 2) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    const pitch = second.offsetLeft - first.offsetLeft;
    setActive(Math.round(el.scrollLeft / pitch));
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, []);

  const goTo = (index: number) => {
    const el = listRef.current;
    if (!el) return;
    const i = Math.max(0, Math.min(INDUSTRIES.length - 1, index));
    const card = el.children[i] as HTMLElement;
    const first = el.children[0] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: "1248px",
        mx: "auto",
        // Below md the arrows sit in these gutters, clear of the card content.
        px: { xs: "26px", md: 0 },
        boxSizing: "border-box",
      }}
    >
      <Button
        aria-label="Previous industry"
        onClick={() => goTo(active - 1)}
        disabled={active === 0}
        sx={{ ...NAV_BTN_SX, left: 0 }}
      >
        <ArrowBackIcon sx={{ fontSize: "20px" }} />
      </Button>

      <Box
        component="ul"
        ref={listRef}
        onScroll={handleScroll}
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: { xs: "flex", md: "grid" },
          gridTemplateColumns: { md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: "12px", md: "20px" },
          overflowX: { xs: "auto", md: "visible" },
          scrollSnapType: { xs: "x mandatory", md: "none" },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {INDUSTRIES.map((item) => (
          <Box
            component="li"
            key={item.title}
            sx={{
              // One card per view on phones, two on tablets.
              flex: { xs: "0 0 100%", sm: "0 0 calc(50% - 6px)", md: "initial" },
              scrollSnapAlign: "start",
              display: "flex",
              flexDirection: "column",
              padding: { xs: "24px", md: "28px", lg: "32px 32px 36px" },
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              position: "relative",
              textAlign: "center",
              "@media (hover: hover)": {
                // Adding the animations on hover restarts them on every hover.
                "&:hover .industry-ring": {
                  animation: `${lap} ${LAP_MS}ms ease forwards`,
                },
                "&:hover .industry-ring::before": {
                  animation: `${spin} ${LAP_MS}ms ease-in-out forwards`,
                },
                // No lap for reduced motion: the whole border just lights up.
                "@media (prefers-reduced-motion: reduce)": {
                  "&:hover .industry-ring": { animation: "none", opacity: 1 },
                  "&:hover .industry-ring::before": {
                    animation: "none",
                    background: "#F6891F",
                  },
                },
              },
            }}
          >
            <Box className="industry-ring" aria-hidden sx={RING_SX} />
            <Box
              sx={{
                position: "relative",
                aspectRatio: "3 / 2",
                mb: { xs: "20px", md: "24px" },
              }}
            >
              {/* The drawings sit on pure black; screen-blend drops it so the
                  section's patterned background shows through. */}
              <Image
                src={item.img}
                alt={item.alt}
                fill
                sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 33vw"
                style={{ objectFit: "contain", mixBlendMode: "screen" }}
              />
            </Box>
            <Typography
              component="h3"
              sx={{
                color: "#FFF",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "22px", md: "26px" },
                fontWeight: 500,
                lineHeight: { xs: "28px", md: "33.8px" },
                letterSpacing: "-0.6px",
                mb: "10px",
              }}
            >
              {item.title}
            </Typography>
            <Typography
              sx={{
                color: "#A8A8A8",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "14px", md: "15px" },
                fontWeight: 500,
                lineHeight: { xs: "22.4px", md: "24px" },
              }}
            >
              {item.desc}
            </Typography>
          </Box>
        ))}
      </Box>

      <Button
        aria-label="Next industry"
        onClick={() => goTo(active + 1)}
        disabled={atEnd}
        sx={{ ...NAV_BTN_SX, right: 0 }}
      >
        <ArrowForwardIcon sx={{ fontSize: "20px" }} />
      </Button>
    </Box>
  );
}
