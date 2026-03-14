import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const button = tv({
  base: "inline-flex items-center justify-center font-mono cursor-pointer transition-opacity enabled:hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed",
  variants: {
    variant: {
      primary: "bg-border-focus text-bg-page font-medium text-[13px]",
      secondary:
        "bg-transparent text-text-primary font-normal text-xs border border-border-secondary",
      link: "bg-transparent text-text-tertiary font-normal text-xs border border-border-secondary",
    },
    size: {
      default: "px-6 py-2.5",
      sm: "px-4 py-2",
      xs: "px-3 py-1.5",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
});

type ButtonVariants = VariantProps<typeof button>;

type ButtonProps = ComponentProps<"button"> & ButtonVariants;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={button({ variant, size, className })} {...props} />;
}
