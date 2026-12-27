import type { MetadataRoute } from "next";
import { config } from "../lib/config";

export default function robots(): MetadataRoute.Robots {
  if (config.showSamples) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${config.siteUrl}/sitemap.xml` };
}
