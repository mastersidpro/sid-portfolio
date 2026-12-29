import { skills } from "@/data/portfolio";
import skillIcons from "@/data/skill-icons.json";
import { PortfolioSection } from "./portfolio-section";
import styles from "./tech-stack.module.css";

const icons: Record<string, { icon: string; color: string }> = skillIcons;

function SkillBadge({ name }: { name: string }) {
  const badge = icons[name];
  return (
    <li>
      {badge && (
        <svg aria-hidden="true" className={badge.color}>
          <use href={`/skill-icons.svg#${badge.icon}`} />
        </svg>
      )}
      {name}
    </li>
  );
}

export function TechStack() {
  return (
    <PortfolioSection id="skills" title="Skills">
      <dl className={styles.skills}>
        {Object.entries(skills).map(([category, tools]) => (
          <div key={category} data-reveal>
            <dt>{category}</dt>
            <dd>
              <ul>
                {tools.map((tool) => (
                  <SkillBadge key={tool} name={tool} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </PortfolioSection>
  );
}
