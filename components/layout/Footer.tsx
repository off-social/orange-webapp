"use client";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import type { ProductLinkGroup } from "@/data/products";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const QUICK_LINKS = [
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
];

// Site sections every page links to, so no section depends on the hover-only
// header menu to be found by crawlers.
const EXPLORE_LINKS = [
  { label: "All Products", href: "/products/" },
  { label: "Green Edge Series", href: "/green-edge-series/" },
  { label: "CSR", href: "/csr/" },
  { label: "Support and Services", href: "/services/" },
  { label: "News & Events", href: "/news-events/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Career", href: "/career/" },
];

const HEADING_SX = {
  color: "#FFF",
  fontFamily: "Inter, sans-serif",
  fontSize: "14px",
  fontWeight: 600,
  letterSpacing: "2.94px",
  textTransform: "uppercase",
  lineHeight: "normal",
  textAlign: { xs: "center", md: "left" },
} as const;

const SMALL_LINK_SX = {
  color: "#CFCFCF",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "18px",
  textDecoration: "none",
  "&:hover": { color: "#fff", textDecoration: "underline" },
} as const;

const GROUP_TITLE_SX = {
  color: "#F6891F",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
  fontWeight: 600,
  lineHeight: "18px",
  mb: "12px",
} as const;

const LINK_LIST_SX = { listStyle: "none", p: 0, m: 0 } as const;

/** One product group: its title and its links. */
function ProductGroup({
  group,
  columns,
}: {
  group: ProductLinkGroup;
  columns: { xs: number; sm: number; md: number };
}) {
  return (
    <Box>
      <Typography sx={GROUP_TITLE_SX}>{group.title}</Typography>
      <Box
        component="ul"
        sx={{
          ...LINK_LIST_SX,
          display: "grid",
          gridTemplateColumns: {
            xs: `repeat(${columns.xs}, 1fr)`,
            sm: `repeat(${columns.sm}, 1fr)`,
            md: `repeat(${columns.md}, 1fr)`,
          },
          gap: "10px 24px",
        }}
      >
        {group.links.map(({ name, href }) => (
          <li key={href}>
            <Box component={Link} href={href} sx={SMALL_LINK_SX}>
              {name}
            </Box>
          </li>
        ))}
      </Box>
    </Box>
  );
}

type FooterProps = {
  /** Every product details page by group; passed from the server layout. */
  productGroups: ProductLinkGroup[];
};

