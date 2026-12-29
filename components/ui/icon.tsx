import type icons from "@/data/interface-icons.json";

export type IconName = keyof typeof icons;

type Props = {
  name: IconName;
  size?: number;
  className?: string;
};

export function Icon({ name, size = 18, className }: Props) {
  return (
    <svg aria-hidden="true" width={size} height={size} className={className}>
      <use href={`/interface-icons.svg#${name}`} />
    </svg>
  );
}
