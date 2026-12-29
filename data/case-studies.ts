import { projects } from "./portfolio";
import { professionalWork } from "./professional-work";

const eduQuest = {
  slug: "eduquest-kids",
  title: "EduQuest Kids",
  category: "Personal",
  role: "Web & Mobile Developer",
  status: "Completed",
  website: "https://eduquest-kids-weld.vercel.app/",
  overview:
    "A bilingual learning app for ages 3–5 and a landing page for parents. Children practice in English and Filipino with offline lessons, audio, and quizzes.",
  work: "I built the mobile app and its bilingual landing page. The site lets parents preview a lesson, explore the subjects, and see how the app tracks progress.",
  decisions:
    "I used React Native and Expo for the mobile app and Next.js for the website. Families can choose the interface language and the language used for pronunciation and quiz audio separately.",
  challenge:
    "Children who are still learning to read need a way to practice without relying on written instructions. In the counting lesson, they can hear the number, tap each picture, and see how many they’ve counted.",
  result:
    "Children can repeat lessons offline and earn badges. Parents can see progress by subject and review quiz scores in a separate dashboard.",
  stack: ["React Native", "Expo", "Next.js", "TypeScript"],
  screens: [
    {
      src: "/assets/eduquest/counting.png",
      alt: "Counting five mangoes with English and Filipino audio controls",
    },
    {
      src: "/assets/eduquest/home.png",
      alt: "EduQuest Kids home screen with Ollie and colorful lesson tiles",
    },
    {
      src: "/assets/eduquest/rewards.png",
      alt: "Rewards screen showing earned badges and upcoming goals",
    },
    {
      src: "/assets/eduquest/parent.png",
      alt: "Parent dashboard with progress and quiz scores by subject",
    },
  ],
} as const;

const careerPilot = {
  slug: "career-pilot",
  title: "CareerPilot",
  category: "Personal",
  role: "Web & Mobile Developer",
  status: "Website live",
  website: "https://career-pilot-website.vercel.app/",
  overview:
    "An offline app for Filipino job seekers to build PDF resumes, track job applications, practice interviews and compare take-home pay.",
  work: "I built the mobile app and a website where visitors can explore its tools. Job seekers can reuse one career profile across resumes and cover letters, then track each application through interviews and offers.",
  decisions:
    "I used React Native and Expo for the app and Next.js for the website. The app stores profiles, drafts and applications on the device so people can work offline without creating an account.",
  challenge:
    "Job offers can list different pay periods, allowances and deductions. Comparing the headline salaries alone can make it hard to tell what each offer means for a monthly budget.",
  result:
    "The salary calculator shows two offers side by side using estimated monthly take-home pay in the Philippines. Job seekers can review the figures alongside their application history and interview calendar.",
  stack: ["React Native", "Expo", "Next.js", "TypeScript"],
  screens: [
    {
      src: "/assets/careerpilot/resume.png",
      alt: "CareerPilot resume builder with a PDF preview",
    },
    {
      src: "/assets/careerpilot/home.png",
      alt: "CareerPilot home screen with job search tools",
    },
    {
      src: "/assets/careerpilot/applications.png",
      alt: "Job application tracker showing roles and hiring stages",
    },
    {
      src: "/assets/careerpilot/salary.png",
      alt: "Salary calculator showing estimated take-home pay and deductions",
    },
  ],
} as const;

export const caseStudies = [
  careerPilot,
  eduQuest,
  ...projects.map((project) => ({ ...project, category: "Freelance" })),
  ...professionalWork.map((project) => ({
    ...project,
    category: "Professional",
    status: "Completed",
  })),
];

export const projectCards = caseStudies.map((project) => {
  const { slug, title, role, stack, overview, category } = project;
  return {
    screens: "screens" in project ? project.screens : undefined,
    slug,
    title,
    role,
    stack,
    overview,
    category,
  };
});

export type ProjectCard = (typeof projectCards)[number];
