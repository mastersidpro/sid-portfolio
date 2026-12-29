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
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <h2 id={titleId}>{title}</h2>
        {controls}
      </div>
      {children}
    </section>
  );
}
