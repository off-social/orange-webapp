"use client";

import { useProduct } from "@/data/ProductContext";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

/**
 * "Applications" photo grid for the Ideal for tab, used in place of the fabric
 * cards when a product sets `idealFor.applicationsGrid`.
 *
 * Desktop: two columns. The left one holds two tall photos (items 1 and 4);
 * the right one holds two shorter photos (items 2 and 3) and the dark text
 * card underneath. Each photo carries a numbered orange tag in its bottom-left
 * corner. Below md everything stacks in reading order: 01, 02, 03, 04, card.
 */

const ORANGE = "#F6891F";

function Photo({
  src,
  label,
  index,
  area,
}: {
  src: string;
  label: string;
  index: number;
  area: string;
}) {
  return (
    <Box
      sx={{
        gridArea: { md: area },
        position: "relative",
        overflow: "hidden",
        borderRadius: "8px",
        aspectRatio: { xs: "4 / 3", md: "auto" },
        minHeight: { md: 0 },
      }}
    >
      <Image
        src={src}
        alt={label}
        fill
        sizes="(min-width: 900px) 365px, 100vw"
        // Portrait photos of people keep their faces when cropped
        style={{ objectFit: "cover", objectPosition: "center top" }}
      />
      <Box
        sx={{
          position: "absolute",
          left: 0,
          bottom: 0,
          bgcolor: ORANGE,
          color: "#FFF",
          px: "10px",
          py: "6px",
          fontFamily: "Inter, sans-serif",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.5px",
          textTransform: "uppercase",
        }}
      >
        {String(index + 1).padStart(2, "0")} {label}
      </Box>
    </Box>
  );
}

export default function ApplicationsGrid() {
  const { idealFor } = useProduct();
  const grid = idealFor.applicationsGrid;
  if (!grid) return null;

  // Grid areas per photo, in item order: 01 left-top, 02 right-top,
  // 03 right-middle, 04 left-bottom.
  const AREAS = ["a", "b", "c", "d"];

  return (
    <Box
      sx={{
        display: "flex",
        padding: { xs: "64px 16px", md: "80px 40px", lg: "80px 168px 40px" },
        flexDirection: "column",
        alignItems: "center",
        alignSelf: "stretch",
        background: "#FFF",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: "32px", md: "40px" },
          width: "100%",
          maxWidth: "730px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Typography
            component="h2"
            sx={{
              color: "#333",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "24px", md: "40px" },
              fontWeight: 600,
              lineHeight: { xs: "31.2px", md: "52px" },
              letterSpacing: { xs: "0", md: "-1px" },
            }}
          >
            {grid.title ?? "Applications"}
          </Typography>
          <Box sx={{ width: "56px", height: "4px", bgcolor: ORANGE }} />
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: "16px",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gridTemplateRows: { md: "repeat(6, 126px)" },
            gridTemplateAreas: {
              md: `"a b" "a b" "a c" "d c" "d e" "d e"`,
            },
          }}
        >
          {grid.items.slice(0, 4).map((item, i) => (
            <Photo
              key={item.label}
              src={item.image}
              label={item.label}
              index={i}
              area={AREAS[i]}
            />
          ))}

          <Box
            sx={{
              gridArea: { md: "e" },
              bgcolor: "#0B0B14",
              borderRadius: "8px",
              p: { xs: "28px 24px", md: "32px" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            <Typography
              sx={{
                color: "#FFF",
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "18px", md: "20px" },
                fontWeight: 600,
                lineHeight: 1.3,
              }}
            >
              {grid.card.title}
            </Typography>
            <Box sx={{ width: "40px", height: "3px", bgcolor: ORANGE }} />
            <Typography
              sx={{
                color: "#B8B8B8",
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 400,
                lineHeight: "20.8px",
              }}
            >
              {grid.card.desc}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
