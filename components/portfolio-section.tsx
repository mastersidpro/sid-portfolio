import type { ReactNode } from "react";

type PortfolioSectionProps = {
  id: string;
  title: string;
  controls?: ReactNode;
  children: ReactNode;
};

export function PortfolioSection({
  id,
  title,
  controls,
  children,
}: PortfolioSectionProps) {
  const titleId = id + "-title";
  return (
    <section id={id} aria-labelledby={titleId} className="section">
      <div className="section-heading">
        <h2 id={titleId}>{title}</h2>
        {controls}
      </div>
      {children}
    </section>
  );
}
