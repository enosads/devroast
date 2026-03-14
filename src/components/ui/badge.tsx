import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badge = tv({
  base: "inline-flex items-center gap-2 font-mono text-xs",
  variants: {
    variant: {
      critical: "text-red",
      warning: "text-amber",
      good: "text-border-focus",
    },
  },
  defaultVariants: {
    variant: "critical",
  },
});

const dot = tv({
  base: "size-2 rounded-full",
  variants: {
    variant: {
      critical: "bg-red",
      warning: "bg-amber",
      good: "bg-border-focus",
    },
  },
  defaultVariants: {
    variant: "critical",
  },
});

type BadgeVariants = VariantProps<typeof badge>;

type BadgeProps = ComponentProps<"span"> & BadgeVariants;

export function Badge({ variant, className, children, ...props }: BadgeProps) {
  return (
    <span className={badge({ variant, className })} {...props}>
      <span className={dot({ variant })} />
      {children}
    </span>
  );
}
