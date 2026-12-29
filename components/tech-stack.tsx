import {
  CodeXml,
  CreditCard,
  Database,
  Gamepad2,
  GitBranch,
  MessageSquare,
  Network,
  Plug,
} from "lucide-react";
import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaJava } from "react-icons/fa6";
import {
  SiCloudflare,
  SiCss,
  SiDigitalocean,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGo,
  SiGoogleanalytics,
  SiHono,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiPhp,
  SiLinux,
  SiMui,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPm2,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiTelegram,
  SiVercel,
  SiVuedotjs,
} from "react-icons/si";
import { skills } from "@/data/portfolio";

const icons: Record<string, [IconType, string]> = {
  HTML: [SiHtml5, "text-orange-600"],
  CSS: [SiCss, "text-violet-500"],
  JavaScript: [SiJavascript, "text-yellow-500"],
  Laravel: [SiLaravel, "text-red-500"],
  PHP: [SiPhp, "text-indigo-400"],
  React: [SiReact, "text-[#35bfe4]"],
  "Next.js": [SiNextdotjs, ""],
  "Vue.js": [SiVuedotjs, "text-[#42b883]"],
  "Tailwind CSS": [SiTailwindcss, "text-sky-400"],
  "Material UI": [SiMui, "text-blue-500"],
  "shadcn/ui": [SiShadcnui, ""],
  "React Native": [SiReact, "text-[#35bfe4]"],
  Expo: [SiExpo, ""],
  "Node.js": [SiNodedotjs, "text-green-600"],
  TypeScript: [SiTypescript, "text-[#3178c6]"],
  Express: [SiExpress, ""],
  Hono: [SiHono, "text-orange-500"],
  NestJS: [SiNestjs, "text-rose-600"],
  Go: [SiGo, "text-cyan-500"],
  Python: [SiPython, "text-[#3776ab] dark:text-blue-400"],
  FastAPI: [SiFastapi, "text-teal-600"],
  "ASP.NET": [SiDotnet, "text-violet-600 dark:text-violet-400"],
  "Java (Java Server Page)": [FaJava, "text-red-500"],
  PostgreSQL: [SiPostgresql, "text-[#336791] dark:text-sky-300"],
  "SQL Server": [DiMsqlServer, "text-red-600 dark:text-red-400"],
  MySQL: [SiMysql, "text-sky-800 dark:text-sky-300"],
  Redis: [SiRedis, "text-red-500"],
  Prisma: [SiPrisma, ""],
  Kysely: [Database, "text-indigo-500"],
  "Game Providers": [Gamepad2, "text-violet-500"],
  "Payment Gateways": [CreditCard, "text-emerald-600"],
  "SMS Gateways": [MessageSquare, "text-sky-500"],
  "Telegram Bot/API": [SiTelegram, "text-sky-500"],
  "Google Analytics 4 (GA4)": [SiGoogleanalytics, "text-amber-500"],
  "System Architecture": [Network, "text-primary"],
  "RESTful & Real-Time APIs (Socket.IO)": [SiSocketdotio, ""],
  Containerization: [SiDocker, "text-blue-500"],
  "Third-Party Game & Payment Integrations": [Plug, "text-primary"],
  "Database Schema Extension": [Database, "text-indigo-500"],
  Docker: [SiDocker, "text-blue-500"],
  Nginx: [SiNginx, "text-green-600"],
  PM2: [SiPm2, "text-violet-500"],
  "Linux/Ubuntu": [SiLinux, ""],
  Git: [SiGit, "text-orange-600"],
  Cloudflare: [SiCloudflare, "text-orange-500"],
  "Digital Ocean": [SiDigitalocean, "text-blue-500"],
  Vercel: [SiVercel, ""],
  "CI/CD (Familiar)": [GitBranch, "text-primary"],
};

export function SkillBadge({ name }: { name: string }) {
  const [Icon, color] = icons[name] ?? [CodeXml, "text-primary"];
  return (
    <li className="skill-badge inline-flex max-w-full items-center gap-2 rounded-3xl border border-line bg-surface px-3 py-2 text-sm font-medium">
      <Icon aria-hidden="true" className={`size-5 shrink-0 ${color}`} />
      {name}
    </li>
  );
}

export function TechStack() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="mb-8">
        Skills
      </h2>
      <dl className="divide-y divide-line">
        {Object.entries(skills).map(([category, tools]) => (
          <div
            key={category}
            data-reveal
            className="grid gap-3 py-5 first:pt-0 last:pb-0 md:grid-cols-[13rem_1fr] md:gap-6"
          >
            <dt className="font-semibold md:pt-2">{category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <SkillBadge key={tool} name={tool} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
