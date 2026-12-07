"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

export type Feature = {
  /** Path under /public. Left out until the artwork lands; the card keeps the
   *  64px slot reserved either way so the grid never reflows when it arrives. */
  icon?: string;
  title: string;
  desc: string;
};

/** "Engineering Features" tab panel: intro line over a 2-column card grid. */
export default function EngineeringFeatures({
  description,
  features,
}: {
  description: string;
  /** Cards fill a 2-column grid in author order. */
  features: Feature[];
}) {
  // Machines whose artwork hasn't landed drop the icon slot and the fixed
  // card height entirely, rather than showing a blank 64px square.
  const hasIcons = features.some((f) => f.icon);

  return (
    <Box
      sx={{
        display: "flex",
        padding: {
          xs: "64px 16px 40px",
          md: "100px 40px 40px",
          lg: "100px 168px 40px 168px",
        },
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "24px",
        alignSelf: "stretch",
        background: "#FFF",
      }}
    >
      {/* Content column: heading group, then 40px, then the card grid.
          The design's 187px side inset is really "730px wide, centred" at the
          1440px frame (1440 - 336 section padding - 374 = 730). Expressed as a
          cap instead of padding it holds at every width — a literal 187px
          would let the grid sprawl to 1850px on a 2560px screen. */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
          flex: "1 0 0",
          maxWidth: "730px",
        }}
      >
        {/* Heading group — 8px between the title and the sub-line. */}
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
            Engineering Features
          </Typography>
          <Typography
            sx={{
              color: "#707070",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "12px", md: "14px" },
              fontWeight: 500,
              lineHeight: { xs: "19.2px", md: "22.4px" },
            }}
          >
            {description}
          </Typography>
        </Box>

        {/* Card grid — one column on phones, two from tablet up. */}
        <Box
          sx={{
            display: "inline-grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gridAutoFlow: "row",
            rowGap: { xs: "12px", sm: "16px" },
            columnGap: "16px",
            alignSelf: "stretch",
          }}
        >
          {features.map((feature) => (
            <Box
              key={feature.title}
              sx={{
                display: "flex",
                // 292px is the authored card height. It holds from tablet up;
                // on a phone the copy reflows much taller in a single column,
                // so 292px becomes the floor rather than a hard cap.
                height: hasIcons ? { xs: "auto", sm: "292px" } : "auto",
                minHeight: hasIcons ? "292px" : 0,
                padding: "24px",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
                alignSelf: "start",
                gridRow: "span 1",
                gridColumn: "span 1",
                justifySelf: "stretch",
                borderRadius: "16px",
                background: "#FFF",
              }}
            >
              {hasIcons && (
                <Box
                  sx={{
                    width: "64px",
                    height: "64px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {feature.icon && (
                    <Image
                      src={feature.icon}
                      alt=""
                      width={64}
                      height={64}
                      aria-hidden
                    />
                  )}
                </Box>
              )}

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    color: "#333",
                    textAlign: "center",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "16px",
                    fontWeight: 600,
                    lineHeight: "25.6px",
                    m: 0,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  sx={{
                    color: "#707070",
                    textAlign: "center",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    lineHeight: "19.2px",
                  }}
                >
                  {feature.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
