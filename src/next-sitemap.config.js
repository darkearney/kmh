/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,

  // Custom priorities for different page types
  transform: async (config, path) => {
    // Homepage — highest priority
    if (path === "/") {
      return { loc: path, changefreq: "weekly", priority: 1.0 };
    }

    // Pillar pages — high priority
    if (
      ["/cement-silos", "/aggregate-silos", "/batching-plants", "/silo-protection"].includes(path)
    ) {
      return { loc: path, changefreq: "weekly", priority: 0.9 };
    }

    // Spare parts landing
    if (path === "/spares") {
      return { loc: path, changefreq: "weekly", priority: 0.8 };
    }

    // Resources landing
    if (path === "/resources") {
      return { loc: path, changefreq: "weekly", priority: 0.8 };
    }

    // Tools
    if (path.startsWith("/tools/")) {
      return { loc: path, changefreq: "monthly", priority: 0.7 };
    }

    // Child pages and resource articles
    if (
      path.startsWith("/cement-silos/") ||
      path.startsWith("/aggregate-silos/") ||
      path.startsWith("/batching-plants/") ||
      path.startsWith("/silo-protection/") ||
      path.startsWith("/resources/")
    ) {
      return { loc: path, changefreq: "monthly", priority: 0.7 };
    }

    // Spare parts collection pages
    if (path.startsWith("/spares/")) {
      return { loc: path, changefreq: "weekly", priority: 0.6 };
    }

    // Contact page
    if (path === "/contact") {
      return { loc: path, changefreq: "monthly", priority: 0.5 };
    }

    // Default
    return { loc: path, changefreq: "monthly", priority: 0.5 };
  },

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    additionalSitemaps: [],
  },
};