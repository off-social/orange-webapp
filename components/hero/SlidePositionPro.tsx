import { Box } from "@mui/material";
import Link from "next/link";

/**
 * Hero slide — "Position Pro: Precision, Powered by AI".
 *
 * The heading, specification bullets and speed badge are part of the artwork,
 * one poster per width range, so the slide renders no text of its own. The
 * alt text carries that copy for screen readers and search. The whole slide
 * links to the Position Pro page.
 *
 * This is the first slide, so its poster is the page's Largest Contentful
 * Paint. It is one `<picture>` rather than a stack of per-width images: the
 * browser fetches only the poster whose media query matches, which lets it be
 * loaded eagerly at high priority without also downloading the other cuts.
 *
 * `isClone` is for the carousel's loop copies: they stay out of the tab order
 * so a keyboard user meets the link once, and their poster loads lazily.
 */

const ALT =
  "Position Pro: Precision, Powered by AI for Your Embroidery & Jacquard Printing. " +
  "KYOCERA EX600 RC printheads, configurable with 16–32 printheads, automatic " +
  "red file generation. Printing speed up to 200 LM/hr.";

// Widest first: a <picture> uses the first <source> whose media matches.
// Every phone gets the 500×768 cut (the fallback): it matches the hero's ≤600
// frame exactly, where a taller cut would be cropped through its bullet lines.
const SOURCES = [
  { media: "(min-width: 1441px)", src: "/POSITIONPRO-AI-2560.webp" },
  { media: "(min-width: 1281px)", src: "/POSITIONPRO-AI-1440.webp" },
  { media: "(min-width: 1025px)", src: "/POSITIONPRO-AI-1336.webp" },
  { media: "(min-width: 601px)", src: "/POSITIONPRO-AI-768.webp" },
];
const FALLBACK = "/POSITIONPRO-AI-500.webp";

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
      <picture>
        {SOURCES.map((s) => (
          <source key={s.media} media={s.media} srcSet={s.src} />
        ))}
        <img
          src={FALLBACK}
          alt={ALT}
          loading={isClone ? "lazy" : "eager"}
          fetchPriority={isClone ? "auto" : "high"}
          decoding="async"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
      </picture>
    </Box>
  );
}
