import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 rounded-lg font-medium text-sm cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-background hover:opacity-85",
        outline: "border border-line hover:bg-surface",
        ghost: "hover:bg-surface",
      },
      size: { default: "h-12 px-5", sm: "h-10 px-4", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
