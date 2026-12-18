"use client";

import type { BlogPostListItem } from "@/data/blog.types";
import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import IndustryCards from "./IndustryCards";
import { useState } from "react";
import DrivingSustainablePrinting from "./DrivingSustainablePrinting";
import HomeHero from "./HomeHero";
import IndustryPresence from "./IndustryPresence";
import InkSolutions from "./InkSolutions";
import LabelPrinting from "./LabelPrinting";
import LogoMarquee from "./LogoMarquee";
import MeetRocketBuiltProduction from "./MeetRocketBuiltProduction";
import PublicationPrinting from "./PublicationPrinting";
import ScrollVideos from "./ScrollVideos";
import StatsSection from "./StatsSection";
import TextileHero from "./TextileHero";
import TextilePrinting from "./TextilePrinting";
import TextileProcessing from "./TextileProcessing";
import TheFutureofDigitalPrinting from "./TheFutureofDigitalPrinting";
import ThePowerOfOrange from "./ThePowerOfOrange";

const Home = ({ newsPosts = [] }: { newsPosts?: BlogPostListItem[] }) => {
  const [value, setValue] = useState(0);

  return (
    <>
      <Grid size={12}>
        <HomeHero />
      </Grid>

      {/* Logo Marquee */}
      <Grid size={12}>
        <LogoMarquee />
      </Grid>

      {/* Ecosystem Section */}
      <Grid size={12}>
        <Box
          sx={{
            display: "flex",
            padding: { xs: "48px 16px", md: "100px 168px" },
            flexDirection: "column",
            alignItems: "center",
            gap: { xs: "24px", md: "40px" },
            alignSelf: "stretch",
            bgcolor: "#FFF",
          }}
        >
          {/* Title group */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              component="h2"
              sx={{
                color: "#707070",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "12px", md: "16px" },
                fontWeight: 400,
                lineHeight: "25.6px",
                letterSpacing: "10px",
                textTransform: "uppercase",
              }}
            >
              A COMPLETE
            </Typography>
            <Typography
              component="h2"
              sx={{
                textAlign: "center",
                fontSize: { xs: "24px", md: "40px" },
                fontWeight: 500,
                color: "#333",
                lineHeight: { xs: "31.2px", md: "52px" },
                letterSpacing: 0,
                fontFamily: "Inter, sans-serif",
                m: 0,
              }}
            >
              Digital Printing Ecosystem
            </Typography>
          </Box>

          {/* Tabs — pill style */}
          {/* Tabs ki jagah ye use karo */}
          <Box
            sx={{
              display: "flex",
              gap: "12px",
              flexWrap: { xs: "nowrap", md: "wrap" },
              justifyContent: { xs: "flex-start", md: "center" },
              alignItems: "center",
              overflowX: { xs: "auto", md: "visible" },
              width: "100%",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": { display: "none" },
              pb: { xs: "4px", md: 0 },
            }}
          >
            {[
              "Textile Printing",
              "Textile Processing",
              "Label Printing",
              "Publication Printing",
              "Ink Solutions",
            ].map((label, index) => (
              <Button
                key={index}
                onClick={() => setValue(index)}
                sx={{
                  display: "flex",
                  padding: { xs: "8px 20px", md: "12px 24px" },
                  alignItems: "center",
                  gap: "8px",
                  borderRadius: "32px",
                  bgcolor: value === index ? "#111" : "#FFF",
                  color: value === index ? "#FFF" : "#333",
                  border:
                    value === index ? "1px solid #111" : "1px solid #E0E0E0",
                  textTransform: "none",
                  fontFamily: "Inter, sans-serif",
                  fontSize: { xs: "12px", md: "14px" },
                  fontStyle: "normal",
                  fontWeight: 500,
                  lineHeight: { xs: "19.2px", md: "22.4px" },
                  minWidth: "unset",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  "&:hover": {
                    bgcolor: value === index ? "#111" : "#f5f5f5",
                  },
                }}
              >
                {label}
              </Button>
            ))}
          </Box>

          {/* Tab content */}
          <Box sx={{ width: "100%" }}>
            {value === 0 && <TextilePrinting />}
            {value === 1 && <TextileProcessing />}
            {value === 2 && <LabelPrinting />}
            {value === 3 && <PublicationPrinting />}
            {value === 4 && <InkSolutions />}
          </Box>
        </Box>
      </Grid>

      {/* Exceptional Quality Section */}
      <Grid size={12} sx={{ bgcolor: "#EFEFEF", pb: 0 }}>
        <Box
          sx={{
            display: "flex",
            padding: { xs: "48px 24px 0 24px", md: "80px 168px 0 168px" },
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
            alignSelf: "stretch",
          }}
        >
          {/* Centered heading + subtitle */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Typography
              sx={{
                color: "#333",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "28px", md: "40px" },
                fontWeight: 500,
                lineHeight: { xs: "36px", md: "52px" },
                letterSpacing: "-1px",
              }}
            >
              Exceptional Quality
            </Typography>
            <Typography
              sx={{
                color: "#707070",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: "16px",
                fontWeight: 500,
                lineHeight: "25.6px",
              }}
            >
              Textile printers engineered for peak performance
            </Typography>
          </Box>

          {/* Stats — centered */}
          <Box
            sx={{ display: "flex", justifyContent: "center", width: "100%" }}
          >
            <StatsSection />
          </Box>

          {/* Full-width printer image */}
          <Box sx={{ width: "100%", lineHeight: 0 }}>
            <Image
              src="/ExceptionalQuality-PositionPro2i-Technician.webp"
              alt="Colorix Position Pro 2i digital textile printer printing a marble design, with a technician at the control panel"
              width={1877}
              height={838}
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "520px",
                objectFit: "contain",
                objectPosition: "center bottom",
                display: "block",
              }}
            />
          </Box>
        </Box>
      </Grid>

      {/* Industries Section */}
      <Grid
        size={12}
        sx={{
          bgcolor: "#202020",
          backgroundImage: "url('/bgblackLine.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Box
          sx={{
            display: "flex",
            padding: { xs: "48px 16px", md: "100px 40px", lg: "100px 96px" },
            flexDirection: "column",
            alignItems: "center",
            gap: { xs: "32px", md: "64px" },
            alignSelf: "stretch",
          }}
        >
          {/* Title group */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Typography
              sx={{
                color: "#E0E0E0",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: "25.6px",
                letterSpacing: "10px",
                textTransform: "uppercase",
              }}
            >
              INDUSTRIES
            </Typography>
            <Typography
              sx={{
                color: "#F6891F",
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "28px", md: "40px" },
                fontWeight: 500,
                lineHeight: { xs: "36px", md: "52px" },
                letterSpacing: "-1px",
              }}
            >
              Solutions for Every Printing Need
            </Typography>
          </Box>

          {/* Industry cards: side by side on desktop, a swipeable row with arrows on smaller screens */}
          <IndustryCards />
        </Box>
      </Grid>

      {/* <Grid size={12}>
        <MovingToDigital />
      </Grid> */}
      <Grid size={12}>
        <MeetRocketBuiltProduction />
      </Grid>
      <Grid size={12}>
        <ThePowerOfOrange />
      </Grid>
      <Grid size={12}>
        <ScrollVideos />
      </Grid>
      <Grid size={12}>
        <TheFutureofDigitalPrinting />
      </Grid>
      <Grid size={12}>
        <IndustryPresence newsPosts={newsPosts} />
      </Grid>
      <Grid size={12}>
        <DrivingSustainablePrinting />
      </Grid>
      <Grid size={12}>
        <TextileHero />
      </Grid>
    </>
  );
};

export default Home;
