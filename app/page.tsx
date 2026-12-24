import { HowIWork } from "@/components/how-i-work";
import {
  ArrowDown,
  ChevronDown,
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";
import { jobs, profile } from "@/data/portfolio";
import { projectCards } from "@/data/case-studies";
import { SelectedWork } from "@/components/selected-work";
import { Button } from "@/components/ui/button";
import { TechStack } from "@/components/tech-stack";
import { StackDiagram } from "@/components/stack-diagram";

function ProfessionalExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section"
    >
      <h2 data-reveal id="experience-title" className="label flex items-center gap-3">
        <span className="h-px w-8 bg-primary" />
        Professional Experience
      </h2>
      <p data-reveal className="mt-4 mb-10 text-3xl font-semibold tracking-[-0.045em] text-balance text-current sm:text-4xl lg:text-5xl">
        Where I&apos;ve worked, and what I&apos;ve built.
      </p>
      <ol className="relative space-y-6 pl-7 before:absolute before:inset-y-2 before:left-2 before:w-0.5 before:bg-line sm:space-y-8 sm:pl-12 sm:before:left-3">
        {jobs.map((job, index) => (
          <li data-reveal key={job.company} className="group relative">
            <span
              aria-hidden="true"
              className="absolute top-8 -left-[27px] grid size-4 place-items-center rounded-full border-2 border-line bg-background text-line group-first:border-primary group-first:text-primary group-hover:border-primary group-hover:text-primary group-focus-within:border-primary group-focus-within:text-primary sm:top-11 sm:-left-[45px] sm:size-5"
            >
              <span className="size-1.5 rounded-full bg-current sm:size-2" />
            </span>
            <article className="rounded-2xl border border-line bg-surface p-5 shadow-xs group-first:shadow-lg group-first:shadow-black/5 hover:shadow-lg hover:shadow-black/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:sm:hover:translate-x-1 sm:rounded-3xl sm:p-8">
              <div className="flex items-start gap-3 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-xl border border-line font-mono text-sm font-medium text-primary sm:size-16 sm:rounded-2xl sm:text-lg"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-1 flex-col gap-2 lg:flex-row lg:justify-between lg:gap-6">
                  <div>
                    <h3 className="text-xl text-balance sm:text-2xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium sm:text-base">
                      {job.company}
                    </p>
                  </div>
                  <p className="text-xs lg:pt-1 sm:text-sm lg:whitespace-nowrap">
                    {job.dates}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-[88ch] leading-relaxed sm:text-lg">
                {job.summary}
              </p>
              <details name="job-contributions" className="group/details mt-3">
                <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm font-semibold underline decoration-primary decoration-2 underline-offset-8 [&::-webkit-details-marker]:hidden">
                  Key contributions &amp; tech stack
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 group-open/details:rotate-180 motion-safe:transition-transform"
                  />
                </summary>
                <div className="mt-3 border-t border-line pt-5">
                  <ul className="list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted marker:text-primary">
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PortfolioStats() {
  const stats = [
    {
      label: "Projects completed",
      value: projectCards.length,
    },
    {
      label: "Businesses served",
      value: new Set(jobs.map((job) => job.company)).size,
    },
    { label: "Years of experience", value: profile.yearsOfExperience },
  ];

  return (
    <dl className="grid grid-cols-3 divide-x divide-line border-t border-line">
      {stats.map(({ label, value }) => (
        <div
          data-reveal
          key={label}
          className="flex flex-col gap-2 px-2 py-5 first:pl-0 last:pr-0 sm:px-6 sm:py-6 lg:px-10"
        >
          <dt className="text-xs text-balance text-muted sm:text-sm lg:text-base">
            {label}
          </dt>
          <dd className="order-first text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <div className="label flex items-center gap-3">
            <span className="w-8 h-px bg-primary" />
            {profile.role}
          </div>
          <h1 className="my-7">{profile.headline}</h1>
          <p className="text-lg md:text-xl max-w-[30rem] text-pretty">
            {profile.intro}
          </p>
          {/* <p className="mt-2 text-sm md:text-base">{profile.experience}</p> */}
          <div className="flex gap-3 mt-8">
            <Button asChild>
              <a href={"mailto:" + profile.email}>
                Email me <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#work">
                View work <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
        <StackDiagram />
        <div className="flex flex-wrap gap-x-7 gap-y-3 col-span-full text-sm text-muted">
          <span className="flex gap-2 items-center">
            <MapPin size={16} />
            {profile.location}
          </span>
          <span className="flex gap-2 items-center">
            <BriefcaseBusiness size={16} />
            {profile.availability}
          </span>
        </div>
      </section>
      <PortfolioStats />
      <SelectedWork projects={projectCards} />
      <ProfessionalExperience />
      <HowIWork />
      <TechStack />
    </div>
  );
}
