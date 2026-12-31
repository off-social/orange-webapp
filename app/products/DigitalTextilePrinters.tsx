"use client";

import MachineImageCarousel, {
  type MachineImageCarouselHandle,
} from "@/components/products/MachineImageCarousel";
import { useConsultation } from "@/data/ConsultationContext";
import { hasProductPage, productHref } from "@/data/products";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type PreviewImage = {
  src: string;
  name: string;
  desc: string;
};

type BrandItem = {
  name: string;
  image: string;
  previewImage: PreviewImage[];
};

const brands: BrandItem[] = [
  {
    name: "Colorix",
    image: "/colorix.webp",
    previewImage: [
      {
        src: "/PositionPro-angle-home.webp",
        name: "Position Pro Digital Textile Printer",
        desc: "Precision Positioning for High-Speed Fabric Printing.",
      },
      {
        src: "/hyperjet/HyperJet-angle-home.webp",
        name: "HYPER JET Carpet Printing Machine",
        desc: "Industrial Digital Carpet and Thick Fabric Printer.",
      },
      {
        src: "/FabPro1i1.webp",
        name: "FabPro 1i Digital Textile Printer (Made in India)",
        desc: "Engineered for Vibrant Prints, Faster Production & Superior Quality",
      },
      {
        src: "/OvionJet-colorix.webp",
        name: "Ovion Jet Hybrid Digital Textile Printer",
        desc: "Built for Apparel. Driven by Innovation.",
      },
      {
        src: "/FabPro2i-colorix.webp",
        name: "FabPro 2i Digital Textile Printer (Made in India)",
        desc: "High-Speed Precision Textile Printing.",
      },
      {
        src: "/SubProII-colorix.webp",
        name: "SubPro II Industrial Sublimation Printer",
        desc: "Designed to Handle Demanding Production with Ease.",
      },
      // Former Rado machines, now listed under Colorix.
      {
        src: "/AlphaII-colorix.webp",
        name: "Alpha II Industrial Sublimation Printer",
        desc: "Built for Continuous Production and Exceptional Transfer Quality.",
      },
      {
        src: "/AlphaIII-colorix.webp",
        name: "Alpha III Industrial Sublimation Printer",
        desc: "Built for Maximum Output and Uninterrupted Production.",
      },
      {
        src: "/Alpha15-colorix.webp",
        name: "Alpha 15 Industrial Sublimation Printer",
        desc: "Built for Ultra-High Production and Industrial-Grade Performance.",
      },
      {
        src: "/Alpha16-colorix.webp",
        name: "Alpha 16 Industrial Sublimation Printer",
        desc: "Combining Power, Precision, and Production Efficiency.",
      },
      // FoilJet machines hidden for now.
      // {
      //   src: "/radoimg1.webp",
      //   name: "FoilJet 8 Head Digital Printer",
      //   desc: "Designed for High-Impact Effects and Superior Visual Appeal.",
      // },
      // {
      //   src: "/radoimg2.webp",
      //   name: "FoilJet 16 Head Digital Printer",
      //   desc: "Designed for Large-Scale Printing with Consistent Results.",
      // },
    ],
  },
  {
    name: "Homer",
    image: "/homer.webp",
    previewImage: [
      {
        src: "/K241.webp",
        name: "K24 Digital Textile Printer",
        desc: "Engineered for Exceptional Precision & Consistent Print Accuracy.",
      },
      {
        src: "/K321.webp",
        name: "K32 Digital Textile Printer",
        desc: "Delivering Accurate, High-Quality Results Across Every Print Run.",
      },
      {
        src: "/K641.webp",
        name: "K64 Digital Textile Printer",
        desc: "Advanced Precision for Superior Fabric Print Quality.",
      },
      {
        src: "/RoketImg1.webp",
        name: "Rocket Digital Textile Printer",
        desc: "World's Fastest Digital Textile Printer.",
      },
    ],
  },
  {
    name: "MAS",
    image: "/MAS.webp",
    previewImage: [
      {
        src: "/MAS2.webp",
        name: "MAS Vertical",
        desc: "Smarter Way to Print Double-Sided Fabrics.",
      },
      {
        src: "/MAS1.webp",
        name: "MAS Twelve",
        desc: "Designed for Continuous Industrial Production.",
      },
    ],
  },
  // Pengda hidden for now. Backup: uncomment this block to restore it.
  // {
  //   name: "Pengda",
  //   image: "/pengda.webp",
  //   previewImage: [
  //     {
  //       src: "/Pengda1.webp",
  //       name: "Pengda Industrial Sublimation Machine",
  //       desc: "Delivering Reliable Performance for High-Volume Textile Applications.",
  //     },
  //   ],
  // },
  {
    name: "MS",
    image: "/ms.webp",
    previewImage: [
      {
        src: "/MP5000.webp",
        name: "MP5000 Industrial Digital Textile Printer",
        desc: "Multi-Pass Direct-to-Fabric Printing at up to 585 m²/hr.",
      },
      {
        src: "/Minilario01.webp",
        name: "Minilario Industrial Digital Textile Printer",
        desc: "Optimized for Efficiency, Reliability, and Scalable Growth.",
      },
    ],
  },
];

