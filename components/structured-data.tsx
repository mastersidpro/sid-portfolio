import type { caseStudies } from "@/data/case-studies";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";

const homepage = new URL("/", site).href;
const website = { "@id": homepage + "#website" };
const author = {
  "@type": "Person",
  "@id": homepage + "#person",
  name: profile.name,
  url: homepage,
};

function JsonLd({ graph }: { graph: Record<string, unknown>[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function ProfileStructuredData() {
  return (
    <JsonLd
      graph={[
        {
          "@type": "WebSite",
          ...website,
          name: profile.name,
          url: homepage,
          author: { "@id": author["@id"] },
        },
        {
          "@type": "ProfilePage",
          url: homepage,
          isPartOf: website,
          mainEntity: {
            ...author,
            jobTitle: profile.role,
            description: profile.intro,
            sameAs: Object.values(profile.socials),
          },
        },
      ]}
    />
  );
}

type Project = (typeof caseStudies)[number];

export function ProjectStructuredData({ project }: { project: Project }) {
  const url = new URL(`/projects/${project.slug}`, site).href;

  return (
    <JsonLd
      graph={[
        {
          "@type": "WebPage",
          url,
          name: project.title,
          description: project.overview,
          isPartOf: website,
          author,
          mainEntity: {
            "@type": "CreativeWork",
            "@id": url + "#project",
            name: project.title,
            description: project.overview,
            keywords: project.stack,
            url: "website" in project ? project.website : url,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Projects & Systems",
              item: homepage + "#projects",
            },
            { "@type": "ListItem", position: 2, name: project.title, item: url },
          ],
        },
      ]}
    />
  );
}
