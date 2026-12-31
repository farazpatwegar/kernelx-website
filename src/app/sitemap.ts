import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/features/", "/download/", "/faq/"].map((p) => ({ url: site.url.replace(/\/$/, "") + p, lastModified: new Date() }));
}
