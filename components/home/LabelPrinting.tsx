"use client";

import { hasProductPage, productHref } from "@/data/products";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useConsultation } from "@/data/ConsultationContext";

type Product = { src: string; name: string; desc: string };

const PRODUCTS: Product[] = [
  {
    src: "/JetixLab-hero.webp",
    name: "JetixLab Industrial Digital Label Printer",
    desc: "Delivering Precision, Flexibility, and Consistent Output.",
  },
  {
    src: "/DataviQ-hero.webp",
    name: "DataviQ Industrial Variable Data Inkjet Printer",
    desc: "Transforming Data into Print.",
  },
];

const FADE_ANIM = "fadeSlideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards";

// Same arrow buttons as the Textile Printing carousel.
const NAV_BTN_SX = {
  minWidth: { xs: "44px", md: "52px" },
  width: { xs: "44px", md: "52px" },
  height: { xs: "44px", md: "52px" },
  borderRadius: "100px",
  border: "1px solid #e8e8e8",
  color: "#111",
  bgcolor: "#fff",
  boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
  transition: "all 0.2s ease",
  "&:hover": {
    border: "1px solid #F6891F",
    bgcolor: "#F6891F",
    color: "#fff",
    boxShadow: "0 6px 20px rgba(246,137,31,0.35)",
    transform: "translateY(-50%) scale(1.08)",
  },
  "&.Mui-disabled": {
    border: "1px solid #ededed",
    color: "#cfcfcf",
    bgcolor: "#fff",
    boxShadow: "none",
    opacity: 0.6,
  },
};

