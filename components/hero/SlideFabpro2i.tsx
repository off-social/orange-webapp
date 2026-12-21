import { Box } from "@mui/material";
import Link from "next/link";

/**
 * Hero slide — "FabPro 2i: Skip the Wash".
 *
 * The heading and feature strip are part of the artwork, one poster per width
 * range, so the slide shows no text of its own. The alt text carries that copy
 * for screen readers and search. The whole slide links to the FabPro 2i page.
 *
 * `isClone` is for the carousel's loop copies: they stay out of the tab order
 * so a keyboard user meets the link once.
 */

const ALT =
  "FabPro 2i — Skip the Wash. Direct disperse printing on polyester fabric, " +
  "made in India, up to 24 heads, production capacity of up to 4,000 metres/day.";

// Widest first: a <picture> uses the first <source> whose media matches.
// Each cut matches the hero frame's aspect ratio for its range (see
// HERO_ASPECT_RATIO); phones get the 500×768 portrait cut as the fallback.
const SOURCES = [
  { media: "(min-width: 1441px)", src: "/FABPRO2I-2560.webp" },
  { media: "(min-width: 1281px)", src: "/FABPRO2I-1440.webp" },
  { media: "(min-width: 1025px)", src: "/FABPRO2I-1336.webp" },
  { media: "(min-width: 601px)", src: "/FABPRO2I-768.webp" },
];
const FALLBACK = "/FABPRO2I-500.webp";

export default function SlideFabpro2i({
  isClone = false,
}: {
  isClone?: boolean;
}) {
  return (
    <Box
      component={Link}
      href="/product-details/fabpro-2i/"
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
          loading="lazy"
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
