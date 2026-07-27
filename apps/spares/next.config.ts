import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@kmh/ui", "@kmh/lib"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
      {
        protocol: "https",
        hostname: "*.myshopify.com",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
