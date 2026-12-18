// ============================================================
//  PharmaCode — app/robots.ts
//  Native Next.js App Router robots.txt generator
//  Route: GET /robots.txt
// ============================================================

import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const AI_CRAWLERS = [
  "Google-Extended",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "FacebookBot",
];

const DISALLOW_PATHS = ["/api/", "/pc-portal-88/", "/pc-master-88/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      ...AI_CRAWLERS.map((agent) => ({
        userAgent: agent,
        allow: "/",
        disallow: DISALLOW_PATHS,
      })),
    ],
    sitemap: [`${SITE.url}/sitemap.xml`, `${SITE.url}/image-sitemap.xml`],
    host: SITE.url,
  };
}
