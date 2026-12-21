import { Box } from "@mui/material";
import Link from "next/link";
import { ResponsiveSlideImage } from "./HeroSlideImage";

/**
 * Hero slide — "Position Pro: Precision, Powered by AI".
 *
 * The heading, specification bullets and speed badge are part of the artwork,
 * one poster per width range, so the slide renders no text of its own. The
 * alt text carries that copy for screen readers and search. The whole slide
 * links to the Position Pro page.
 *
 * `isClone` is for the carousel's loop copies: they stay out of the tab order
 * so a keyboard user meets the link once.
 */

const ALT =
  "Position Pro: Precision, Powered by AI for Your Embroidery & Jacquard Printing. " +
  "KYOCERA EX600 RC printheads, configurable with 16–32 printheads, automatic " +
  "red file generation. Printing speed up to 200 LM/hr.";

// Every phone gets the 500×768 cut: it matches the hero's ≤600 frame exactly.
// The taller 393×700 cut would be cropped top and bottom by that frame, which
// clips the baked-in bullet lines.
const POSTERS = [
  { src: "/POSITIONPRO-AI-500.webp", showFrom: "0px", hideFrom: "601px" },
  { src: "/POSITIONPRO-AI-768.webp", showFrom: "601px", hideFrom: "1025px" },
  { src: "/POSITIONPRO-AI-1336.webp", showFrom: "1025px", hideFrom: "1281px" },
  { src: "/POSITIONPRO-AI-1440.webp", showFrom: "1281px", hideFrom: "1441px" },
  { src: "/POSITIONPRO-AI-2560.webp", showFrom: "1441px", hideFrom: "" },
];

export default function SlidePositionPro({
  isClone = false,
}: {
  isClone?: boolean;
}) {
  return (
    <Box
      component={Link}
      href="/product-details/position-printing-machine/"
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone || undefined}
      sx={{ position: "absolute", inset: 0, display: "block" }}
    >
      {POSTERS.map((img) => (
        <ResponsiveSlideImage
          key={img.showFrom}
          src={img.src}
          alt={ALT}
          showFrom={img.showFrom}
          hideFrom={img.hideFrom}
        />
      ))}
    </Box>
  );
}
