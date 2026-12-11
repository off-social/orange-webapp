"use client";

import { WHATSAPP_HREF, trackContactClick } from "@/lib/contact";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Box } from "@mui/material";

const BUTTON_SX = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: { xs: "52px", md: "56px" },
  height: { xs: "52px", md: "56px" },
  borderRadius: "50%",
  color: "#fff",
  boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
  transition: "transform 0.15s ease",
  "&:hover": { transform: "scale(1.06)" },
  "&:focus-visible": { outline: "3px solid #111", outlineOffset: "2px" },
} as const;

/**
 * A WhatsApp button pinned to the bottom-right corner of every page, so a
 * fast way to reach sales is in reach wherever the reader has scrolled to.
 * A plain link, so it works before any script has run.
 */
export default function FloatingContact() {
  return (
    <Box
      sx={{
        position: "fixed",
        right: { xs: "16px", md: "24px" },
        bottom: { xs: "16px", md: "24px" },
        // Above the page and the header, below MUI dialogs (1300).
        zIndex: 1200,
      }}
    >
      <Box
        component="a"
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={() => trackContactClick("whatsapp", "floating")}
        sx={{ ...BUTTON_SX, bgcolor: "#25D366" }}
      >
        <WhatsAppIcon sx={{ fontSize: { xs: "28px", md: "30px" } }} />
      </Box>
    </Box>
  );
}
