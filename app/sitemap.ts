import { caseStudies } from "@/data/case-studies";
import { site } from "@/lib/site";
export default function sitemap() {
  return ["/", ...caseStudies.map((p) => "/work/" + p.slug)].map((path) => ({
    url: new URL(path, site).href,
  }));
}
