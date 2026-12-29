import { Plus } from "lucide-react";
import { jobs } from "@/data/portfolio";
import { ExperienceTimeline } from "./experience-timeline";
import { InlineEmphasis } from "./inline-emphasis";
import styles from "./professional-experience.module.css";

export function ProfessionalExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section"
    >
      <h2 id="experience-title" className="mb-9">
        Experience
      </h2>
      <ExperienceTimeline>
        {jobs.map((job) => (
          <li key={job.company} className={styles.entry}>
            <span aria-hidden="true" className={styles.progress} />
            <span className={styles.dates}>{job.dates}</span>
            <details name="experience" className={styles.role}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-5 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                    {job.role}
                  </span>
                  <span className="mt-1.5 block text-sm text-muted sm:text-base">
                    {job.company}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {job.location}
                  </span>
                </span>
                <span className={styles.toggle}>
                  <Plus size={18} aria-hidden="true" />
                </span>
              </summary>
              <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                <ul className="space-y-3 border-t border-line pt-5 text-sm leading-relaxed text-muted sm:text-base">
                  {job.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-3 before:mt-[0.7em] before:h-px before:w-3 before:shrink-0 before:bg-accent"
                    >
                      <span>
                        <InlineEmphasis text={detail} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ExperienceTimeline>
    </section>
  );
}
