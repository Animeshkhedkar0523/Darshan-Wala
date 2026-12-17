import type { MetadataRoute } from "next";
import { SEED_PACKAGES } from "@/data/packages";
import { SEED_CIRCUITS } from "@/data/circuits-temples";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://darshanwala.com";
  const staticPages = [
    "",
    "/about",
    "/yatras",
    "/build-my-yatra",
    "/temple-circuits",
    "/group-departures",
    "/gallery",
    "/reviews",
    "/contact",
    "/terms",
    "/privacy",
    "/cancellation-policy",
  ].map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const yatraPages = SEED_PACKAGES.map((pkg) => ({
    url: `${baseUrl}/yatras/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const circuitPages = SEED_CIRCUITS.map((c) => ({
    url: `${baseUrl}/temple-circuits/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticPages, ...yatraPages, ...circuitPages];
}
