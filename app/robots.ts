import type { MetadataRoute } from "next";
import { IDS_SITEMAP, urlSitemap } from "@/lib/sitemap-urls";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";

const BOTS_SCRAPER_BLOQUEADOS = [
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "Bytespider",
  "PetalBot",
  "Amazonbot",
  "CCBot",
  "DataForSeoBot",
  "Sogou",
  "YandexBot",
  "Barkrowler",
  "SeznamBot",
  "SerpstatBot",
  "SeRanking",
  "ImagesiftBot",
  "Seekport",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
      {
        userAgent: BOTS_SCRAPER_BLOQUEADOS,
        disallow: "/",
      },
    ],
    // Índice + todos los sitemaps hijos que existen en app/.
    sitemap: [`${URL_BASE_SEO}/sitemap.xml`, ...IDS_SITEMAP.map(urlSitemap)],
  };
}
