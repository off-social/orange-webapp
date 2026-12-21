import { Box } from "@mui/material";
import Link from "next/link";

/**
 * Hero slide — "Rocket: The Future of Digital Textile Printing".
 *
 * The logo, headline and feature row (inline coating, up to 100 mtr/min,
 * 50+ machines) are part of the artwork, one poster per width range, so the
 * slide shows no text of its own. The whole slide links to the Rocket page.
 *
 * The home page's `h1` still lives here, visually hidden, carrying the
 * poster's headline. `headingComponent` exists because the carousel clones
 * slides to loop: the real slide can be the page's `h1`, a clone of it cannot.
 * A clone also stays out of the tab order and the accessibility tree.
 */

const HEADING =
  "Rocket: One of the World's Fastest Hybrid Single Pass Digital Textile Printing Machine";

const ALT =
  "Rocket — the future of digital textile printing. One of the world's fastest " +
  "hybrid single pass printing machines, with inline coating to save labour " +
  "cost, printing speed up to 100 mtr/min and 50+ machines running worldwide.";

// Widest first: a <picture> uses the first <source> whose media matches.
// Each cut matches the hero frame's aspect ratio for its range (see
// HERO_ASPECT_RATIO); phones get the 500×768 portrait cut as the fallback.
const SOURCES = [
  { media: "(min-width: 1441px)", src: "/ROCKET-2560.webp" },
  { media: "(min-width: 1281px)", src: "/ROCKET-1440.webp" },
  { media: "(min-width: 1025px)", src: "/ROCKET-1336.webp" },
  { media: "(min-width: 601px)", src: "/ROCKET-768.webp" },
];
const FALLBACK = "/ROCKET-500.webp";

const VISUALLY_HIDDEN = {
  position: "absolute",
  width: "1px",
  height: "1px",
  p: 0,
  m: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

export default function SlideRocket({
  headingComponent = "p",
}: {
  headingComponent?: "h1" | "p";
}) {
  const isClone = headingComponent !== "h1";
  return (
    <Box
      component={Link}
      href="/product-details/rocket-single-pass-digital-textile-printer/"
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone || undefined}
      sx={{ position: "absolute", inset: 0, display: "block" }}
    >
      <Box component={headingComponent} sx={VISUALLY_HIDDEN}>
        {HEADING}
      </Box>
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
