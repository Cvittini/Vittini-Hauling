import { defineConfig } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "./site.config.js";

const rootDir = dirname(fileURLToPath(import.meta.url));

function nearbyTownsSentence(towns) {
  if (towns.length === 0) return "";
  if (towns.length === 1) return towns[0];
  if (towns.length === 2) return `${towns[0]} and ${towns[1]}`;
  return `${towns.slice(0, -1).join(", ")}, and ${towns[towns.length - 1]}`;
}

function jsonLd() {
  const { businessName, siteUrl, phone, email, location, nearbyTowns, seo } =
    siteConfig;

  const areaServed = [
    {
      "@type": "City",
      name: `${location.city}, ${location.state}`,
    },
    ...nearbyTowns.map((name) => ({
      "@type": "City",
      name: `${name}, ${location.state}`,
    })),
  ];

  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: businessName,
    description: seo.description,
    url: siteUrl,
    telephone: phone.tel,
    email,
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.zip,
      addressCountry: "US",
      ...(location.streetAddress
        ? { streetAddress: location.streetAddress }
        : {}),
    },
    areaServed,
    knowsAbout: [
      "Junk removal",
      "Furniture removal",
      "Appliance removal",
      "Garage cleanouts",
      "Basement cleanouts",
      "Estate cleanouts",
      "Yard debris removal",
      "Construction debris removal",
    ],
  };

  return JSON.stringify(data);
}

function tokens() {
  const towns = siteConfig.nearbyTowns;
  return {
    "{{businessName}}": siteConfig.businessName,
    "{{tagline}}": siteConfig.tagline,
    "{{siteUrl}}": siteConfig.siteUrl.replace(/\/$/, ""),
    "{{phoneDisplay}}": siteConfig.phone.display,
    "{{phoneTel}}": siteConfig.phone.tel,
    "{{email}}": siteConfig.email,
    "{{hours}}": siteConfig.hours,
    "{{city}}": siteConfig.location.city,
    "{{state}}": siteConfig.location.state,
    "{{stateName}}": siteConfig.location.stateName,
    "{{zip}}": siteConfig.location.zip,
    "{{seoTitle}}": siteConfig.seo.title,
    "{{seoDescription}}": siteConfig.seo.description,
    "{{nearbyTowns}}": nearbyTownsSentence(towns),
    "{{year}}": String(new Date().getFullYear()),
    "{{jsonLd}}": jsonLd(),
  };
}

function applyTokens(html) {
  let output = html;
  for (const [token, value] of Object.entries(tokens())) {
    output = output.replaceAll(token, value);
  }
  return output;
}

function siteConfigPlugin() {
  return {
    name: "vittini-site-config",
    transformIndexHtml(html) {
      return applyTokens(html);
    },
    closeBundle() {
      const dist = resolve(process.cwd(), "dist");
      mkdirSync(dist, { recursive: true });
      const base = siteConfig.siteUrl.replace(/\/$/, "");
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      const robots = `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
      writeFileSync(resolve(dist, "sitemap.xml"), sitemap);
      writeFileSync(resolve(dist, "robots.txt"), robots);
    },
  };
}

export default defineConfig({
  plugins: [siteConfigPlugin()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, "index.html"),
        notFound: resolve(rootDir, "404.html"),
      },
    },
  },
});
