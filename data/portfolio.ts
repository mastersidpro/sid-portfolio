const yearsOfExperience = "6+";

export const profile = {
  name: "Sid Bernadas",
  role: "Full-Stack Developer",
  headline: "I build the systems businesses run on.",
  intro:
    "I design and develop scalable web applications, backend systems, and business solutions using modern technologies.",
  yearsOfExperience,
  // experience: `${yearsOfExperience} years across frontend, APIs, databases and deployment.`,
  location: "Norzagaray, Bulacan, Philippines",
  availability: "Remote or hybrid · Full-time or contract",
  email: "izidrobernadas7@gmail.com",
  socials: {
    GitHub: "https://github.com/mastersidpro",
    LinkedIn: "https://www.linkedin.com/in/sid-bernadas-8b7667269/",
  },
};

export const projects = [
  {
    slug: "accounting-system",
    title: "Accounting System",
    role: "Full-Stack Developer",
    status: "Completed",
    overview:
      "A platform for Philippine accounting operations that covers the general ledger, sales, purchasing, payroll, reporting and local tax needs.",
    work: "I designed the backend architecture, database and APIs. I also built authentication, session handling, user management, shared services, frontend structure and automated tests.",
    decisions:
      "I started with a shared foundation for identity and access. Sessions establish who is signed in, and role-based permissions determine which actions a user can take.",
    challenge:
      "A role alone doesn’t answer which company or branch a transaction belongs to. The design had to account for both access boundaries and financial accuracy, including what happens when only part of a transaction succeeds.",
    result:
      "The core accounting modules share a single system for authentication, session management and role-based access.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix",
      "TanStack",
      "Zustand",
      "Node.js",
      "Hono",
      "Prisma",
      "Kysely",
      "PostgreSQL",
      "Redis",
      "Zod",
      "Vitest",
    ],
  },
  {
    slug: "hris",
    title: "HRIS",
    role: "Full-Stack Developer",
    status: "Completed",
    overview:
      "An internal HR information system designed to replace manual processes with connected digital workflows.",
    work: "I developed backend APIs, database queries and HR business logic. I also connected employee and organization data across modules and integrated the frontend with the APIs.",
    decisions:
      "My integration work focused on the employee and organization records that different workflows use. For each connection, the interface and the backend needed to agree on who can view or approve a request.",
    challenge:
      "Attendance, leave and overtime have different rules, yet they share employee data and approval permissions. A change in one workflow needs to stay consistent with the others.",
    result:
      "The system connects employee and branch records with attendance, leave, overtime and official business requests. It also supports approvals and integrates with payroll and accounting.",
    stack: [],
  },
  {
    slug: "angkasangga",
    title: "Angkasangga",
    role: "Frontend Developer",
    status: "Completed",
    overview:
      "A registration platform for a party-list organization to collect supporter registrations in one place.",
    work: "I built the registration screens, forms and validation, created reusable UI components and connected the frontend to the API.",
    decisions:
      "I used reusable components for form controls and responsive layouts so the same registration flow could work across screen sizes.",
    challenge:
      "The interface had to make validation clear on smaller screens while keeping the form aligned with the data expected by the API.",
    result:
      "The completed platform provides a centralized digital registration process. My contribution was the frontend.",
    stack: ["Next.js", "Material UI"],
  },
] as const;

export const practices = [
  [
    "Frontend Development",
    "I build responsive web interfaces using React, Next.js, and TypeScript, focusing on reusable components, maintainable code, and a consistent user experience.",
  ],
  [
    "Backend & API Design",
    "I develop REST APIs and backend services with clear request structures, validation, business logic, database integration, and predictable error responses.",
  ],
  [
    "Security & Data Management",
    "I implement input validation, authentication, session management, role-based access control, and reliable database operations.",
  ],
  [
    "Testing & Quality",
    "I write automated tests using Vitest to verify application behavior, API functionality, and business rules.",
  ],
  [
    "Deployment & Maintenance",
    "I deploy and maintain applications on Linux environments using Docker, Nginx, PM2, and DigitalOcean.",
  ],
  [
    "Collaboration & Technical Support",
    "I collaborate with developers, explain system workflows, assist with API integrations, review implementation approaches, and help troubleshoot technical issues.",
  ],
] as const;

