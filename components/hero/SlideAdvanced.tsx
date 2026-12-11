import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { ResponsiveSlideImage } from "./HeroSlideImage";

/**
 * Hero slide — "Advanced Textile Fabric Printer" (Position Pro).
 *
 * A per-width poster set like the other slides: a phone portrait, a tablet
 * landscape and a wide cut, plus a 1440 cut for 1281–1440. The 1440 cut sits
 * the machine further left than the wide one, so it is kept out of 1025–1280,
 * where the frame is shorter and the machine would run under the text.
 *
 * `actions` is an optional slot under the description, for the calls to action
 * the home page puts there. `headingComponent` exists because the carousel
 * clones slides to loop: the real slide can be the page's `h1`, a clone of it
 * cannot.
 */

const HEADING = "Advanced";
const HEADING_GRADIENT = "Textile Fabric Printer";
const DESCRIPTION =
  "Equipped with 16 Kyocera industrial printheads, it delivers print speeds of Upto 2,000 LM/Day";

const POSTERS = [
  { src: "/POSITION-PRO-393.webp", showFrom: "0px", hideFrom: "441px" },
  { src: "/POSITION-PRO-500.webp", showFrom: "441px", hideFrom: "601px" },
  { src: "/POSITION-PRO-768.webp", showFrom: "601px", hideFrom: "1025px" },
  { src: "/POSITION-PRO-wide.webp", showFrom: "1025px", hideFrom: "1281px" },
  { src: "/POSITION-PRO-1440.webp", showFrom: "1281px", hideFrom: "1441px" },
  { src: "/POSITION-PRO-wide.webp", showFrom: "1441px", hideFrom: "" },
];

const TEXT_GRADIENT =
  "linear-gradient(90deg, #1D5C7B 0%, #D13D5A 25.96%, #DEA70D 55.29%, #CA4966 78.85%, #2F7993 100%)";

export default function SlideAdvanced({
  actions,
  headingComponent = "p",
}: {
  actions?: ReactNode;
  headingComponent?: "h1" | "p";
}) {
  return (
    <>
      {POSTERS.map((img) => (
        <ResponsiveSlideImage
          key={img.showFrom}
          src={img.src}
          alt="Advanced Textile Fabric Printer — Position Pro"
          showFrom={img.showFrom}
          hideFrom={img.hideFrom}
        />
      ))}

      {/* Below lg the text sits at the bottom of the frame, where the artwork is
          busiest, so it needs the fade to stay legible. The desktop crop places
          it over open space and needs none. */}
      <Box
        sx={{
          display: { xs: "block", lg: "none" },
          position: "absolute",
          inset: 0,
          background: {
            xs: "linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.70) 65%, rgba(0,0,0,0.95) 100%)",
            sm: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.95) 100%)",
          },
        }}
      />

      <Box
        sx={{
          position: "absolute",
          // On desktop the text sits 305px down, as designed, but the frame's
          // height follows its width (and browser zoom), so on a shorter frame
          // that pushed the buttons off the bottom edge. The block now spans the
          // frame down to a 40px bottom margin, and a spacer before the text
          // holds the 305px while there is room and shrinks when there is not:
          // the text stays put on a tall frame and rises only as far as needed.
          top: { lg: 0 },
          bottom: { xs: "36px", sm: "48px", lg: "40px" },
          "&::before": {
            content: '""',
            display: { xs: "none", lg: "block" },
            // 305px less the flex gap that follows it.
            flex: "0 1 293px",
          },
          left: { xs: "24px", sm: "48px", lg: "121px" },
          right: { xs: "24px", sm: "auto" },
          display: "flex",
          flexDirection: "column",
          gap: { xs: "10px", lg: "12px" },
        }}
      >
        <Typography
          component={headingComponent}
          sx={{
            display: "flex",
            flexDirection: "column",
            width: { lg: "639px" },
            m: 0,
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "36px", sm: "44px", lg: "54px" },
            fontWeight: 500,
            lineHeight: { xs: "44px", sm: "52px", lg: "61px" },
            letterSpacing: { xs: "-0.5px", sm: "-1px" },
          }}
        >
          <Box component="span" sx={{ color: "#FFF" }}>
            {HEADING}
          </Box>
          {/* Gradient fill needs a transparent glyph, which only paints on the
              element the background sits on — hence its own span. */}
          <Box
            component="span"
            sx={{
              background: TEXT_GRADIENT,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {HEADING_GRADIENT}
          </Box>
        </Typography>

        <Typography
          sx={{
            maxWidth: { sm: "480px", lg: "488px" },
            color: "#B8B8B8",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "14px", sm: "15px", lg: "16px" },
            fontWeight: 500,
            lineHeight: { xs: "22.4px", sm: "24px", lg: "25.6px" },
          }}
        >
          {DESCRIPTION}
        </Typography>

        {actions}
      </Box>
    </>
  );
}
