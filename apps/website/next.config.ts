import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@kmh/ui", "@kmh/lib"],
  // Image optimisation — allow WordPress and Shopify image domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kearneymaterialhandling.com",
        pathname: "/wp-content/uploads/**",
      },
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

  // 301 redirects — old WordPress URLs to new structure
  // Phase 10 will expand this significantly
  async redirects() {
    return [
      // Old WordPress pages → new pillar pages
      {
        source: "/cement-storage-silos",
        destination: "/cement-silos",
        permanent: true,
      },
      {
        source: "/concrete-batching-plants",
        destination: "/batching-plants",
        permanent: true,
      },
      {
        source: "/storage-silo-systems",
        destination: "/cement-silos",
        permanent: true,
      },
      {
        source: "/storage-silo-systems/cement-silos",
        destination: "/cement-silos",
        permanent: true,
      },
      {
        source: "/storage-silo-systems/aggregates-silos",
        destination: "/aggregate-silos",
        permanent: true,
      },
      {
        source: "/storage-silo-systems/batching-plant-silos",
        destination: "/cement-silos/batching-plant-silos",
        permanent: true,
      },
      {
        source: "/batching-plant-systems",
        destination: "/batching-plants",
        permanent: true,
      },
      {
        source: "/batching-plant-systems/fixed-concrete-batching-plants",
        destination: "/batching-plants/fixed",
        permanent: true,
      },
      {
        source: "/batching-plant-systems/precast-concrete-batching-plants",
        destination: "/batching-plants/precast",
        permanent: true,
      },
      {
        source: "/batching-plant-systems/adhesives-batching-plants",
        destination: "/batching-plants/adhesives-grout",
        permanent: true,
      },
      {
        source: "/services/silo-protection-systems",
        destination: "/silo-protection",
        permanent: true,
      },
      // Blog date-based URLs → /resources/
      {
        source: "/2026/04/bulk-material-handling-silos-guide",
        destination: "/resources/bulk-storage-silo-guide",
        permanent: true,
      },
      {
        source: "/2026/05/cement-silo-dust-control-regulations",
        destination: "/resources/cement-silo-dust-control-regulations",
        permanent: true,
      },
      // Catch trailing slashes on old URLs
      {
        source: "/cement-storage-silos/",
        destination: "/cement-silos",
        permanent: true,
      },
      {
        source: "/concrete-batching-plants/",
        destination: "/batching-plants",
        permanent: true,
      },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
