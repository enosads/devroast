import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

function Root({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={twMerge(
        "flex flex-col gap-3 p-5 border border-border-primary",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={twMerge("text-text-primary font-mono text-[13px]", className)}
      {...props}
    />
  );
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={twMerge(
        "text-text-secondary font-mono text-xs leading-6",
        className,
      )}
      {...props}
    />
  );
}

export const AnalysisCard = { Root, Title, Description };
