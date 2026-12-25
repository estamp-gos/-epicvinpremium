import type { MetadataRoute } from "next";
const PATHS = ["", "/price", "/vin-decoder", "/license-plate-lookup", "/sample-vehicle-history-report", "/about", "/contact", "/reviews", "/privacy", "/terms-and-conditions", "/refund-policy"];
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  return PATHS.map((p) => ({ url: `${base}${p || "/"}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
}
