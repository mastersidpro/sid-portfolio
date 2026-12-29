import Image from "next/image";

type Screen = { src: string; alt: string };

export function ProjectScreens({
  screens,
  preview = false,
}: {
  screens: readonly Screen[];
  preview?: boolean;
}) {
  return (
    <div
      aria-hidden={preview || undefined}
      className={
        preview
          ? "flex h-48 items-start justify-center overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line pt-4 lg:h-56"
          : "mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-surface ring-1 ring-inset ring-line p-4 sm:gap-6 sm:p-8 md:grid-cols-4"
      }
    >
      {(preview ? screens.slice(0, 3) : screens).map(({ src, alt }) => (
        <Image
          key={src}
          src={src}
          alt={preview ? "" : alt}
          width={780}
          height={1688}
          sizes={preview ? "108px" : "(min-width: 768px) 256px, 44vw"}
          className={
            preview
              ? "relative h-auto w-27 shrink-0 rounded-2xl border-[3px] border-slate-900 shadow-lg first:mt-6 first:-mr-3 first:-rotate-10 last:mt-6 last:-ml-3 last:rotate-10 even:z-10 motion-safe:transition-transform motion-safe:group-hover:-translate-y-2"
              : "h-auto w-full rounded-2xl border-[3px] border-slate-900 shadow-lg"
          }
        />
      ))}
    </div>
  );
}