const LabelPrinting = () => {
  const { openModal } = useConsultation();
  const [activeImg, setActiveImg] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Distance from one slide to the next (slide width + gap), measured from the
  // DOM: scrollWidth / count would include the strip's side padding.
  const getSlideWidth = () => {
    const el = scrollRef.current;
    if (!el || el.children.length === 0) return 0;
    const first = el.children[0] as HTMLElement;
    if (el.children.length === 1) return first.offsetWidth;
    const second = el.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  };

  const scrollToIndex = (index: number) => {
    scrollRef.current?.scrollTo({
      left: index * getSlideWidth(),
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setActiveImg(Math.round(el.scrollLeft / getSlideWidth()));
  };

  const currentProduct = PRODUCTS[activeImg];
  const animKey = `label-${activeImg}`;
  // "Know More" stays disabled until the product has a details page.
  const knowMoreDisabled = !hasProductPage(currentProduct.name);

  return (
    <Box sx={{ width: "100%" }}>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>

      {/* Product Image Carousel — full-bleed so the next machine peeks past
          the section's padding, same as the Textile Printing carousel. */}
      <Box
        sx={{
          position: "relative",
          mt: 2,
          width: { xs: "100%", sm: "100vw" },
          left: { sm: "50%" },
          ml: { sm: "-50vw" },
        }}
      >
        {PRODUCTS.length > 1 && (
          <Button
            onClick={() => scrollToIndex(Math.max(0, activeImg - 1))}
            disabled={activeImg === 0}
            sx={{
              ...NAV_BTN_SX,
              display: { xs: "none", md: "flex" },
              position: "absolute",
              left: { md: "192px" },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
            }}
          >
            <ArrowBackIcon sx={{ fontSize: "20px" }} />
          </Button>
        )}

        <Box
          ref={scrollRef}
          onScroll={handleScroll}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: "5%", sm: "8%", md: "20%" },
            px: { xs: "8vw", sm: "17.5vw", md: "22.5vw" },
            width: "100%",
            overflowX: "scroll",
            overflowY: "hidden",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {PRODUCTS.map((product, index) => (
            <Box
              key={index}
              sx={{
                width: { xs: "auto", sm: "65vw", md: "55vw" },
                height: { xs: "181px", sm: "240px", md: "22vw" },
                aspectRatio: { xs: "201 / 101", sm: "unset" },
                alignSelf: "stretch",
                flexShrink: 0,
                scrollSnapAlign: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                src={product.src}
                alt={product.name}
                width={900}
                height={500}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  borderRadius: "20px",
                }}
              />
            </Box>
          ))}
        </Box>

        {PRODUCTS.length > 1 && (
          <Button
            onClick={() =>
              scrollToIndex(Math.min(PRODUCTS.length - 1, activeImg + 1))
            }
            disabled={activeImg === PRODUCTS.length - 1}
            sx={{
              ...NAV_BTN_SX,
              display: { xs: "none", md: "flex" },
              position: "absolute",
              right: { md: "192px" },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
            }}
          >
            <ArrowForwardIcon sx={{ fontSize: "20px" }} />
          </Button>
        )}
      </Box>

      {/* Product name + description */}
      <Box
        key={animKey}
        sx={{
          textAlign: "center",
          px: { xs: "16px", sm: "10%", md: "20%" },
          mt: { xs: 2, md: 3 },
          animation: FADE_ANIM,
        }}
      >
        <Typography
          sx={{
            color: "#333",
            textAlign: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: "20px",
            fontWeight: 500,
            lineHeight: "26px",
            letterSpacing: 0,
          }}
        >
          {currentProduct.name}
        </Typography>
        <Typography
          sx={{
            color: "#707070",
            textAlign: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            fontWeight: 500,
            lineHeight: "19.2px",
            mt: "6px",
          }}
        >
          {currentProduct.desc}
        </Typography>
      </Box>

      {/* Buttons */}
      <Box
        key={`btn-${animKey}`}
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: { xs: "10px", md: 2 },
          mt: 3,
          justifyContent: "center",
          animation: FADE_ANIM,
          px: { xs: "16px", md: 0 },
        }}
      >
        <Button
          variant="outlined"
          disabled={knowMoreDisabled}
          {...(knowMoreDisabled
            ? {}
            : { component: Link, href: productHref(currentProduct.name) })}
          sx={{
            color: "#111",
            bgcolor: "#fff",
            borderColor: "#e0e0e0",
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "12px", md: "13px" },
            fontWeight: 500,
            lineHeight: "20.8px",
            p: { xs: "12px 16px", md: "16px" },
            boxShadow: "none",
            flexShrink: 0,
            whiteSpace: "nowrap",
            width: { xs: "auto", md: "200px" },
            "&:hover": { bgcolor: "#f5f5f5", boxShadow: "none" },
            "&.Mui-disabled": {
              color: "#bdbdbd",
              borderColor: "#e0e0e0",
              bgcolor: "#fff",
            },
          }}
        >
          Know More
        </Button>
        <Button
          variant="contained"
          endIcon={
            <ArrowForwardIcon
              sx={{ fontSize: { xs: "14px !important", md: "16px !important" } }}
            />
          }
          sx={{
            bgcolor: "#F6891F",
            color: "#fff",
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "12px", md: "13px" },
            fontWeight: 500,
            lineHeight: "20.8px",
            gap: { xs: "6px", md: "8px" },
            p: { xs: "12px 16px", md: "16px" },
            boxShadow: "none",
            flexShrink: 0,
            whiteSpace: "nowrap",
            width: { xs: "auto", md: "200px" },
            "&:hover": { bgcolor: "#e07a18", boxShadow: "none" },
          }}
          onClick={() => openModal(currentProduct.name)}
        >
          Book a Consultation
        </Button>
      </Box>

      {/* Dot indicators */}
      {PRODUCTS.length > 1 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "4px",
            mt: "20px",
            mb: { xs: 4, md: 2 },
          }}
        >
          {PRODUCTS.map((_, i) => (
            <Box
              key={i}
              onClick={() => scrollToIndex(i)}
              sx={{
                width: i === activeImg ? "24px" : "8px",
                height: "8px",
                borderRadius: "16px",
                bgcolor: i === activeImg ? "#111" : "#e0e0e0",
                cursor: "pointer",
                transition: "width 0.2s, background-color 0.2s",
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default LabelPrinting;