const FADE_ANIM = "fadeSlideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards";

export default function DigitalTextilePrinters() {
  const { openModal } = useConsultation();
  const [selected, setSelected] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const [hoveredBrand, setHoveredBrand] = useState<number | null>(null);
  const carouselRef = useRef<MachineImageCarouselHandle>(null);

  const handleBrandChange = (index: number) => {
    setSelected(index);
    setActiveImg(0);
  };

  const activeImages = brands[selected]?.previewImage ?? [];

  const currentImg = activeImages[activeImg];
  const animKey = `${selected}-${activeImg}`;
  // Enable "Know More" only for products that have a registered details page.
  const knowMoreDisabled =
    !currentImg || !hasProductPage(currentImg.name);

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Heading */}
      <Box sx={{ textAlign: "center", pt: { xs: 5, md: 8 }, pb: 2, px: 2 }}>
        <Typography
          component="h1"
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
          Digital Textile Printers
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
          High-Speed Fabric Printing Systems
        </Typography>
      </Box>

      {/* Brand Selector */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "nowrap",
          justifyContent: { xs: "flex-start", md: "center" },
          gap: { xs: "8px", md: "14px" },
          mt: 3,
          px: { xs: 1, md: 0 },
          maxWidth: "900px",
          mx: "auto",
          overflowX: { xs: "auto", md: "visible" },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {brands.map((brand, index) => (
          <Button
            key={brand.name}
            onClick={() => handleBrandChange(index)}
            onMouseEnter={() => setHoveredBrand(index)}
            onMouseLeave={() => setHoveredBrand(null)}
            sx={{
              flex: { xs: "0 0 auto", md: "1 0 0" },
              minWidth: { xs: "100px", md: 0 },
              display: "flex",
              padding: "10px 12px",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              borderRadius: "16px",
              border:
                selected === index ? "2px solid #F6891F" : "1px solid #E0E0E0",
              background: "#fff",
              boxShadow: "none",
              transition: "border 0.2s",
              "&:hover": { boxShadow: "none" },
            }}
          >
            <Box
              sx={{
                width: { xs: "120px", md: "100%" },
                height: { xs: "40px", md: "56px" },
                position: "relative",
                transition: "filter 0.25s",
                filter:
                  selected === index || hoveredBrand === index
                    ? "none"
                    : "grayscale(1)",
              }}
            >
              <Image
                src={brand.previewImage[0]?.src ?? brand.image}
                alt={brand.name}
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>
            <Box
              sx={{
                width: { xs: "55px", md: "100%" },
                height: { xs: "30px", md: "22px" },
                position: "relative",
                transition: "filter 0.25s",
                filter:
                  selected === index || hoveredBrand === index
                    ? "none"
                    : "grayscale(1)",
              }}
            >
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>
          </Button>
        ))}
      </Box>

      {/* Carousel */}
      {activeImages.length > 0 && (
        <Box sx={{ width: "100%", mt: 5 }}>
          <MachineImageCarousel
            ref={carouselRef}
            images={activeImages}
            resetKey={`${selected}`}
            onActiveIndexChange={setActiveImg}
          />
        </Box>
      )}

      {/* Product info */}
      {currentImg && (
        <>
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
              variant="outlined"
              disabled={knowMoreDisabled}
              {...(knowMoreDisabled
                ? {}
                : { component: Link, href: productHref(currentImg.name) })}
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
                width: { xs: "auto", md: "auto" },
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
                width: { xs: "auto", md: "auto" },
                "&:hover": { bgcolor: "#e07a18", boxShadow: "none" },
              }}
              onClick={() => openModal(currentImg.name)}
            >
              Book a Consultation
            </Button>
          </Box>

          {/* Dot indicators */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: "4px",
              mt: "20px",
              mb: { xs: 6, md: 10 },
            }}
          >
            {activeImages.map((_, i) => (
              <Box
                key={i}
                onClick={() => carouselRef.current?.scrollToIndex(i)}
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
        </>
      )}
    </Box>
  );
}
