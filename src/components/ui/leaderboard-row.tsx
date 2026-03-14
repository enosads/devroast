import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

function Root({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={twMerge(
        "flex items-center gap-6 py-4 px-5 border-b border-border-primary",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function Rank({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={twMerge(
        "w-[50px] text-text-tertiary text-xs shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function Score({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={twMerge("w-[70px] text-xs font-bold shrink-0", className)}
      {...props}
    />
  );
}

function Code({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={twMerge("flex-1 flex flex-col gap-[3px]", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function Language({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={twMerge(
        "w-[100px] text-text-secondary text-xs text-right shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export const LeaderboardRow = { Root, Rank, Score, Code, Language };
