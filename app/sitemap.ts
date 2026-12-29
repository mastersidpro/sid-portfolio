import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...caseStudies.map(({ slug }) => `/projects/${slug}`),
    "/privacy",
    "/cookies",
    "/terms",
  ];

  return paths.map((path) => ({ url: new URL(path, site).href }));
}
