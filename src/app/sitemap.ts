import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/offerings", "/contact"].map(path => ({ url: `https://ai.raidguild.org${path}` }));
}
