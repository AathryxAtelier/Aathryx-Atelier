import type { MetadataRoute } from "next";
import { categories, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...categories.map(({ href }) => href)].map((path) => ({ url: `${siteUrl}${path}` }));
}
