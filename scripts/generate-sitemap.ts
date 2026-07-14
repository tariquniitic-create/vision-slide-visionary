// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://vision-slide-visionary.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },

  // Main Services
  { path: "/services/digital-marketing", changefreq: "monthly", priority: "0.9" },
  { path: "/services/website-development", changefreq: "monthly", priority: "0.9" },
  { path: "/services/software-development", changefreq: "monthly", priority: "0.9" },
  { path: "/services/app-development", changefreq: "monthly", priority: "0.9" },
  { path: "/services/branding", changefreq: "monthly", priority: "0.9" },
  { path: "/services/printing", changefreq: "monthly", priority: "0.9" },
  { path: "/services/exhibition-stall", changefreq: "monthly", priority: "0.9" },
  { path: "/services/industry", changefreq: "monthly", priority: "0.9" },

  // Digital Marketing Sub-services
  { path: "/services/digital-marketing/seo-service", changefreq: "monthly", priority: "0.7" },
  { path: "/services/digital-marketing/local-seo-service", changefreq: "monthly", priority: "0.7" },
  { path: "/services/digital-marketing/google-ads", changefreq: "monthly", priority: "0.7" },
  { path: "/services/digital-marketing/social-media-management", changefreq: "monthly", priority: "0.7" },
  { path: "/services/digital-marketing/meta-ads", changefreq: "monthly", priority: "0.7" },

  // Website Development Sub-services
  { path: "/services/website-development/static-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/dynamic-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/responsive-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/custom-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/ecommerce-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/wordpress-website-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/website-development/shopify-development", changefreq: "monthly", priority: "0.7" },

  // Software Development Sub-services
  { path: "/services/software-development/erp-software-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/software-development/software-product-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/software-development/custom-software-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/software-development/saas-development", changefreq: "monthly", priority: "0.7" },

  // App Development Sub-services
  { path: "/services/app-development/android-app-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/app-development/iphone-application-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/app-development/react-native-app-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/app-development/flutter-app-development", changefreq: "monthly", priority: "0.7" },
  { path: "/services/app-development/cross-platform-app", changefreq: "monthly", priority: "0.7" },

  // Branding Sub-services
  { path: "/services/branding/logo-design", changefreq: "monthly", priority: "0.7" },
  { path: "/services/branding/branding-kit", changefreq: "monthly", priority: "0.7" },
  { path: "/services/branding/brochure-design", changefreq: "monthly", priority: "0.7" },
  { path: "/services/branding/corporate-office-designing", changefreq: "monthly", priority: "0.7" },
  { path: "/services/branding/packaging-designing", changefreq: "monthly", priority: "0.7" },

  // Printing Sub-services
  { path: "/services/printing/visiting-card", changefreq: "monthly", priority: "0.7" },
  { path: "/services/printing/nfc-visiting-card", changefreq: "monthly", priority: "0.7" },
  { path: "/services/printing/brochure", changefreq: "monthly", priority: "0.7" },
  { path: "/services/printing/corporate-office-brand-printing", changefreq: "monthly", priority: "0.7" },
  { path: "/services/printing/standy", changefreq: "monthly", priority: "0.7" },
  { path: "/services/printing/banner", changefreq: "monthly", priority: "0.7" },

  // Exhibition Stall Sub-services
  { path: "/services/exhibition-stall/3d-exhibition-stall-designing", changefreq: "monthly", priority: "0.7" },
  { path: "/services/exhibition-stall/3d-exhibition-stall-fabrication", changefreq: "monthly", priority: "0.7" },
  { path: "/services/exhibition-stall/exhibition-panel-designing", changefreq: "monthly", priority: "0.7" },
  { path: "/services/exhibition-stall/exhibition-panel-printing", changefreq: "monthly", priority: "0.7" },

  // Industry Solutions Sub-services
  { path: "/services/industry/plastic-industry", changefreq: "monthly", priority: "0.7" },
  { path: "/services/industry/rotomoulding-industry", changefreq: "monthly", priority: "0.7" },
  { path: "/services/industry/chemical-industry", changefreq: "monthly", priority: "0.7" },
  { path: "/services/industry/health-care-industry", changefreq: "monthly", priority: "0.7" },
  { path: "/services/industry/real-estate-industry", changefreq: "monthly", priority: "0.7" },
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
