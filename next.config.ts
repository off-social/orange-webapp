import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server only: lets the site be opened from its LAN address
  allowedDevOrigins: ["192.168.0.181"],
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
