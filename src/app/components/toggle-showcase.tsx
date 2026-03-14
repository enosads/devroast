"use client";

import { Toggle } from "@/components/ui/toggle";

export function ToggleShowcase() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-8">
        <Toggle label="roast mode" defaultChecked />
        <Toggle label="roast mode" />
      </div>

      <div className="flex flex-wrap items-center gap-8">
        <Toggle defaultChecked />
        <Toggle />
      </div>
    </div>
  );
}
