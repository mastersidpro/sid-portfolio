import {
  CodeXml,
  CreditCard,
  Database,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import {
  SiDigitalocean,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGo,
  SiHono,
  SiJsonwebtokens,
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
  SiVitest,
  SiVuedotjs,
} from "react-icons/si";
import { skills } from "@/data/portfolio";

const icons: Record<string, [IconType, string]> = {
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
  PostgreSQL: [SiPostgresql, "text-[#336791] dark:text-sky-300"],
  "SQL Server": [DiMsqlServer, "text-red-600 dark:text-red-400"],
  MySQL: [SiMysql, "text-sky-800 dark:text-sky-300"],
  Redis: [SiRedis, "text-red-500"],
  Prisma: [SiPrisma, ""],
  Kysely: [Database, "text-indigo-500"],
  Docker: [SiDocker, "text-blue-500"],
  Linux: [SiLinux, ""],
  Nginx: [SiNginx, "text-green-600"],
  PM2: [SiPm2, "text-violet-500"],
  DigitalOcean: [SiDigitalocean, "text-blue-500"],
  Git: [SiGit, "text-orange-600"],
  Vitest: [SiVitest, "text-lime-600"],
  JWT: [SiJsonwebtokens, "text-fuchsia-500"],
  RBAC: [ShieldCheck, "text-primary"],
  "Socket.IO": [SiSocketdotio, ""],
  "Payment integrations": [CreditCard, "text-emerald-600"],
  "SMS integrations": [MessageSquare, "text-sky-500"],
};

function SkillBadge({ name }: { name: string }) {
  const [Icon, color] = icons[name] ?? [CodeXml, "text-primary"];
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-surface py-2 pr-4 pl-3 text-sm font-medium shadow-xs sm:gap-2.5 sm:py-2.5 sm:pr-5 sm:text-[0.9375rem]">
      <Icon
        aria-hidden="true"
        className={`size-5 shrink-0 sm:size-6 ${color}`}
      />
      {name}
    </li>
  );
}

export function TechStack() {
  return (
    <section className="section" aria-labelledby="tech-stack-title">
      <h2
        id="tech-stack-title"
        className="text-xs font-semibold tracking-[0.18em] text-muted uppercase"
      >
        Tech stack
      </h2>
      <p data-reveal className="mt-6 mb-10 text-4xl leading-[1.13] font-bold tracking-[-0.05em] text-current sm:mb-16 sm:text-5xl">
        The stack,{" "}
        <span className="block text-muted">front end to deployment.</span>
      </p>
      {Object.entries(skills).map(([category, tools]) => (
        <div
          data-reveal
          key={category}
          className="grid gap-5 border-t border-line/70 py-7 last:pb-0 md:grid-cols-[1fr_3fr] md:gap-8 md:py-9"
        >
          <div className="flex items-baseline justify-between gap-2 md:block md:pt-1.5">
            <h3 className="text-xl text-balance">{category}</h3>
            <p className="shrink-0 text-sm md:mt-4">
              {tools.length} {tools.length === 1 ? "tool" : "tools"}
            </p>
          </div>
          <ul aria-label={category} className="flex flex-wrap gap-2.5">
            {tools.map((tool) => (
              <SkillBadge key={tool} name={tool} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