export const jobs = [
  {
    role: "System Architect / Developer",
    company: "GenSys Technologies Corp.",
    dates: "October 2025 – September 2026",
    summary:
      "Designed and developed backend services, REST APIs, and web applications. Worked on system architecture, third-party integrations, database operations, and application deployment.",
    details: [
      "Developed backend APIs and services using Node.js, TypeScript, Express, NestJS, and Hono.",
      "Built web application interfaces using React and Next.js.",
      "Developed a Python-based OCR service using FastAPI.",
      "Worked with SQL Server databases and stored procedures.",
      "Integrated external services, including SMS and payment providers.",
      "Managed deployments and server configurations.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Venture Protect Management and Consultancy Inc.",
    dates: "June 2024 – August 2025",
    summary:
      "Developed and maintained full-stack web applications, backend services, and third-party integrations. Worked across frontend development, backend implementation, database operations, and deployment.",
    details: [
      "Developed frontend applications using React and Next.js.",
      "Built backend services and REST APIs using Go.",
      "Integrated third-party payment providers.",
      "Developed and maintained SQL Server stored procedures.",
      "Implemented real-time communication using Socket.IO.",
      "Managed application deployment using Docker, Linux, DigitalOcean, and Nginx.",
    ],
  },
  {
    role: "Application Developer",
    company: "DFNN Inc.",
    dates: "December 2021 – June 2024",
    summary:
      "Developed and maintained web applications for gaming platforms and raffle systems, working on frontend interfaces, backend services, and third-party API integrations.",
    details: [
      "Developed frontend applications using React and Next.js.",
      "Built backend services using Node.js and Express.",
      "Implemented REST APIs and third-party integrations.",
      "Integrated payment providers.",
      "Developed real-time features using Socket.IO.",
      "Maintained and enhanced existing web applications.",
      "Assisted with technical guidance and developer collaboration.",
    ],
  },
  {
    role: "IT Programmer",
    company: "Fujitsu Die Tech Philippines",
    dates: "June 2021 – December 2021",
    summary:
      "Worked on internal business applications, particularly HRIS-related features and attendance management functionality.",
    details: [
      "Developed and maintained HRIS attendance features.",
      "Worked on frontend functionality using Vue.js.",
      "Developed backend features using Laravel and PHP.",
      "Implemented database queries and data handling.",
      "Troubleshot and maintained existing applications.",
    ],
  },
  {
    role: "Application Developer",
    company: "Gruppo EMS Inc.",
    dates: "October 2019 – June 2021",
    summary:
      "Developed and maintained internal web applications supporting company operations and employee-related processes.",
    details: [
      "Developed and maintained internal web applications.",
      "Worked on telephone directory and HRIS-related applications.",
      "Supported Daily Time Record (DTR) application maintenance.",
      "Developed frontend functionality using JSP and JavaScript.",
      "Created and maintained database queries.",
      "Troubleshot application issues and implemented enhancements.",
    ],
  },
];

export const skills = {
  Frontend: [
    "React",
    "Next.js",
    "Vue.js",
    "Tailwind CSS",
    "Material UI",
    "shadcn/ui",
  ],
  Mobile: ["React Native", "Expo"],
  Backend: [
    "Node.js",
    "TypeScript",
    "Express",
    "Hono",
    "NestJS",
    "Go",
    "Python",
    "FastAPI",
  ],
  Data: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "Prisma", "Kysely"],
  "DevOps & testing": [
    "Docker",
    "Linux",
    "Nginx",
    "PM2",
    "DigitalOcean",
    "Git",
    "Vitest",
  ],
  "Security & integrations": [
    "JWT",
    "RBAC",
    "Socket.IO",
    "Payment integrations",
    "SMS integrations",
  ],
};
