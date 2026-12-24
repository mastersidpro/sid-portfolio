export const professionalWork = [
  {
    slug: "payment-platform",
    title: "Payment Platform",
    role: "System Architect / Developer",
    overview:
      "A single web interface for working with payments across providers.",
    work: "I developed the Next.js interface and worked on payment service integrations.",
    decisions:
      "The platform brings provider-specific payment flows into one application.",
    challenge:
      "Providers can use different terms for the same transaction state. The interface needs to make clear whether a payment is pending or complete.",
    result:
      "The team could work with the connected payment services from a shared web application.",
    stack: ["Next.js", "Material UI"],
  },
  {
    slug: "custom-sms-platform",
    title: "Custom SMS Platform",
    role: "Frontend Developer",
    overview: "A messaging workspace tailored to the team’s SMS workflows.",
    work: "I built the web interface for preparing and sending SMS messages.",
    decisions:
      "I used React for the messaging controls and Vite to build the frontend.",
    challenge:
      "Submitting a message and delivering it to a phone are separate events. The interface needs to distinguish what the sender has done from what the provider has confirmed.",
    result:
      "The team had a dedicated interface for working with its SMS service.",
    stack: ["React", "Vite", "shadcn/ui"],
  },
  {
    slug: "back-office",
    title: "Back Office",
    role: "Frontend Developer",
    overview: "An internal web application for day-to-day administrative work.",
    work: "I developed the Next.js screens used by the back office team.",
    decisions:
      "I used Next.js to build the administrative interface around the application’s backend services.",
    challenge:
      "Staff need to keep track of which record they are working on as they move between administrative screens.",
    result:
      "The completed application gave staff a central place to carry out back office tasks.",
    stack: ["Next.js", "TailwindCSS"],
  },
  {
    slug: "client-rest-api",
    title: "REST API for a Third-Party Client",
    role: "Backend Developer",
    overview:
      "An integration that lets an external client call backend services over HTTP.",
    work: "I developed the REST endpoints used by the client’s application.",
    decisions:
      "I used NestJS to expose backend operations through a defined set of HTTP requests and responses.",
    challenge:
      "A client application needs predictable responses for invalid input as well as successful requests.",
    result: "The client could integrate with the service through a REST API.",
    stack: ["NestJS"],
  },
  {
    slug: "sms-rest-api",
    title: "SMS REST API for a Third-Party Client",
    role: "Backend Developer",
    overview:
      "An API for sending SMS messages directly from a client application.",
    work: "I built the client-facing endpoints and connected them to the SMS service.",
    decisions:
      "I used Hono to handle HTTP requests between the client application and the messaging service.",
    challenge:
      "A request can reach the provider even if the client times out. Retrying an uncertain request can send the same message twice.",
    result:
      "The client could submit messages programmatically from its own software.",
    stack: ["Hono"],
  },
  {
    slug: "player-back-office-express",
    title: "Player and Back Office REST API",
    role: "Backend Developer",
    overview:
      "An Express.js backend for player-facing features and staff tools.",
    work: "I developed REST endpoints for the player application and its administrative interface.",
    decisions:
      "I used Express.js to define the HTTP routes consumed by both interfaces.",
    challenge:
      "Players and staff can work with the same account data but need different permissions for reading and changing it.",
    result:
      "The player and back office applications could access their respective operations through the API.",
    stack: ["Express.js"],
  },
  {
    slug: "payment-provider-integration",
    title: "Centralized Payment Platform",
    role: "Full-Stack Developer",
    overview:
      "A Next.js payment application connected to third-party payment services.",
    work: "I worked on the web application and integrated external payment providers.",
    decisions:
      "I connected the Next.js payment flow to provider services through the application backend.",
    challenge:
      "A customer can return to the application before a provider confirms the transaction. The payment flow needs to account for that delay.",
    result:
      "The application supported payments through the integrated providers.",
    stack: ["Next.js"],
  },
  {
    slug: "player-back-office-go",
    title: "Player and Back Office REST API",
    role: "Backend Developer",
    overview:
      "A Go service connecting player applications and back office operations.",
    work: "I built backend services and REST endpoints for player and administrative workflows.",
    decisions:
      "I used Go to expose application operations to both clients over HTTP.",
    challenge:
      "When staff change a record, the player application needs to reflect the change without exposing internal administrative details.",
    result:
      "Both interfaces could use the Go service to work with application data.",
    stack: ["Go (Golang)"],
  },
  {
    slug: "game-api-landing-page",
    title: "Gaming Landing Page with Third-Party Game API Integrations",
    role: "Full-Stack Developer",
    overview:
      "A gaming homepage that brings titles from external providers into one site.",
    work: "I developed the landing page and integrated third-party game APIs.",
    decisions:
      "I used Next.js to present game information supplied by external services.",
    challenge:
      "Game providers can return different formats for titles and identifiers. The page needs to present them consistently.",
    result:
      "Visitors could browse games from connected providers on the same page.",
    stack: ["Next.js"],
  },
  {
    slug: "gaming-platform",
    title: "Gaming Platform with Game, SMS and Payment Integrations",
    role: "Application Developer",
    overview:
      "A gaming application with integrated messaging and payment services.",
    work: "I developed and maintained the application and worked on game, SMS and payment integrations.",
    decisions:
      "The platform used ASP.NET for application logic, SQL Server for data storage and SOAP for service communication.",
    challenge:
      "A payment, game request and SMS notification can each succeed or fail independently. One response cannot establish the outcome of all three.",
    result:
      "The platform connected gameplay, messaging and payments within one application.",
    stack: ["ASP.NET", "MSSQL", "SOAP"],
  },
  {
    slug: "game-transaction-back-office",
    title:
      "Centralized Gaming Provider Back Office with Transaction Integration",
    role: "Application Developer",
    overview:
      "A back office for reviewing game transactions from connected providers.",
    work: "I developed the administrative interface and integrated gaming transaction data.",
    decisions:
      "I used Next.js to present provider transaction records in a shared back office.",
    challenge:
      "Transaction references can differ across providers. Staff need enough context to identify the correct record.",
    result:
      "Staff could review integrated gaming transactions from one interface.",
    stack: ["Next.js"],
  },
  {
    slug: "multilingual-gaming-site",
    title: "Multilingual Gaming Landing Page",
    role: "Application Developer",
    overview: "A gaming homepage that visitors can read in multiple languages.",
    work: "I built the landing page and implemented its multilingual interface.",
    decisions:
      "I used React and Material UI to present translated content within a common page layout.",
    challenge:
      "A short label in one language can become several words in another, especially in navigation and buttons on small screens.",
    result:
      "Visitors could access the same landing page in the supported languages.",
    stack: ["React", "Material UI"],
  },
  {
    slug: "raffle-system",
    title: "Raffle System",
    role: "Application Developer",
    overview: "A web application for managing raffle entries and draw records.",
    work: "I developed and maintained the raffle application and its service integrations.",
    decisions:
      "The application used ASP.NET, SQL Server and SOAP to connect raffle workflows with stored records and external services.",
    challenge:
      "Entries need to stay associated with the correct draw as records move between the application and connected services.",
    result:
      "The system brought raffle records and related service operations into one application.",
    stack: ["ASP.NET", "MSSQL", "SOAP"],
  },
  {
    slug: "attendance-system",
    title: "Attendance System",
    role: "IT Programmer",
    overview: "An internal HR tool for managing employee attendance records.",
    work: "I developed and maintained attendance features, from the web interface to database queries.",
    decisions:
      "I built the screens in Vue.js and used Laravel to handle attendance data stored in PostgreSQL.",
    challenge:
      "Attendance records need to stay tied to the correct employee and work date when HR staff review or update them.",
    result:
      "HR staff could work with attendance records as part of their existing HR system.",
    stack: ["Vue.js", "Laravel", "PostgreSQL"],
  },
  {
    slug: "telephone-directory",
    title: "Telephone Directory",
    role: "Application Developer",
    overview:
      "An internal directory that matches phone numbers to departments and employees.",
    work: "I developed the directory interface and maintained the database queries behind it.",
    decisions:
      "I used JSP and JavaScript to display telephone assignments retrieved from MySQL.",
    challenge:
      "A number can stay with a department when the assigned employee changes. The directory needs to show both parts of the assignment.",
    result:
      "Employees could look up a number and see its department and assigned contact together.",
    stack: ["JSP", "JavaScript", "MySQL"],
  },
];
