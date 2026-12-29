const yearsOfExperience = "6+";

export const profile = {
  name: "Sid Bernadas",
  cv: "/docs/Sid_CV.pdf",
  role: "Full-Stack Developer",
  headline: "I build the systems businesses run on.",
  intro: `With ${yearsOfExperience} years of experience, I build end-to-end digital solutions across frontend, backend, and mobile development. I create intuitive web interfaces, scalable APIs, and mobile applications that help businesses streamline operations and deliver better user experiences.`,
  location: "Norzagaray, Bulacan, Philippines",
  availability:
    "I’m open to full-time roles and contract projects, remote or hybrid.",
  email: "mastersid0216@gmail.com",
  phone: "0945 670 4027",
  messagingPhone: "0919 458 2413",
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
      "An accounting platform covering general ledger, sales, purchasing, payroll, financial reporting and tax management.",
    work: "Designed and developed frontend interfaces, reusable components, backend architecture, database schemas and APIs. Implemented authentication, session management, user management, role-based access control and automated tests.",
    decisions:
      "Built a shared foundation for authentication, role-based permissions, reusable frontend components and centralized state management.",
    challenge:
      "Ensuring secure company and branch-level access while maintaining financial data integrity and consistent frontend-backend integration.",
    result:
      "Delivered an integrated accounting platform with reusable frontend components, centralized access management and scalable backend services.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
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
    title: "Human Resource Information System",
    role: "Full-Stack Developer",
    status: "Completed",
    overview:
      "An HR management platform that centralizes employee records, attendance, leave, overtime, approvals and payroll workflows.",
    work: "Developed backend APIs, database queries and HR business logic. Integrated employee and organization data across modules and contributed to frontend development, including payroll features and API integration.",
    decisions:
      "Established shared employee and organization data structures with consistent API contracts and role-based permissions across HR workflows.",
    challenge:
      "Maintaining consistent employee records, business rules and approval workflows across attendance, leave, overtime and payroll.",
    result:
      "Connected core HR modules through shared employee and branch records, supporting approvals and integration with payroll and accounting.",
    stack: ["Node.js", "Express.js", "Next.js", "Material UI", "Zustand"],
  },
  {
    slug: "angkasangga",
    title: "Angkasangga",
    role: "Frontend Developer",
    status: "Completed",
    overview:
      "A mobile-friendly sign-up form for supporters of a Philippine party-list organization.",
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

export const jobs = [
  {
    role: "System Architect (Hands-On Development & Deployment)",
    company: "GenSys Technologies Corp.",
    location: "Ortigas, Pasig City",
    dates: "October 2025 – September 2026",
    details: [
      "Worked with the CTO on system architecture. Added tables and wrote migrations to extend the core database schema while preserving data integrity.",
      "Built two full-stack applications, a **Payment Platform** and a **Game Back Office**, with **React and Next.js** to simplify payment processing and daily operations.",
      "Designed and built a containerized **OCR service in Python (FastAPI)**, a **Backoffice API (Express.js)** and a **Players API (NestJS)** for secure integration with third-party client databases.",
      "Integrated third-party **payment gateways** and **SMS services**. Handled webhooks, transaction status updates, automated alerts and payment verification.",
      "Deployed and maintained applications on a private Ubuntu server provisioned by the NOC team. Used **Docker** for Python services, **PM2** for Node.js and web processes, and **Nginx** for reverse proxy routing and SSL/TLS.",
    ],
  },
  {
    role: "Full Stack Developer (End of Contract)",
    company: "Venture Protect Management & Consultancy Inc.",
    location: "Ortigas, Pasig City",
    dates: "June 2024 – August 2025",
    details: [
      "Built a responsive **Game Landing Page** that integrated third-party games and guided players through onboarding and game access.",
      "Developed a full-stack **Payment Platform** with **React and Next.js** to process transactions securely through payment gateways.",
      "Designed and built real-time **Player and Backoffice APIs** with **Go, Express.js and Socket.IO** for live operations monitoring and instant data updates.",
      "Updated **Microsoft SQL Server (MSSQL)** schemas, wrote and maintained **stored procedures** and **optimized SQL queries** to improve application performance and speed up reporting.",
      "Managed deployments and kept applications running on Ubuntu using **Docker**, **Nginx** reverse proxies and **PM2** for process management.",
    ],
  },
  {
    role: "Application Developer",
    company: "DFNN Inc.",
    location: "BGC, Taguig City",
    dates: "December 2021 – June 2024",
    details: [
      "Built a **Gaming Platform** and **Raffle System** with **ASP.NET**. Integrated third-party **games**, **payment gateways**, **Telegram** and **SMS notifications**.",
      "Developed a **Game Providers Backoffice** and a **multilingual Gaming Landing Page** with **React**. Implemented Google Analytics 4 (GA4) event tracking, localization and real-time monitoring of gaming transactions.",
      "Designed and built a real-time **Game API** with **Express.js** and **Socket.IO** to process player events with low latency and synchronize game state.",
      "Provided production support by debugging and resolving issues in live gaming and payment modules.",
    ],
  },
  {
    role: "IT Programmer",
    company: "Fujitsu Die Tech Phils.",
    location: "Laguna Technopark, Biñan City",
    dates: "June 2021 – December 2021",
    details: [
      "Developed and maintained an Attendance System with **Vue.js**, **PHP (Laravel)** and **PostgreSQL** to improve the accuracy of employee time tracking and reporting.",
      "Supported, debugged and enhanced critical **Production & Warehouse Systems** to minimize operational downtime.",
    ],
  },
  {
    role: "Application Developer",
    company: "Gruppo EMS Inc.",
    location: "Laguna Technopark, Biñan City",
    dates: "October 2019 – June 2021",
    details: [
      "Built an internal **Directory System** from the ground up using **Java (JSP), JavaScript and MySQL** to streamline employee lookup and organizational communication.",
      "Resolved technical issues and corrected data in core **HRIS modules** for **attendance, leave management and payroll**.",
      "Led onboarding and training sessions to teach new employees how to navigate the HRIS and complete common tasks.",
    ],
  },
];

export const skills = {
  Frontend: [
    "HTML",
    "CSS",
    "JavaScript",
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
    "Laravel",
    "ASP.NET",
    "Java (Java Server Page)",
  ],
  Data: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "Prisma", "Kysely"],
  Integrations: [
    "Game Providers",
    "Payment Gateways",
    "SMS Gateways",
    "Telegram Bot/API",
    "Google Analytics 4 (GA4)",
  ],
  "Architecture & Design": [
    "System Architecture",
    "RESTful & Real-Time APIs (Socket.IO)",
    "Containerization",
    "Third-Party Game & Payment Integrations",
    "Database Schema Extension",
  ],
  "Deployment & Infra": [
    "Docker",
    "Nginx",
    "PM2",
    "Linux/Ubuntu",
    "Git",
    "Cloudflare",
    "Digital Ocean",
    "Vercel",
    "CI/CD (Familiar)",
  ],
};
