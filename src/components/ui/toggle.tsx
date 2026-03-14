"use client";

import { Switch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type ToggleProps = Omit<ComponentProps<typeof Switch.Root>, "className"> & {
  label?: string;
  className?: string;
};

export function Toggle({ label, className, ...props }: ToggleProps) {
  return (
    <Switch.Root
      className={twMerge("group inline-flex items-center gap-3", className)}
      {...props}
    >
      <span className="flex w-10 items-center rounded-full p-[3px] transition-colors group-data-[checked]:bg-border-focus group-data-[unchecked]:bg-border-primary h-[22px]">
        <Switch.Thumb className="size-4 rounded-full transition-all group-data-[checked]:translate-x-[18px] group-data-[checked]:bg-bg-page group-data-[unchecked]:bg-text-muted" />
      </span>
      {label && (
        <span className="text-xs font-mono transition-colors group-data-[checked]:text-border-focus group-data-[unchecked]:text-text-secondary">
          {label}
        </span>
      )}
    </Switch.Root>
  );
}
