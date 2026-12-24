import { projects } from "./portfolio";
import { professionalWork } from "./professional-work";

export const caseStudies = [
  ...projects.map((project) => ({ ...project, category: "Freelance" })),
  ...professionalWork.map((project) => ({
    ...project,
    category: "Professional",
    status: "Completed",
  })),
];

export const projectCards = caseStudies.map(
  ({ slug, title, role, stack, overview, category }) => ({
    slug,
    title,
    role,
    stack,
    overview,
    category,
  }),
);

export type ProjectCard = (typeof projectCards)[number];
