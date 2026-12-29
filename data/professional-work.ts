export const professionalWork = [
  {
    slug: "payment-platform",
    title: "Payment Platform",
    overview:
      "A centralized payment integration platform that connects multiple projects to different payment providers through a shared system.",
    work: "Designed and developed a centralized payment platform using Next.js and Material UI, enabling other projects to integrate with multiple payment providers through a shared interface.",
    decisions:
      "Created a reusable payment integration layer to centralize provider connections and simplify payment management across different projects.",
    challenge:
      "Handling different payment provider requirements, transaction formats, and response statuses while maintaining consistent integration across projects.",
    result:
      "Provided a reusable payment platform that allowed multiple projects to connect with payment providers without building separate integrations from scratch.",
    stack: ["TypeScript", "Next.js", "Material UI"],
  },
  {
    slug: "ocr-service",
    title: "OCR Service",
    overview:
      "A containerized OCR service that extracts text from images and documents through REST API endpoints.",
    work: "Designed and developed an OCR backend service using Python and FastAPI, providing API endpoints for image and document text extraction.",
    decisions:
      "Used FastAPI to build lightweight REST endpoints and Docker to containerize the service for consistent deployment and integration with other applications.",
    challenge:
      "Handling different image and document formats while maintaining reliable text extraction and API responses.",
    result:
      "Delivered a reusable OCR service that allows other applications to process images and documents through API integration.",
    stack: ["Python", "FastAPI", "Docker"],
  },
  {
    slug: "sms-integration",
    title: "SMS API Development",
    overview:
      "API service that allows external applications to send SMS messages through an integrated third-party SMS provider.",
    work: "Designed and developed a REST API using Hono, integrating third-party SMS services to handle message requests and delivery.",
    decisions:
      "Built a centralized SMS API with reusable endpoints to allow multiple applications to send messages through a shared integration.",
    challenge:
      "Handling external API requests, provider responses, and message delivery errors while maintaining reliable communication.",
    result:
      "Provided a reusable SMS API that enables different applications to send SMS without implementing separate provider integrations.",
    stack: ["Node.js", "Hono", "TypeScript", "SMS Gateway API"],
  },
  {
    slug: "player-api-development",
    title: "Player API Development",
    overview:
      "A collection of backend APIs that enables third-party platforms to manage player accounts and access player-related information.",
    work: "Developed and maintained player APIs for third-party integrations, handling player registration, account management, player information, and account-related operations.",
    decisions:
      "Designed structured API endpoints and database operations to maintain consistent player records and reliable communication with third-party platforms.",
    challenge:
      "Ensuring accurate player information, account consistency, and reliable data exchange across integrated platforms.",
    result:
      "Enabled third-party platforms to seamlessly manage and access player accounts through standardized APIs.",
    stack: ["Node.js", "TypeScript", "NestJS", "MSSQL"],
  },
  {
    slug: "api-development",
    title: "Back Office API Development",
    overview:
      "A collection of backend APIs that power back-office systems and support internal business operations.",
    work: "Developed and maintained RESTful APIs for back-office applications, handling business logic, database operations, transaction records, and data retrieval.",
    decisions:
      "Structured API endpoints and backend services to support administrative workflows and provide consistent data access across back-office applications.",
    challenge:
      "Ensuring accurate data processing, reliable API responses, and consistent communication between back-office applications and backend services.",
    result:
      "Delivered backend APIs that support back-office operations, streamline data management, and enable seamless frontend integration.",
    stack: ["Node.js", "TypeScript", "Express.js", "Go", "MSSQL"],
  },
  {
    slug: "game-provider-audit-portal",
    title: "Game Provider Audit Portal",
    overview:
      "An internal web application that helps audit teams review and monitor transactions from multiple game providers.",
    work: "Developed the frontend using React and MaterialUI, integrating game provider APIs to retrieve and display transaction records for auditing.",
    decisions:
      "Integrated multiple provider APIs into a unified interface, making transaction data easier for audit teams to access and review.",
    challenge:
      "Handling different API response formats and transaction statuses while maintaining consistent transaction records across providers.",
    result:
      "Provided the audit team with a centralized interface for reviewing and verifying transactions across multiple game providers.",
    stack: ["React", "Material UI"],
  },
  {
    slug: "back-office",
    title: "Gaming Back Office",
    overview:
      "An internal management system for handling gaming platform operations and administrative tasks.",
    work: "Developed administrative interfaces using Next.js and TailwindCSS, allowing staff to manage gaming platform data and daily operations.",
    decisions:
      "Built reusable UI components and organized management screens to provide a consistent and efficient administrative experience.",
    challenge:
      "Presenting complex gaming data and administrative functions in a clear and organized interface.",
    result:
      "Delivered an internal management interface that helps staff handle gaming platform operations more efficiently.",
    stack: ["TypeScript", "Next.js", "TailwindCSS", "Socket.IO"],
  },
  {
    slug: "gaming-platform",
    title: "Gaming Platform",
    overview:
      "An online gaming platform where users can play games, make payments, and receive SMS notifications.",
    work: "Maintained and enhanced the ASP.NET gaming platform, integrated third-party games, and handled payment and SMS service integrations.",
    decisions:
      "Used SQL Server to manage application data and SOAP integrations to communicate with external game providers, payment services, and SMS gateways.",
    challenge:
      "Ensuring reliable communication between the platform and multiple external providers, especially when handling game transactions, payments, and notifications.",
    result:
      "Maintained a gaming platform that supports game access, payment processing, and SMS notifications through integrated third-party services.",
    stack: ["JavaScript", "ASP.NET", "MSSQL", "SOAP"],
  },
  {
    slug: "multilingual-gaming-site",
    title: "Multilingual Gaming Landing Page",
    overview:
      "A gaming landing page designed to provide a localized browsing experience for users across multiple languages.",
    work: "Developed the gaming landing page using React and Material UI, implementing multilingual content and navigation.",
    decisions:
      "Built reusable React components and a consistent Material UI layout to support multiple language translations.",
    challenge:
      "Maintaining a consistent layout and responsive design across different languages and varying text lengths.",
    result:
      "Delivered a responsive multilingual gaming landing page that allows visitors to explore content in their preferred language.",
    stack: ["React", "Material UI", "i18n", "Redux"],
  },
  {
    slug: "raffle-system",
    title: "Raffle System",
    overview: "A web application for managing raffle entries and draw records.",
    work: "I maintained the ASP.NET application that organizers used to manage raffle entries and draw records.",
    decisions:
      "I maintained the existing split between SQL Server for entry and draw records and SOAP for communication with external services.",
    challenge:
      "Entries need to stay associated with the correct draw as records move between the application and connected services.",
    result:
      "Organizers could manage entries and review draw records in the same application.",
    stack: ["JavaScript", "ASP.NET", "MSSQL", "SOAP"],
  },
  {
    slug: "attendance-system",
    title: "Attendance System",
    overview:
      "A department-based attendance system for managing employee time records and break schedules.",
    work: "Developed and maintained attendance features using Vue.js, Laravel, and PostgreSQL, including employee break time monitoring.",
    decisions:
      "Implemented department-based attendance tracking with integrated break time monitoring.",
    challenge:
      "Maintaining accurate employee attendance records and monitoring break schedules across different departments.",
    result:
      "Provided departments with an efficient way to monitor employee attendance and manage break schedules.",
    stack: ["Vue.js", "Laravel", "PostgreSQL"],
  },
  {
    slug: "directory-system",
    title: "Directory System",
    overview:
      "An internal Directory System designed to help employees quickly find contact information, telephone numbers, departments, and assigned personnel.",
    work: "Built an internal **Directory System** from the ground up using **Java (JSP), JavaScript and MySQL** to streamline employee lookup and organizational communication.",
    decisions:
      "Structured database queries to connect telephone numbers with their assigned departments and employees, displaying the results through the JSP interface.",
    challenge:
      "Keeping telephone number assignments accurate when employees change while department-level telephone numbers remain the same.",
    result:
      "Delivered an employee telephone directory that allows users to quickly identify telephone numbers, departments and assigned employees.",
    stack: ["Java (JSP)", "JavaScript", "MySQL"],
  },
];
