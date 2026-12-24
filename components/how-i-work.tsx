import Image from "next/image";
import {
  Blocks,
  CloudUpload,
  MessagesSquare,
  PanelsTopLeft,
  Plus,
  ShieldCheck,
  TestTubeDiagonal,
} from "lucide-react";
import { practices, profile } from "@/data/portfolio";

const practiceIcons = {
  "Frontend Development": PanelsTopLeft,
  "Backend & API Design": Blocks,
  "Security & Data Management": ShieldCheck,
  "Testing & Quality": TestTubeDiagonal,
  "Deployment & Maintenance": CloudUpload,
  "Collaboration & Technical Support": MessagesSquare,
};

export function HowIWork() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section grid items-start gap-8 md:grid-cols-[36%_1fr] lg:gap-20"
    >
      <div data-reveal>
        <div className="label mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          About
        </div>
        <h2 id="about-title">How I Work</h2>
        <figure className="group relative mt-6 max-w-sm overflow-hidden rounded-3xl bg-surface">
          <Image
            src="/assets/profile.jpg"
            alt={profile.name}
            width={960}
            height={953}
            sizes="(min-width: 768px) min(32.4vw, 384px), min(90vw, 384px)"
            className="h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-6 pt-16 pb-5 text-white">
            <span className="block text-xl font-semibold tracking-tight">
              {profile.name}
            </span>
            <span className="text-sm text-white/90">{profile.role}</span>
          </figcaption>
        </figure>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {practices.map(([title, description], index) => {
          const Icon = practiceIcons[title];

          return (
            <details
              key={title}
              data-reveal
              name="work-practices"
              open={index === 0}
              className="practice group"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 py-4 text-lg leading-tight font-semibold tracking-tight hover:text-primary group-open:text-primary sm:gap-5 sm:py-5 lg:text-xl [&::-webkit-details-marker]:hidden">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary group-open:bg-primary group-open:text-background motion-safe:transition-colors">
                  <Icon size={21} aria-hidden="true" />
                </span>
                {title}
                <Plus
                  aria-hidden="true"
                  className="ml-auto size-5 shrink-0 text-primary group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300"
                />
              </summary>
              <p className="max-w-prose pb-6 pl-13 text-pretty sm:pr-8 sm:pl-15">
                {description}
              </p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
