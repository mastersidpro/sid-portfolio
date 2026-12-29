import Image from "next/image";

import styles from "./projects.module.css";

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
      className={preview ? styles.preview : styles.gallery}
    >
      {(preview ? screens.slice(0, 3) : screens).map(({ src, alt }) => (
        <Image
          key={src}
          src={src}
          alt={preview ? "" : alt}
          width={780}
          height={1688}
          sizes={preview ? "108px" : "(min-width: 768px) 256px, 44vw"}
        />
      ))}
    </div>
  );
}