const Footer = ({ productGroups }: FooterProps) => {
  // The long textile list gets its own multi-column block; the short groups
  // stack beside it.
  const [mainGroup, ...otherGroups] = productGroups;
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "#272727", display: "flex", flexDirection: "column" }}
    >
      {/* ── Main content ── */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: { md: "space-between" },
          alignItems: { xs: "center", md: "flex-start" },
          px: { xs: "16px", md: "168px" },
          py: { xs: "60px", md: "60px" },
          gap: { xs: "24px", md: 8 },
          width: "100%",
        }}
      >
        {/* ── Left column ── */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
            gap: 3,
            width: { xs: "100%", md: "auto" },
          }}
        >
          {/* Logo — centred on mobile, left-aligned on desktop */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              alignSelf: { xs: "center", md: "flex-start" },
            }}
          >
            <Image
              src="/OrangeLogo.svg"
              alt="Orange"
              width={110}
              height={25}
              style={{ display: "block" }}
            />
          </Box>

          {/* Quick Links heading */}
          <Typography
            sx={{
              color: "#FFF",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "2.94px",
              textTransform: "uppercase",
              lineHeight: "normal",
              textAlign: { xs: "center", md: "left" },
            }}
          >
            QUICK LINKS
          </Typography>

          {/* Links */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              gap: 3,
            }}
          >
            {QUICK_LINKS.map(({ label, href }) => (
              <Box
                key={label}
                component={Link}
                href={href}
                sx={{
                  color: "#EFEFEF",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  fontWeight: 500,
                  lineHeight: "20.8px",
                  textDecoration: "none",
                  textAlign: "center",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {label}
              </Box>
            ))}
          </Box>

          {/* Social icons */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box
              component="a"
              href="https://www.instagram.com/orangeotec/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <InstagramIcon
                sx={{ color: "#fff", fontSize: 28, cursor: "pointer" }}
              />
            </Box>
            <Box
              component="a"
              href="https://www.facebook.com/orangeotec"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <FacebookIcon
                sx={{ color: "#fff", fontSize: 28, cursor: "pointer" }}
              />
            </Box>
            <Box
              component="a"
              href="https://www.linkedin.com/company/orange-o-tec"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <LinkedInIcon
                sx={{ color: "#fff", fontSize: 28, cursor: "pointer" }}
              />
            </Box>
            <Box
              component="a"
              href="https://youtube.com/@orangegroup6798?si=Xvo-GhKLyOuMXAFk"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            >
              <Image
                src="/youtubeIcon.svg"
                alt="YouTube"
                width={28}
                height={28}
              />
            </Box>
          </Box>
        </Box>

        {/* Divider — mobile only */}
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            width: "100%",
            height: "1px",
            bgcolor: "rgba(255,255,255,0.1)",
            my: 1,
          }}
        />

        {/* ── Right column — Contact Details ── */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
            gap: 3,
            width: { xs: "100%", md: "auto" },
          }}
        >
          <Typography
            sx={{
              color: "#FFF",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "2.94px",
              textTransform: "uppercase",
              lineHeight: "normal",
              textAlign: { xs: "center", md: "left" },
            }}
          >
            CONTACT DETAILS
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Email */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "center", md: "flex-start" },
                gap: "4px",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Image
                  src="/emailIcon.svg"
                  alt="Email"
                  width={16}
                  height={16}
                />
                <Typography
                  sx={{
                    color: "#999",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                  }}
                >
                  Email Id
                </Typography>
              </Box>
              <Typography
                component="a"
                href="mailto:info@orangeotec.com"
                sx={{
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                  color: "#fff",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "22.4px",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                info@orangeotec.com
              </Typography>
            </Box>

            {/* Phone */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "center", md: "flex-start" },
                gap: "4px",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Image
                  src="/PhoneIcon.svg"
                  alt="Phone"
                  width={16}
                  height={16}
                />
                <Typography
                  sx={{
                    color: "#999",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                  }}
                >
                  Phone No.
                </Typography>
              </Box>
              <Typography
                component="a"
                href="tel:+917486032990"
                sx={{
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                  color: "#fff",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "22.4px",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                +91 74860 32990
              </Typography>
            </Box>

            {/* Address */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "center", md: "flex-start" },
                gap: "4px",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Image
                  src="/locationIcon.webp"
                  alt="Location"
                  width={16}
                  height={16}
                />
                <Typography
                  sx={{
                    color: "#999",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                  }}
                >
                  Address
                </Typography>
              </Box>
              <Typography
                sx={{
                  color: "#fff",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "22.4px",
                  textAlign: { xs: "center", md: "left" },
                  maxWidth: "380px",
                }}
              >
                Titanium The Business Hub, 9th Floor, Office No. 904 - 908, Bhimrad
                Road, Opp. Aakash Empire, Surat – 395007, Gujarat, India.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── Site links: every product page and section, crawlable from
          every page ── */}
      <Box
        component="nav"
        aria-label="Footer"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: "32px", md: 8 },
          px: { xs: "16px", md: "168px" },
          pb: "48px",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ ...HEADING_SX, mb: 2 }}>PRODUCTS</Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: "24px", md: 6 },
            }}
          >
            <Box sx={{ flex: 1 }}>
              <ProductGroup
                group={mainGroup}
                columns={{ xs: 2, sm: 3, md: 3 }}
              />
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                minWidth: { md: "190px" },
              }}
            >
              {otherGroups.map((group) => (
                <ProductGroup
                  key={group.title}
                  group={group}
                  columns={{ xs: 1, sm: 1, md: 1 }}
                />
              ))}
            </Box>
          </Box>
        </Box>
        <Box sx={{ minWidth: { md: "200px" } }}>
          <Typography sx={{ ...HEADING_SX, mb: 2 }}>EXPLORE</Typography>
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              p: 0,
              m: 0,
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "1fr" },
              gap: "10px 24px",
            }}
          >
            {EXPLORE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Box component={Link} href={href} sx={SMALL_LINK_SX}>
                  {label}
                </Box>
              </li>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── Copyright bar ── */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          px: { xs: 2, sm: 5, md: "168px" },
          py: 2,
        }}
      >
        <Typography
          sx={{
            color: "#707070",
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            fontWeight: 400,
            textAlign: { xs: "center", md: "left" },
          }}
        >
          ©2026 Orange O Tec. All Rights Reserved. Developed By Off Social
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
