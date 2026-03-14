import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type SectionTitleProps = ComponentProps<"div"> & {
  title: string;
};

export function SectionTitle({
  title,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div className={twMerge("flex items-center gap-2", className)} {...props}>
      <span className="text-border-focus font-bold text-sm font-mono">
        {"//"}
      </span>
      <span className="text-text-primary font-bold text-sm font-mono">
        {title}
      </span>
    </div>
  );
}
