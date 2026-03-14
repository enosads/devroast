import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLine = tv({
  base: "flex gap-2 py-2 px-4 font-mono text-[13px]",
  variants: {
    type: {
      removed: "bg-[#1A0A0A]",
      added: "bg-[#0A1A0F]",
      context: "bg-transparent",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

const prefix = tv({
  base: "select-none",
  variants: {
    type: {
      removed: "text-red",
      added: "text-border-focus",
      context: "text-text-tertiary",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

const code = tv({
  base: "",
  variants: {
    type: {
      removed: "text-text-secondary",
      added: "text-text-primary",
      context: "text-text-secondary",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

type DiffLineVariants = VariantProps<typeof diffLine>;

type DiffLineProps = ComponentProps<"div"> &
  DiffLineVariants & {
    code: string;
  };

const prefixMap = {
  removed: "-",
  added: "+",
  context: " ",
} as const;

export function DiffLine({
  type,
  code: codeContent,
  className,
  ...props
}: DiffLineProps) {
  const lineType = (type ?? "context") as keyof typeof prefixMap;

  return (
    <div className={diffLine({ type, className })} {...props}>
      <span className={prefix({ type })}>{prefixMap[lineType]}</span>
      <span className={code({ type })}>{codeContent}</span>
    </div>
  );
}
