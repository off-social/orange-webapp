"use client";

import { Box, Typography } from "@mui/material";
import CountUp from "./CountUp";

const stats = [
  { value: 750, suffix: "+", label: "Machine Installed" },
  { value: 15000, suffix: "+", label: "Printheads Deployed" },
  { value: 15, suffix: "+", label: "Years of Experience" },
];

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: 1,
        gap: "4px",
      }}
    >
      <Typography
        sx={{
          color: "#F6891F",
          textAlign: "center",
          fontFamily: "Inter, sans-serif",
          fontSize: { xs: "48px", md: "72px" },
          fontWeight: 500,
          lineHeight: "normal",
          letterSpacing: "-1px",
        }}
      >
        <CountUp value={value} />
        {suffix}
      </Typography>

      <Typography
        sx={{
          color: "#707070",
          textAlign: "center",
          fontFamily: "Inter, sans-serif",
          fontSize: "16px",
          fontWeight: 500,
          lineHeight: "25.6px",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function StatsSection() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        width: "100%",
        maxWidth: "916px",
        mx: "auto",
        gap: { xs: "24px", md: "32px" },
        py: { xs: 2, md: 4 },
        px: { xs: 2, md: 4 },
      }}
    >
      {stats.map((stat, index) => (
        <StatItem
          key={index}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
        />
      ))}
    </Box>
  );
}
