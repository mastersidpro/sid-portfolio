import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { ProjectStructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/site";
import { InlineEmphasis } from "@/components/inline-emphasis";
import { ProjectScreens } from "@/components/project-screens";
import { Button } from "@/components/ui/button/button";
import { ConfidentialityNotice } from "@/components/confidentiality-notice";

type Props = PageProps<"/projects/[slug]">;
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}
async function getProject({ params }: Props) {
  const { slug } = await params;
  return caseStudies.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMetadata(`/projects/${project.slug}`, project.title, project.overview);
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props);
  const nextIndex = (caseStudies.indexOf(project) + 1) % caseStudies.length;
  const next = caseStudies[nextIndex];
  return (
    <article className="wrap py-14">
      <ProjectStructuredData project={project} />
      <Link className="inline-flex gap-2 items-center" href="/#projects">
        <ArrowLeft size={18} />
        Projects & Systems
      </Link>
      <h1 className="mt-14 mb-6">{project.title}</h1>
      <p className="max-w-2xl text-xl">{project.overview}</p>
      <div className="flex gap-5 flex-wrap my-8 label">
        {project.status} · {project.category}
      </div>
      {"website" in project ? (
        <>
          <Button asChild>
            <a href={project.website} target="_blank" rel="noopener noreferrer">
              Visit website <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <ProjectScreens screens={project.screens} />
        </>
      ) : (
        <ConfidentialityNotice />
      )}
      <div className="rows py-16">
        {Object.entries({
          "What I built": project.work,
          "Technical decisions": project.decisions,
          Challenges: project.challenge,
          Results: project.result,
          "Technology stack": project.stack.join(", "),
        }).map(([title, body]) => (
          <section data-reveal className="split" key={title}>
            <h2 className="text-2xl">{title}</h2>
            <p className="text-lg">
              <InlineEmphasis text={body} />
            </p>
          </section>
        ))}
      </div>
      <Link
        data-reveal
        className="inline-flex items-center gap-3 text-xl font-medium"
        href={"/projects/" + next.slug}
      >
        Next project · {next.title}
        <ArrowRight />
      </Link>
    </article>
  );
}
