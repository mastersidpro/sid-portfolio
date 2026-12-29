import "server-only";

import { caseStudies } from "@/data/case-studies";
import { jobs, profile, skills } from "@/data/portfolio";

// Select public fields explicitly so new internal metadata stays out of Gemini.
export const portfolioKnowledge = {
  profile: {
    name: profile.name,
    role: profile.role,
    intro: profile.intro,
    location: profile.location,
    availability: profile.availability,
    email: profile.email,
  },
  links: {
    about: "/#about",
    projects: "/#projects",
    skills: "/#skills",
    experience: "/#experience",
    contact: "/#contact",
    cv: profile.cv,
    github: profile.socials.GitHub,
    linkedin: profile.socials.LinkedIn,
  },
  skills,
  experience: jobs.map(({ company, role, location, dates, details }) => ({
    company,
    role,
    location,
    dates,
    details,
  })),
  projects: caseStudies.map((project) => ({
    title: project.title,
    category: project.category,
    status: project.status,
    overview: project.overview,
    work: project.work,
    decisions: project.decisions,
    challenge: project.challenge,
    result: project.result,
    stack: project.stack,
    caseStudy: `/projects/${project.slug}`,
    ...("website" in project
      ? { website: project.website }
      : { confidentiality: "Visuals and data are withheld under an NDA." }),
  })),
};
