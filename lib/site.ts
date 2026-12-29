import type { Metadata } from "next";
import { profile } from "@/data/portfolio";

const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);

export function pageMetadata(
  path: string,
  pageTitle: string,
  description: string,
): Metadata {
  const title = path === "/" ? pageTitle : `${pageTitle} · ${profile.name}`;
  const url = new URL(path, site);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: profile.name,
      url,
      title,
      description,
    },
    twitter: { card: "summary", title, description },
  };
}
