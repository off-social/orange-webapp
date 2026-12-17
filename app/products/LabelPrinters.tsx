"use client";

import { useConsultation } from "@/data/ConsultationContext";
import { productHref } from "@/data/products";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const products = [
  {
    src: "/LabelPrinters-JetixLab.webp",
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

// Same arrow buttons as the home page carousels.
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


export default function LabelPrinters() {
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

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setActiveImg(Math.round(el.scrollLeft / getSlideWidth()));
  };

  const scrollTo = (index: number) => {
    scrollRef.current?.scrollTo({
      left: index * getSlideWidth(),
      behavior: "smooth",
    });
  };

  const currentImg = products[activeImg];
  const animKey = `label-${activeImg}`;

  return (
    <Box sx={{ width: "100%", overflow: "hidden", bgcolor: "#F5F5F5" }}>
      <style>{`@keyframes fadeSlideUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }`}</style>

      {/* Heading */}
      <Box sx={{ textAlign: "center", pt: { xs: 5, md: 8 }, pb: 2, px: 2 }}>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "24px", md: "40px" },
            fontWeight: 500,
            color: "#333",
            fontFamily: "Inter, sans-serif",
            lineHeight: { xs: "31.2px", md: "52px" },
            letterSpacing: "-1px",
            m: 0,
          }}
        >
          Label Printers
        </Typography>
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 400,
            color: "#707070",
            fontFamily: "Inter, sans-serif",
            lineHeight: "25.6px",
            mt: "4px",
          }}
        >
          Advanced Label Printing Solutions
        </Typography>
      </Box>

      {/* Carousel */}
      <Box sx={{ width: "100%", mt: 5, position: "relative" }}>
        {products.length > 1 && (
          <Button
            aria-label="Previous label printer"
            onClick={() => scrollTo(Math.max(0, activeImg - 1))}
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
          {products.map((img, index) => (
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
                src={img.src}
                alt={img.name}
                width={900}
                height={500}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </Box>
          ))}
        </Box>

        {products.length > 1 && (
          <Button
            aria-label="Next label printer"
            onClick={() =>
              scrollTo(Math.min(products.length - 1, activeImg + 1))
            }
            disabled={activeImg === products.length - 1}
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

      {/* Product info */}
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
            fontFamily: "Inter, sans-serif",
            fontSize: "20px",
            fontWeight: 500,
            lineHeight: "26px",
          }}
        >
          {currentImg.name}
        </Typography>
        <Typography
          sx={{
            color: "#707070",
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            fontWeight: 500,
            lineHeight: "19.2px",
            mt: "6px",
          }}
        >
          {currentImg.desc}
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
          px: { xs: "16px", md: 0 },
          animation: FADE_ANIM,
        }}
      >
        <Button
          variant="contained"
          endIcon={
            <ArrowForwardIcon
              sx={{ fontSize: { xs: "13px !important", md: "15px !important" } }}
            />
          }
          sx={{
            bgcolor: "#F6891F",
            color: "#fff",
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "12px", md: "14px" },
            fontWeight: 500,
            px: { xs: "16px", md: 3 },
            py: "13px",
            boxShadow: "none",
            whiteSpace: "nowrap",
            width: "auto",
            order: 2,
            "&:hover": { bgcolor: "#e07a18", boxShadow: "none" },
          }}
          onClick={() => openModal(currentImg.name)}
        >
          Book a Consultation
        </Button>
        <Button
          component={Link}
          href={productHref(currentImg.name)}
          variant="outlined"
          sx={{
            color: "#111",
            bgcolor: "#fff",
            borderColor: "#e0e0e0",
            borderRadius: "12px",
            textTransform: "none",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "12px", md: "14px" },
            fontWeight: 500,
            px: { xs: "16px", md: 3 },
            py: "13px",
            boxShadow: "none",
            whiteSpace: "nowrap",
            width: "auto",
            order: 1,
            "&:hover": { bgcolor: "#f5f5f5", boxShadow: "none" },
          }}
        >
          Know More
        </Button>
      </Box>

      {/* Dots */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "4px",
          mt: "20px",
          mb: { xs: 6, md: 10 },
        }}
      >
        {products.map((_, i) => (
          <Box
            key={i}
            onClick={() => scrollTo(i)}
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
    </Box>
  );
}
