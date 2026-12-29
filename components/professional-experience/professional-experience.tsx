import { PortfolioSection } from "@/components/portfolio-section";
import { jobs } from "@/data/portfolio";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { InlineEmphasis } from "@/components/inline-emphasis";
import styles from "./professional-experience.module.css";

function RoleTitle({ role }: { role: string }) {
  const [title, note] = role.split(/ (\([^)]+\))$/);

  return (
    <strong>
      {title}
      {note && <span className={styles.roleNote}> {note}</span>}
    </strong>
  );
}

export function ProfessionalExperience() {
  return (
    <PortfolioSection id="experience" title="Experience">
      <ExperienceTimeline>
        {jobs.map((job) => (
          <li key={job.company} className={styles.entry}>
            <span aria-hidden="true" className={styles.progress} />
            <span className={styles.dates}>{job.dates}</span>
            <details name="experience" className={styles.role}>
              <summary>
                <span>
                  <RoleTitle role={job.role} />
                  <span>{job.company}</span>
                  <small>{job.location}</small>
                </span>
                <span className={styles.toggle} aria-hidden="true" />
              </summary>
              <ul>
                {job.details.map((detail) => (
                  <li key={detail}>
                    <InlineEmphasis text={detail} />
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ExperienceTimeline>
    </PortfolioSection>
  );
}
