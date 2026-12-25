"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

const CARDS = [
  {
    src: "/reva/nozzles.webp",
    width: 629,
    height: 751,
    title: "3 Nozzles Per Compartment",
    desc: "Every washing compartment is fitted with three nozzles.",
  },
  {
    src: "/reva/drum-design.webp",
    width: 1238,
    height: 803,
    title: "Unique Drum Design for Open Width",
    desc: "Fabric crosses over below the liquor surface, so wave water has no influence on it and does not lengthen the fabric.",
  },
];

/** The two brochure diagrams, each with the point it makes. */
export default function WashingTechnologySection() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "40px",
        padding: {
          xs: "64px 16px 40px",
          md: "100px 40px 40px",
          lg: "100px 168px 40px 168px",
        },
        background: "#FFF",
      }}
    >
      <Typography
        component="h2"
        sx={{
          color: "#333",
          textAlign: "center",
          fontFamily: "Inter, sans-serif",
          fontSize: { xs: "24px", md: "40px" },
          fontWeight: 500,
          lineHeight: { xs: "31.2px", md: "52px" },
          letterSpacing: { xs: 0, md: "-1px" },
          m: 0,
        }}
      >
        Washing Technology
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "repeat(2, minmax(0, 1fr))",
          },
          gap: "16px",
          width: "100%",
          maxWidth: "1104px",
        }}
      >
        {CARDS.map((card) => (
          <Box
            key={card.title}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #E0E0E0",
              background: "#FFF",
            }}
          >
            <Image
              src={card.src}
              alt={card.title}
              width={card.width}
              height={card.height}
              sizes="(min-width: 900px) 520px, calc(100vw - 64px)"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "340px",
                objectFit: "contain",
              }}
            />
            <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Typography
                component="h3"
                sx={{
                  color: "#333",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  lineHeight: "25.6px",
                  m: 0,
                }}
              >
                {card.title}
              </Typography>
              <Typography
                sx={{
                  color: "#707070",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  lineHeight: "22.4px",
                }}
              >
                {card.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
